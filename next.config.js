/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    SECRET_COOKIE_PASSWORD: 'a-very-secret-and-long-password-that-is-at-least-32-characters',
    MONGODB_URI: 'mongodb+srv://admin:grigori10@cluster0.5k1cmn5.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
  },
};

module.exports = nextConfig;
