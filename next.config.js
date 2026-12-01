/** @type {import('next').NextConfig} */
// BASE_PATH is set only in the GitHub Pages workflow (site lives at /Portfolio/).
// Local `npm run dev` leaves it empty, so nothing changes there.
const basePath = process.env.BASE_PATH || '';

module.exports = {
    reactStrictMode: true,
    basePath,
    assetPrefix: basePath || undefined,
    images: { unoptimized: true },
};
