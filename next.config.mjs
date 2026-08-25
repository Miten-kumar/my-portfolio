/** @type {import('next').NextConfig} */
const nextConfig = {
  // React 18 StrictMode's dev-only double-mount is incompatible with
  // @react-three/fiber v8's WebGL context lifecycle (a known upstream gap -
  // fiber v9 fixes it but requires React 19). Without this the hero canvas
  // intermittently mounts blank in development only; production builds are
  // unaffected either way since StrictMode double-invoking is dev-only.
  reactStrictMode: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/resume", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
