import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local portfolio images in /public — no remote patterns required
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
