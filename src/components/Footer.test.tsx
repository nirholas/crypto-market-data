// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

// The routes registered in src/App.tsx. Every in-app link must resolve to one of them.
const APP_ROUTES = ['/', '/markets'];

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );
}

describe('Footer', () => {
  it('only links in-app to routes the router defines', () => {
    const { container } = renderFooter();
    const internal = Array.from(container.querySelectorAll('a'))
      .map((a) => a.getAttribute('href') ?? '')
      .filter((href) => href.startsWith('/'));
    const dead = internal.filter((href) => !APP_ROUTES.includes(href));
    expect(dead).toEqual([]);
  });

  it('describes this dashboard, not an unrelated product', () => {
    const { container } = renderFooter();
    const text = container.textContent ?? '';
    expect(text).toContain('Crypto Market Data');
    expect(text).not.toMatch(/smart contracts|Playground|Sandbox/i);
  });

  it('credits both data sources with real links', () => {
    const { container } = renderFooter();
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('https://www.coingecko.com');
    expect(hrefs).toContain('https://defillama.com');
  });
});
