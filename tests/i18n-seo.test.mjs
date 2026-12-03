import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { languageList, allLocales } from '../scripts/locale-data-definitions.mjs';
import { extractSitemapUrls, extractCanonicalUrl } from '../scripts/monitor-production.mjs';

const projectRoot = resolve(fileURLToPath(import.meta.url), '../../');
const distDir = resolve(projectRoot, 'dist');

describe('Multilingual SEO Architecture Suite (32 Languages)', () => {
  test('all 32 languages are registered in definitions', () => {
    assert.equal(languageList.length, 32);
    assert.equal(Object.keys(allLocales).length, 32);
  });

  test('all 32 languages have rich metadata and valid direction', () => {
    for (const lang of languageList) {
      const locale = allLocales[lang.code];
      assert.ok(locale, `Missing locale object for ${lang.code}`);
      assert.ok(locale.meta.title && locale.meta.title.length > 10, `Title too short for ${lang.code}`);
      assert.ok(locale.meta.description && locale.meta.description.length > 25, `Description too short for ${lang.code}`);
      assert.ok(locale.ui.startTest, `Missing startTest UI string for ${lang.code}`);
      assert.ok(locale.faqs.length >= 10, `Expected at least 10 FAQs for ${lang.code}, got ${locale.faqs.length}`);
      assert.ok(locale.dir === 'ltr' || locale.dir === 'rtl', `Invalid text direction for ${lang.code}`);
    }
  });

  test('Arabic and Hebrew are correctly marked as RTL', () => {
    assert.equal(allLocales['ar'].dir, 'rtl');
    assert.equal(allLocales['he'].dir, 'rtl');
  });

  test('sitemap.xml registers all 162 URLs (32 homepages + 128 specialized + 2 legal)', () => {
    const sitemapPath = resolve(distDir, 'sitemap.xml');
    assert.ok(existsSync(sitemapPath), 'dist/sitemap.xml should exist');
    const xml = readFileSync(sitemapPath, 'utf8');
    const urls = extractSitemapUrls(xml);
    assert.equal(urls.length, 162, `Expected 162 URLs in sitemap, got ${urls.length}`);
    assert.ok(urls.includes('https://testyourmicrophone.com/'));
    assert.ok(urls.includes('https://testyourmicrophone.com/de/'));
    assert.ok(urls.includes('https://testyourmicrophone.com/de/windows-mic-test'));
    assert.ok(urls.includes('https://testyourmicrophone.com/ja/mac-mic-test'));
    assert.ok(urls.includes('https://testyourmicrophone.com/ar/'));
    assert.ok(urls.includes('https://testyourmicrophone.com/privacy'));
    assert.ok(urls.includes('https://testyourmicrophone.com/terms'));
    const lastmodMatches = [...xml.matchAll(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)];
    assert.equal(lastmodMatches.length, 162, `Expected 162 <lastmod> tags in sitemap, got ${lastmodMatches.length}`);
  });

  test('every specialized subpage across all 32 locales has native non-fallback metadata, features, steps, FAQs, and HowTo schema', () => {
    const subpages = ['windows-mic-test.html', 'mac-mic-test.html', 'teams-mic-test.html', 'airpods-mic-test.html'];
    const fallbackPhrases = [
      ' for Windows 10 & 11.',
      ' for Mac & Safari.',
      ' for Teams & Zoom.',
      ' for AirPods & Bluetooth.',
      ' | TestYourMicrophone</title>'
    ];

    const extractTag = (html, regex) => {
      const m = html.match(regex);
      return m ? m[1].trim() : '';
    };

    for (const lang of languageList) {
      const homeRel = lang.path ? `${lang.path}/index.html` : 'index.html';
      const homeHtml = readFileSync(resolve(distDir, homeRel), 'utf8');
      const homeTitle = extractTag(homeHtml, /<title>([^<]+)<\/title>/i);
      const homeDesc = extractTag(homeHtml, /<meta\s+name="description"\s+content="([^"]+)"/i);
      const homeH1 = extractTag(homeHtml, /<h1>([\s\S]*?)<\/h1>/i);
      const homeFirstFaq = extractTag(homeHtml, /<summary><span>([^<]+)<\/span>/i);

      const seenTitles = new Set([homeTitle]);
      const seenDescs = new Set([homeDesc]);
      const seenH1s = new Set([homeH1]);
      const seenFirstFaqs = new Set([homeFirstFaq]);
      const seenHowToNames = new Set();

      for (const sp of subpages) {
        const rel = lang.path ? `${lang.path}/${sp}` : sp;
        const html = readFileSync(resolve(distDir, rel), 'utf8');

        for (const phrase of fallbackPhrases) {
          assert.ok(!html.includes(phrase), `English fallback phrase "${phrase}" leaked into dist/${rel}`);
        }

        const title = extractTag(html, /<title>([^<]+)<\/title>/i);
        const desc = extractTag(html, /<meta\s+name="description"\s+content="([^"]+)"/i);
        const h1 = extractTag(html, /<h1>([\s\S]*?)<\/h1>/i);
        const firstFaq = extractTag(html, /<summary><span>([^<]+)<\/span>/i);

        assert.ok(!seenTitles.has(title), `Duplicate <title> "${title}" in dist/${rel}`);
        seenTitles.add(title);
        assert.ok(!seenDescs.has(desc), `Duplicate meta description in dist/${rel}`);
        seenDescs.add(desc);
        assert.ok(!seenH1s.has(h1), `Duplicate <h1> in dist/${rel}`);
        seenH1s.add(h1);
        assert.ok(!seenFirstFaqs.has(firstFaq), `Duplicate first FAQ "${firstFaq}" in dist/${rel}`);
        seenFirstFaqs.add(firstFaq);

        const jsonLdBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
          .map((m) => JSON.parse(m[1]));
        const howTo = jsonLdBlocks.find((b) => b['@type'] === 'HowTo');
        const faqSchema = jsonLdBlocks.find((b) => b['@type'] === 'FAQPage');
        assert.ok(howTo && howTo.name, `Missing HowTo JSON-LD in dist/${rel}`);
        assert.ok(!seenHowToNames.has(howTo.name), `Duplicate HowTo name "${howTo.name}" in dist/${rel}`);
        seenHowToNames.add(howTo.name);
        assert.ok(faqSchema && faqSchema.mainEntity?.[0]?.name === firstFaq, `FAQPage JSON-LD mismatch with visible FAQ in dist/${rel}`);
      }
    }
  });

  test('legal pages load root-relative assets and app.js for working theme/language controls', () => {
    for (const legalFile of ['privacy.html', 'terms.html']) {
      const html = readFileSync(resolve(distDir, legalFile), 'utf8');
      assert.ok(html.includes('href="/styles.css"'), `${legalFile} should use root-relative /styles.css`);
      assert.ok(html.includes('href="/assets/favicon.svg"'), `${legalFile} should use root-relative /assets/favicon.svg`);
      assert.ok(html.includes('<script src="/app.js" defer></script>'), `${legalFile} should load /app.js`);
    }
  });

  test('specialized subpages have clean self-canonical tags', () => {
    const winHtml = readFileSync(resolve(distDir, 'windows-mic-test.html'), 'utf8');
    assert.equal(extractCanonicalUrl(winHtml), 'https://testyourmicrophone.com/windows-mic-test');
    const deWinHtml = readFileSync(resolve(distDir, 'de/windows-mic-test.html'), 'utf8');
    assert.equal(extractCanonicalUrl(deWinHtml), 'https://testyourmicrophone.com/de/windows-mic-test');
    const privacyHtml = readFileSync(resolve(distDir, 'privacy.html'), 'utf8');
    assert.equal(extractCanonicalUrl(privacyHtml), 'https://testyourmicrophone.com/privacy');
  });

  test('every language page on disk has self-canonical, 33 hreflang tags, and 4 valid JSON-LD schemas', () => {
    for (const lang of languageList) {
      const pageRelPath = lang.path ? `${lang.path}/index.html` : 'index.html';
      const pageDiskPath = resolve(distDir, pageRelPath);
      assert.ok(existsSync(pageDiskPath), `File missing: dist/${pageRelPath}`);

      const html = readFileSync(pageDiskPath, 'utf8');
      const expectedUrl = lang.path ? `https://testyourmicrophone.com/${lang.path}/` : 'https://testyourmicrophone.com/';

      // 1. Self-canonical
      const canonical = extractCanonicalUrl(html);
      assert.equal(canonical, expectedUrl, `Canonical mismatch for ${lang.code}`);

      // 2. Reciprocal hreflangs (x-default + 32 languages = 33 tags)
      const hreflangMatches = [...html.matchAll(/<link\b[^>]*hreflang=["']([^"']+)["'][^>]*>/gi)];
      assert.equal(hreflangMatches.length, 33, `Expected 33 hreflang tags in ${pageRelPath}, found ${hreflangMatches.length}`);

      // 3. JSON-LD Schemas (WebApplication, FAQPage, BreadcrumbList, HowTo)
      const jsonLdMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      assert.equal(jsonLdMatches.length, 4, `Expected 4 JSON-LD schemas in ${pageRelPath}, found ${jsonLdMatches.length}`);
      for (const match of jsonLdMatches) {
        assert.doesNotThrow(() => JSON.parse(match[1]), `Invalid JSON-LD syntax in ${pageRelPath}`);
      }
    }
  });

  test('no generated HTML page contains the literal string "undefined"', () => {
    const pageTypes = ['', 'windows-mic-test.html', 'mac-mic-test.html', 'teams-mic-test.html', 'airpods-mic-test.html'];
    for (const lang of languageList) {
      for (const pt of pageTypes) {
        const file = lang.path
          ? (pt ? `${lang.path}/${pt}` : `${lang.path}/index.html`)
          : (pt || 'index.html');
        const diskPath = resolve(distDir, file);
        assert.ok(existsSync(diskPath), `Missing file: dist/${file}`);
        const html = readFileSync(diskPath, 'utf8');
        assert.ok(!html.includes('>undefined<'), `Found >undefined< in dist/${file}`);
        assert.ok(!html.includes('undefined →'), `Found undefined arrow button in dist/${file}`);
        assert.ok(!html.includes('"undefined"'), `Found "undefined" attribute in dist/${file}`);
      }
    }
  });
});
