/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Mail libraries run only on the server and use Node APIs; keep them out of the bundle.
  serverExternalPackages: ["imapflow", "mailparser", "nodemailer"],
};

export default nextConfig;
