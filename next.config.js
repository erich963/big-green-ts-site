/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/events", destination: "/event-merch", permanent: false }];
  },
};

module.exports = nextConfig;
