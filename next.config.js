/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  distDir: '.next',
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  
  // This is critical for Electron - use relative paths
  assetPrefix: process.env.NODE_ENV === 'production' ? '.' : '',
  
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
      
      config.plugins.push(
        new (require('webpack').DefinePlugin)({
          'global': 'window',
        })
      );
    }
    
    return config;
  }
}

module.exports = nextConfig
