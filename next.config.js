/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve modern formats (AVIF, then WebP) sized to each visitor's screen.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [{ source: "/events", destination: "/event-merch", permanent: false }];
  },
};

module.exports = nextConfig;
