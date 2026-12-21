import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Markdown from 'react-markdown';
import raw from 'rehype-raw';
import sanitize from 'rehype-sanitize';
import { articleServiceLinks } from '../../src/lib/article-service-links';

function render(content: string, slug = '') {
  return renderToStaticMarkup(createElement(Markdown, {
    rehypePlugins: [raw, sanitize, [articleServiceLinks, slug]], children: content,
  }));
}

test('separates design, development and SEO and leaves headings and code alone', () => {
  const html = render('## Web design\n\nWeb design matters.\n\nWeb development in Vanuatu.\n\nSEO services.\n\n`SEO`');
  assert.match(html, /<h2>Web design<\/h2>/);
  for (const slug of ['web-design','web-development','seo']) assert.ok(html.includes('href="/services/'+slug+'"'));
  assert.match(html, /<code>SEO<\/code>/);
  assert.ok(!html.includes('/services#'));
});

test('respects existing author links, even later or absolute, and never nests anchors', () => {
  const html = render('SEO matters.\n\n[Web design](/portfolio)\n\n<a href="https://pacificwavedigital.com/services/seo/?x=1">SEO</a>\n\nAI automation\n\nAI solutions');
  assert.equal(html.match(/<a /g)?.length, 3);
  assert.ok(html.includes('href="/portfolio">Web design</a>'));
  assert.equal(html.match(/services\/ai-automation/g)?.length, 1);
});

test('inserts a contextual store link only on the matching guide', () => {
  const heading = '## Key Features of an Effective Ecommerce Website';
  const slug = 'building-a-successful-ecommerce-website-in-the-pacific-islands-a-guide-for-local-businesses-1784412043051';
  assert.match(render(heading, slug), /href="\/services\/ecommerce">ecommerce website development service/);
  assert.ok(!render(heading).includes('href'));
});
