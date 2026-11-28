// Open searches on Videos (#57): a search with no filter opens on YouTube's Videos filter, both when
// its address is loaded and when YouTube moves to it itself (history.pushState), and clicking
// the All chip there opens the same search with no filter.
import { search } from './cases';
import { expect, store, test } from './extension';
import type { Page } from '@playwright/test';

const withSp = (href: string, sp: string) => {
  const url = new URL(href);
  url.searchParams.set('sp', sp);
  return url.href;
};
const videosUrl = withSp(search.url, 'EgIQAQ==');
const allUrl = withSp(search.url, '');
const another = 'https://www.youtube.com/results?search_query=cooking';

/** Settings have reached the page (the Calm Default hides Shorts, so this attribute appears). */
const settled = (page: Page) => page.waitForFunction(() => document.documentElement.hasAttribute('data-dtox-shorts'));

test.beforeEach(({ served }) => {
  for (const url of [videosUrl, allUrl, another, withSp(another, 'EgIQAQ==')]) served.set(url, search.fixture);
});

test('a search opens on Videos when the switch is on', async ({ context, openPopup }) => {
  const popup = await openPopup();
  await store(popup, { 'search-videos': true });
  const page = await context.newPage();
  await page.goto(search.url, { waitUntil: 'commit' }).catch(() => {}); // replaced while loading
  await expect(page).toHaveURL(videosUrl);
});

test('a new search YouTube makes itself opens on Videos too', async ({ openSaved, openPopup }) => {
  const popup = await openPopup();
  await store(popup, { 'search-videos': true });
  const page = await openSaved(search.fixture, videosUrl);
  await settled(page);
  await page.evaluate((url) => history.pushState({}, '', url), another);
  await expect(page).toHaveURL(withSp(another, 'EgIQAQ=='));
});

test('the All chip opens the same search with no filter, and it stays', async ({ openSaved, openPopup }) => {
  const popup = await openPopup();
  await store(popup, { 'search-videos': true });
  const page = await openSaved(search.fixture, videosUrl);
  await settled(page);
  await page.locator('ytd-search yt-chip-cloud-chip-renderer').first().click();
  await expect(page).toHaveURL(allUrl);
  await settled(page);
  // YouTube drops the empty filter from the address itself; that is not a new search.
  await page.evaluate((url) => history.replaceState({}, '', url), search.url);
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(search.url);
});

test('a search with a filter of its own is left alone', async ({ openSaved, openPopup }) => {
  const popup = await openPopup();
  await store(popup, { 'search-videos': true });
  const live = withSp(search.url, 'CAI%3D');
  const page = await openSaved(search.fixture, live);
  await settled(page);
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(live);
});

test('off in the Calm Default: a search stays on All', async ({ openSaved }) => {
  const page = await openSaved(search.fixture, search.url);
  await settled(page);
  await page.evaluate((url) => history.pushState({}, '', url), another);
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(another);
});

test('the master switch turns it off', async ({ openSaved, openPopup }) => {
  const popup = await openPopup();
  await store(popup, { 'search-videos': true, enabled: false });
  const page = await openSaved(search.fixture, search.url);
  await page.waitForFunction(() => document.readyState === 'complete');
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(search.url);
});
