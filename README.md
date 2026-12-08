# Culture Boat Projects

This repository contains two independent projects:

- `cultureboat/` - the static Cultre Boat marketing website.
- `shopify-brewbox/` - the Brewbox Shopify storefront theme.

The projects have separate assets and do not share build steps or runtime dependencies.

## Cultre Boat website

The static website is built with HTML, CSS, and JavaScript. It has no framework, build step, or external dependencies.

### Run locally

Open `cultureboat/index.html` in a browser, or use VS Code Live Server and serve that folder. To serve the repository root with `npx serve .`, open `/cultureboat/` in the browser.

Check the home and about pages at 360px, 768px, and 1280px or wider. Test keyboard navigation, the mobile menu, and the email links.

### Deploy

- **Vercel or Netlify:** set `cultureboat/` as the project root and publish directory.
- **GitHub Pages:** the `Deploy Cultre Boat website` workflow publishes `cultureboat/` on pushes to `main`. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. The project URL will be `https://abhinandanmaurya10-art.github.io/Culture-Boat/` after a successful deployment.

Artwork is stored locally in `cultureboat/assets/`.

## Brewbox Shopify theme

The Shopify theme is in `shopify-brewbox/` and is based on Shopify Dawn 16.2.0. It uses Dawn's responsive header, mobile navigation, search, product/collection pages, and newsletter components, with Brewbox branding and a custom three-product box builder/cart grouping. Shopify's Dawn license is included in `shopify-brewbox/LICENSE.md`.

### Preview locally

Prerequisites: Node.js and the Shopify CLI. Install the CLI if needed:

```powershell
npm install -g @shopify/cli@latest
```

From the repository root in PowerShell, sign in and start the development preview:

```powershell
shopify auth login
shopify theme dev --path .\shopify-brewbox --store your-store.myshopify.com
```

Replace `your-store.myshopify.com` with the store's actual Shopify-managed domain from **Shopify Admin > Settings > Domains**. The account used to sign in must have access to that store. Keep the command running to use the preview and live-reload local theme changes.

Run Shopify's theme checks from the repository root:

```powershell
shopify theme check --path .\shopify-brewbox
```

### Store setup and box builder

1. In the Shopify admin, set the store name to **Brewbox Tea Co.**, add test tea products, and create a collection for box products.
2. Create a page with the handle `build-your-box` and assign the `build-your-box` page template.
3. In the theme editor, select the box-products collection in the **Build your box** section. Add the page to the store navigation.
4. Test selecting three available products, adding the box in one action, confirming the cart groups the products together, and removing the full box.

Store product data, access credentials, and a password-protected preview are not included in this repository. Do not commit credentials or store passwords.
