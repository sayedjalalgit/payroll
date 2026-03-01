/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // For Electron - export as static files
  output: 'export',
  
  // Disable image optimization for static export
  images: {
    unoptimized: true
  },
  
  // Base path for production build
  basePath: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Asset prefix for static files
  assetPrefix: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Trailing slash
  trailingSlash: true,
  
  // Disable server-side features for static export
  experimental: {
    // No server components in Electron
  },
  
  // Webpack configuration
  webpack: (config, { isServer }) => {
    // Fixes for Electron
    if (!isServer) {
      config.target = 'electron-renderer';
    }
    
    return config;
  }
}

module.exports = nextConfig
