/** تصدير ثابت بالكامل ⇒ يُنشر على Cloudflare Pages المجاني بلا خادم. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
