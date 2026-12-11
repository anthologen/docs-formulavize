// A Swetrix Project ID is public, browser-side config, not a credential: it
// ships in the client bundle either way. Swetrix drops localhost events unless
// devMode is on, so `pnpm docs:dev` is inert.
export const SWETRIX_PROJECT_ID = 'eIvp9IaBaEU2'

// The no-JS fallback. It is injected at build time rather than rendered by the
// theme so it lands in <body> on every page, including 404.html, which uses a
// layout with no slot to hang it on.
export const noscriptPixel = `<noscript><img src="https://api.swetrix.com/log/noscript?pid=${SWETRIX_PROJECT_ID}" alt="" referrerpolicy="no-referrer-when-downgrade"></noscript>`
