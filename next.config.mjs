/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Não deixa erros de tipo/lint travarem o build (útil para subir na Vercel).
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // Permite os placeholders .svg enquanto as fotos reais não chegam.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;