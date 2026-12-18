# UI/UX portfolio

Use Node.js 24. Run `npm ci` and `npm run dev`. Run `npm run build` and `npm run preview` to check the static output.

## Replace the sample content

- Edit identity, hero, contact information and social URLs in `src/data/site.ts`. Add the PDF at `public/cv.pdf` and set `cv` to `/cv.pdf`. Empty social URLs, the bracketed email and an empty CV path keep those actions inactive.
- Edit reasons, tools and jobs in `src/data/profile.ts`. List roles newest first.
- In `src/data/projects.ts`, replace each template call with a Project object. Use the template function's return value as a guide. Use unique lowercase slugs separated by hyphens. Keep at least one featured project. Array order controls the gallery and next links.
- Put images in `public/projects/<slug>/`. Use a cover such as `{ src: "/projects/my-project/01-cover.webp", alt: "Account overview showing monthly expenses" }`. Supply descriptive alt text. The build reads local images and generates WebP variants up to 2000px unless you supply a custom srcSet. Use a 1600 × 1000 cover. Remove the bracketed prompts before publishing.
- Reorder the blocks array or omit unused blocks. Supported types are text, image, image-grid, stats, list, quote and video.

## Publish

Set SITE_URL to the final HTTPS origin before running `npm run build`. Without it, sharing URLs, canonical links and sitemap entries use the local preview origin. Serve the contents of `dist` at the domain root on a static host with directory indexes. Preserve the project directories so each case study serves its own metadata.
