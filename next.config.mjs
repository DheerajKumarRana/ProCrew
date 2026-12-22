/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Dev only: lets phones and other computers on the same Wi-Fi open the dev
  // server by IP (e.g. http://192.168.1.14:3000). Without this, Next.js blocks
  // its scripts for that address and the page shows up blank.
  allowedDevOrigins: ["192.168.1.14", "192.168.1.*", "192.168.0.*"],
  // Mail libraries run only on the server and use Node APIs; keep them out of the bundle.
  serverExternalPackages: ["imapflow", "mailparser", "nodemailer"],
};

export default nextConfig;
