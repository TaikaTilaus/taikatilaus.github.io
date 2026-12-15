// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TaikaTilaus-tukipalvelu',
  tagline: 'Kuinka voimme auttaa?',
  favicon: 'img/favicon.png',

  // Set the production url of your site here
  url: 'https://support.taikatilaus.fi/',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'TaikaTilaus', // Usually your GitHub org/user name.
  projectName: 'taikatilaus.github.io', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fi',
    locales: ['fi'],
  },

  plugins: [
    'docusaurus-plugin-image-zoom', // can also just be 'image-zoom'
    [
      // Generates /llms.txt, /llms-full.txt and a .md copy of every doc
      // (/docs/<path>.md) at build time, so the AI index never goes stale.
      'docusaurus-plugin-llms',
      {
        title: 'TaikaTilaus-tukipalvelu',
        description:
          'TaikaTilaus on SaaS-ratkaisu mediataloudelle tilausten ja ilmoitusten hallintaan, laskutukseen, postitukseen ja asiakashallintaan. Tämä sivusto on TaikaTilaus-ohjelmiston virallinen tukiportaali: käyttöohjeet, pikaohjeet, FAQ-vastaukset, ohjevideot ja versiotiedotteet.',
        rootContent: [
          'Sivuston osat:',
          '',
          '- /docs/uusi_versio/ : uuden TaikaTilauksen (uusi käyttöliittymä, kehitysversio) ohjeet.',
          '- /docs/ohjeet/ ja /docs/pikaohjeet/ : nykyisen TaikaTilauksen käyttöohjeet ja pikaohjeet.',
          '- /docs/faq/ : usein kysytyt kysymykset.',
          '- /docs/versiotiedotteet/ : versiotiedotteet.',
          '',
          'Tukipyynnöt: https://taikatilaus.freshdesk.com/support/home',
        ].join('\n'),
        // Unlisted pages (unlisted: true) are still read by the plugin: list them
        // here so they stay out of llms.txt, llms-full.txt and the .md copies.
        ignoreFiles: ['versiotiedotteet/roadmap.md', 'versiotiedotteet/joulukuu_2026.md'],
        generateMarkdownFiles: true,
        excludeImports: true,
        removeDuplicateHeadings: true,
        includeOrder: [
          'etusivu.md',
          'tukiportaali.md',
          'uusi_versio/**',
          'ohjeet/**',
          'pikaohjeet/**',
          'faq/**',
          'ohjevideot.md',
          'versiotiedotteet/syyskuu_2026.md',
          'versiotiedotteet/elokuu_2026.md',
          'versiotiedotteet/toukokuu_2026.md',
          'versiotiedotteet/helmikuu_2026.md',
          'versiotiedotteet/tammikuu_2026.md',
          'versiotiedotteet/2025/**',
          'versiotiedotteet/2024/**',
        ],
      },
    ],
    [
      // Old addresses of removed, renamed or merged pages.
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          // Duplicate category pages from the version notes being in two sidebars.
          {from: '/docs/category/2024-1', to: '/docs/category/2024'},
          {from: '/docs/category/2025-1', to: '/docs/category/2025'},
          // Pikaohjeet category page existed only via the Ohjeet sidebar.
          {from: '/docs/category/pikaohjeet', to: '/docs/pikaohjeet/alennuksen-lisaaminen'},
          // Blog copies of the 2024 version notes.
          {from: '/blog/versiotiedote-huhtikuu', to: '/docs/versiotiedotteet/2024/huhtikuu_2024'},
          {from: '/blog/versiotiedote-toukokuu', to: '/docs/versiotiedotteet/2024/toukokuu_2024'},
          {from: '/blog/versiotiedote-kesäkuu', to: '/docs/versiotiedotteet/2024/kesäkuu_2024'},
          {from: '/blog/tags/versiotiedote', to: '/docs/category/versiotiedotteet'},
          // Renamed page (file was "tilausyhteenveto copy.md").
          {
            from: '/docs/uusi_versio/Raportit/tilausyhteenveto copy',
            to: '/docs/uusi_versio/Raportit/tilausyhteenveto',
          },
          // Stub page whose content moved to the reports overview.
          {
            from: '/docs/ohjeet/yleiset_ominaisuudet/raportit/raporttien_nakyvyydet',
            to: '/docs/ohjeet/yleiset_ominaisuudet/raportit#raporttien-näkyvyyden-muokkaus',
          },
        ],
      },
    ],
  ],

  clientModules: ['./src/clientModules/gtag-varmistus.js'],

  scripts: [
    {
      src: 'https://cdn.amplitude.com/libs/analytics-browser-2.8.1-min.js.gz',
    },
    {
      src: 'https://cdn.amplitude.com/libs/plugin-session-replay-browser-1.5.0-min.js.gz',
    },
    {
      src: 'https://cdn.amplitude.com/libs/plugin-autocapture-browser-0.9.2-min.js.gz',
    },
    {
      src: '/amplitude.js',
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          showLastUpdateTime: true,
          // The Ohjeet sidebar is autogenerated from the whole docs folder. Leave out
          // Pikaohjeet and Versiotiedotteet there: they have sidebars of their own,
          // and listing them twice produced duplicate category pages (2024 / 2024-1).
          sidebarItemsGenerator: async ({defaultSidebarItemsGenerator, ...args}) => {
            const items = await defaultSidebarItemsGenerator(args);
            if (args.item.dirName !== '.') return items;
            const ownSidebar = ['Pikaohjeet', 'Versiotiedotteet'];
            return items.filter(
              (item) => !(item.type === 'category' && ownSidebar.includes(item.label)),
            );
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/TaikaTilaus/taikatilaus.github.io/blob/main',
        },
        blog: {
          showReadingTime: true,
          onUntruncatedBlogPosts: 'ignore',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/TaikaTilaus/taikatilaus.github.io/blob/main',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-FE8605KBTG',
        },
        sitemap: {
          // <lastmod> from the last git commit of each page.
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Generated pages (category indexes, blog tags/archive, search) have no
          // source file and thus no git date; leave them out so every URL in the
          // sitemap carries a real <lastmod>. The pages themselves still work.
          createSitemapItems: async ({defaultCreateSitemapItems, ...rest}) => {
            const items = await defaultCreateSitemapItems(rest);
            return items.filter((item) => item.lastmod);
          },
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: '/img/social.png',
      navbar: {
        title: 'TaikaTilaus',
        logo: {
          alt: 'TaikaTilaus Logo',
          src: 'img/logo-orange.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'ohjeetSidebar',
            position: 'left',
            label: 'Ohjeet',
          },
          {
            type: 'docSidebar',
            sidebarId: 'pikaohjeetSidebar',
            position: 'left',
            label: 'Pikaohjeet',
          },
          {to: '/docs/ohjevideot', label: 'Ohjevideot', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'versiotiedotteetSidebar',
            position: 'left',
            label: 'Versiotiedotteet',
          },        
          // {to: '/blog', label: 'Uutiset', position: 'left'},
          {to: 'https://taikatilaus.freshdesk.com/support/home', label: 'Tukipyyntö', position: 'right'},         
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Ohjeet',
            items: [
              {
                label: 'Ohjeet',
                to: '/docs/etusivu',
              },
              {
                label: 'Pikaohjeet',
                to: '/docs/pikaohjeet/alennuksen-lisaaminen',
              },
            ],
          },
          {
            title: 'Tukipalvelu',
            items: [
              {
                label: 'Tukiportaalin ohjeet',
                href: '/docs/tukiportaali',
              },
              {
                label: 'Tukipyyntö',
                href: 'https://taikatilaus.freshdesk.com/support/home',
              },
            ],
          },
          {
            title: 'Ajankohtaista',
            items: [
              {
                label: 'Versiotiedotteet',
                to: '/docs/category/versiotiedotteet',
              },
              {
                label: 'Blogi',
                href: 'https://www.taikatilaus.fi/blog',
              },
            ],
          },
        ],
        copyright: `<div>Copyright © ${new Date().getFullYear()} <a href="https://www.taikatilaus.fi" class="footer__link-item">TaikaTilaus Oy</a>.</div>`,
      },
      metadata: [
        {name: 'keywords', content: 'tilausten hallinta, ilmoitusten hallinta, ilmoitusmyynti, maksumuuri, asiakashallinta, laskutus, postitus, omapalvelu, omailmoitus, subscription management, advertising, ad management'},
        {name: 'description', content: 'Ohjeet TaikaTilaus -ohjelmiston käyttöön, sekä uusimmat tuoteuutiset, uutiskirjearkisto, ja webinaaritallenteet' },
        {name: 'twitter:card', content: 'summary_large_image'},
        {name: 'twitter:image:alt', content: 'TaikaTilaus - Monikanavaista mediaympäristöä tukevat SaaS-ratkaisut tilausten ja ilmoitusten hallintaan.'},
      ],
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      algolia: {
        // The application ID provided by Algolia
        appId: '21SMQAJV6J',
  
        // Public API key: it is safe to commit it
        apiKey: '9784c5bff78f1c6955a87080cc738edf',
  
        indexName: 'crawler_support.taikatilaus.fi',
  
        // Optional: see doc section below
        contextualSearch: true,
  
        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        externalUrlRegex: 'external\\.com|domain\\.com',
  
        // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        // replaceSearchResultPathname: {
        //   from: '/docs/', // or as RegExp: /\/docs\//
        //   to: '/',
        // },
  
        // Optional: Algolia search parameters
        searchParameters: {},      
  
        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
  
        // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
        insights: false,
  
        //... other Algolia params
      },
      zoom: {
        selector: '.markdown :not(em) > img',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(50, 50, 50)'
        },
        config: {
          // options you can specify via https://github.com/francoischalifour/medium-zoom#usage
        }
      },
    }),
};

export default config;
