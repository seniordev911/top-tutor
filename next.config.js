module.exports = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ["res.cloudinary.com"],
  },
  publicRuntimeConfig: {
    REACT_APP_BASE_URL: process.env.REACT_APP_BASE_URL,
  },
};
