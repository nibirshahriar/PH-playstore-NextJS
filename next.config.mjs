/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: [
      "i.pinimg.com",
      "png.pngtree.com",
      "upload.wikimedia.org",
      "i.ibb.co.com",
    ],
  },
};

export default nextConfig;
