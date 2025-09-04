/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    SECRET_COOKIE_PASSWORD: 'a-very-secret-and-long-password-that-is-at-least-32-characters',

  },
};

module.exports = nextConfig;
