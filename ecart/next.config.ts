import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "http://192.168.49.11:3000",   // client device origin
    "http://172.19.240.1:3000",    // next.js dev server origin
    "http://localhost:3000"        // local machine origin
  ]
};

export default nextConfig;
