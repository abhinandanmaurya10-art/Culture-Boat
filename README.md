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
- **GitHub Pages:** configure a Pages workflow to publish the contents of `cultureboat/`.

Artwork is stored locally in `cultureboat/assets/`.

## Brewbox Shopify theme

The Shopify theme is in `shopify-brewbox/`. It includes the storefront, product and collection templates, cart, search page, newsletter signup, and a three-product box builder.

This is a custom theme, not a Dawn-based theme. If a project brief requires Dawn, the theme must be adapted or rebuilt on Dawn before delivery.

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

### Configure the box builder

1. Add test products to a Shopify collection and select that collection in the **Build your box** section settings.
2. Create a page with the handle `build-your-box` and assign the `build-your-box` page template.
3. Add the page to the store navigation.
4. Test selecting three available products, adding the grouped box to the cart, and removing the full box.

Store credentials and a deployed Shopify store are not included in this repository.
