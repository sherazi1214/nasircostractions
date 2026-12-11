// Allow next/image to optimise pictures stored in Supabase Storage (public bucket).
const sb = (() => { try { return new URL(process.env.SUPABASE_URL ?? ''); } catch { return null; } })();

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: sb
      ? [{ protocol: sb.protocol.replace(':', ''), hostname: sb.hostname, port: sb.port, pathname: '/storage/v1/object/public/**' }]
      : []
  }
};
export default nextConfig;
