import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // The old site had a page per project. Send saved links to the project list.
  async redirects() {
    return [{ source: "/projects/:slug", destination: "/#projects", permanent: false }];
  },
};

export default nextConfig;
