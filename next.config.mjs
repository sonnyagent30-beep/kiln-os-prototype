/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: this prototype has no server, no database and no auth.
  output: "export",
  // GitHub Pages serves the site from /kiln-os-prototype/
  basePath: "/kiln-os-prototype",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
