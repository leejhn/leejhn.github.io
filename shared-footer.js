(function (global) {
  'use strict';

  const FOOTER_DATA = {
    brandIcon: '⚡',
    brandText: 'Armada Workspace',
    brandHref: 'https://leejhn.github.io/',
    year: '2026',
    links: [
      { label: 'WithAvis', href: 'https://leejhn.github.io/withAvis/' },
      { label: '네줍기', href: 'https://leejhn.github.io/glean-bot/' }
    ]
  };

  function injectStyles() {
    if (document.getElementById('armada-shared-footer-style')) return;
    const style = document.createElement('style');
    style.id = 'armada-shared-footer-style';
    style.textContent = `
      .armada-footer {
        box-sizing: border-box;
        width: 100%;
        max-width: var(--armada-content-max, 1092px);
        margin: 0 auto;
        border-top: 1px solid var(--color-divider, rgba(15, 23, 42, 0.07));
        padding: 24px 0 36px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 16px;
        color: var(--color-text-muted, #64748b);
        font-size: 0.86rem;
        line-height: 1.5;
        background: transparent;
      }
      body > .armada-footer {
        width: calc(100% - 48px);
      }
      .armada-footer * {
        box-sizing: border-box;
      }
      .armada-footer-brand {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        color: var(--color-text-muted, #64748b);
      }
      .armada-footer-brand-link {
        color: inherit;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: color 0.18s ease;
      }
      .armada-footer-brand-link:hover {
        color: var(--color-text-primary, #0f172a);
      }
      .armada-footer-links {
        display: flex;
        flex-direction: row;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .armada-footer-links li {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .armada-footer-link {
        color: var(--color-text-secondary, #475569);
        text-decoration: none;
        font-weight: 500;
        transition: color 0.18s ease;
      }
      .armada-footer-link:hover {
        color: var(--color-text-primary, #0f172a);
      }
      @media (max-width: 680px) {
        body > .armada-footer {
          width: calc(100% - 24px);
        }
        .armada-footer {
          padding: 20px 0 28px;
          gap: 12px;
        }
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function buildFooterMarkup() {
    const linksHtml = FOOTER_DATA.links
      .map((item) => `<li><a href="${item.href}" class="armada-footer-link">${item.label}</a></li>`)
      .join('');

    return `
      <div class="armada-footer-brand">
        <a href="${FOOTER_DATA.brandHref}" class="armada-footer-brand-link" aria-label="Armada Workspace 홈으로 이동">${FOOTER_DATA.brandIcon} ${FOOTER_DATA.brandText}</a>
        <span>${FOOTER_DATA.year}</span>
      </div>
      <ul class="armada-footer-links">${linksHtml}</ul>
    `;
  }

  function renderArmadaFooter(target) {
    injectStyles();
    const el = target || document.getElementById('armada-footer') || document.getElementById('site-footer') || document.querySelector('footer');
    if (!el) return null;

    if (el.tagName && el.tagName.toLowerCase() === 'footer') {
      el.id = 'armada-footer';
      el.className = 'armada-footer';
      el.innerHTML = buildFooterMarkup();
      return el;
    }

    const footer = document.createElement('footer');
    footer.id = 'armada-footer';
    footer.className = 'armada-footer';
    footer.innerHTML = buildFooterMarkup();
    el.replaceWith(footer);
    return footer;
  }

  global.ArmadaFooter = {
    data: FOOTER_DATA,
    render: renderArmadaFooter
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => renderArmadaFooter());
  } else {
    renderArmadaFooter();
  }
})(window);
