import type { Element, Root, Text } from 'hast';

const services: [RegExp, string][] = [
  [/\b(?:web development|website development|web applications?)\b/i, 'web-development'],
  [/\b(?:web design|website design)\b/i, 'web-design'],
  [/\b(?:software development|custom software)\b/i, 'software-development'],
  [/\b(?:e-?commerce websites?|online stores?)\b/i, 'ecommerce'],
  [/\b(?:AI automation|AI solutions|artificial intelligence|business automation|workflow automation)\b/i, 'ai-automation'],
  [/\b(?:SEO|search engine optimi[sz]ation)\b/i, 'seo'],
  [/\bdigital marketing\b/i, 'digital-marketing'],
  [/\b(?:mobile app development|mobile apps|app development)\b/i, 'mobile-apps'],
  [/\b(?:cloud hosting|managed hosting)\b/i, 'cloud-hosting'],
];

const text = (value: string): Text => ({ type: 'text', value });
const link = (href: string, label: string): Element =>
  ({ type: 'element', tagName: 'a', properties: { href }, children: [text(label)] });

const oldIntro = 'At Pacific Wave Digital, we specialize in web development in Vanuatu tailored to the unique needs of local businesses. Our team of experts understands the Pacific Island market and is dedicated to helping you achieve your digital transformation goals.';

// Work on parsed, sanitized Markdown and HTML. Authored links take priority, even later in the article.
export function articleServiceLinks(slug: string) {
  return (tree: Root) => {
    const used = new Set<string>();
    const paragraphs: Element[] = [];
    function collect(node: Root | Element) {
      for (const child of node.children) {
        if (child.type !== 'element') continue;
        if (child.tagName === 'a') {
          const href = String(child.properties.href ?? '');
          try {
            const url = new URL(href, 'https://pacificwavedigital.com');
            if (['pacificwavedigital.com', 'www.pacificwavedigital.com'].includes(url.hostname)) {
              used.add(url.pathname.replace(/\/$/, ''));
            }
          } catch { /* Leave malformed author links untouched. */ }
        } else {
          if (child.tagName === 'p') paragraphs.push(child);
          if (!['button', 'pre', 'code', 'summary', 'label'].includes(child.tagName)) collect(child);
        }
      }
    }
    collect(tree);

    if (slug === 'web-development-in-vanuatu' && !used.has('/services/web-development')) {
      const intro = paragraphs.find(p => p.children.length === 1 && p.children[0].type === 'text'
        && p.children[0].value.trim() === oldIntro);
      if (intro) {
        intro.children = [text('Planning a new site or replacing an old one? Explore our '),
          link('/services/web-development', 'web development services in Vanuatu'),
          text(' and tell us what you need your website to do.')];
        used.add('/services/web-development');
      }
    }
    if (slug === 'building-a-successful-ecommerce-website-in-the-pacific-islands-a-guide-for-local-businesses-1784412043051'
      && !used.has('/services/ecommerce')) {
      const index = tree.children.findIndex(n => n.type === 'element' && n.tagName === 'h2'
        && n.children.some(t => t.type === 'text' && t.value.trim() === 'Key Features of an Effective Ecommerce Website'));
      if (index >= 0) {
        tree.children.splice(index + 1, 0, { type: 'element', tagName: 'p', properties: {}, children: [
          text('If you already have a product list, see how our '),
          link('/services/ecommerce', 'ecommerce website development service'),
          text(' can bring your catalogue, ordering and delivery options together.'),
        ] });
        used.add('/services/ecommerce');
      }
    }

    // One automatic link per paragraph, one per destination, at most three per article.
    let added = 0;
    for (const p of paragraphs) {
      if (added === 3) break;
      if (p.children.some(c => c.type === 'element' && c.tagName === 'a')) continue;
      for (let i = 0; i < p.children.length; i++) {
        const child = p.children[i];
        if (child.type !== 'text') continue;
        const candidates = services.map(([pattern, service]) => ({
          match: pattern.exec(child.value), href: '/services/' + service,
        })).filter(c => c.match && !used.has(c.href));
        if (!used.has('/contact')) candidates.push({
          match: /\b(?:contact us|get in touch|free consultation)\b/i.exec(child.value), href: '/contact',
        });
        const best = candidates.sort((a,b) => (a.match?.index ?? Infinity) - (b.match?.index ?? Infinity))[0];
        if (!best?.match) continue;
        const { index, 0: label } = best.match;
        p.children.splice(i, 1, text(child.value.slice(0,index)), link(best.href, label),
          text(child.value.slice(index + label.length)));
        used.add(best.href);
        added++;
        break;
      }
    }
  };
}
