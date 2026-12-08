# Cultre Boat redesign

A two-page, static HTML/CSS/JavaScript redesign of the Cultre Boat home and about pages. It has no framework, build step or external dependencies.

## Run locally

Open `index.html` in a modern browser. For the most realistic local testing, use the VS Code **Live Server** extension or run `npx serve .` from this folder, then visit the URL it prints.

Test the pages at 360px, 768px and 1280px+ widths. Check keyboard navigation with `Tab`, open/close the mobile menu, and test the email CTAs.

## Deploy

### Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Leave the framework preset as **Other** and leave the build command blank.
4. Deploy. Vercel will serve `index.html` automatically.

### Netlify

1. Push the folder to GitHub.
2. In Netlify, select **Add new site → Import an existing project**.
3. Choose the repository; leave build command and publish directory blank.
4. Deploy.

### GitHub Pages

1. Push the files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save and wait for the Pages URL to appear.

## Notes

Artwork is local SVG, keeping the site light and avoiding third-party image requests. Replace these files in `assets/` with licensed production photography if supplied by the client.
