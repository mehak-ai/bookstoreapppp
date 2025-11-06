const path = require("path");
const webpack = require("webpack");

module.exports = function override(config) {
  // Set up fallbacks for Node.js core modules
  const fallback = config.resolve.fallback || {};
  Object.assign(fallback, {
    zlib: require.resolve("browserify-zlib"),
    querystring: require.resolve("querystring-es3"),
    path: require.resolve("path-browserify"),
    crypto: require.resolve("crypto-browserify"),
    stream: require.resolve("stream-browserify"),
    fs: false, // Exclude fs from the frontend bundle
    http: require.resolve("stream-http"),
    net: false, // Exclude net from the frontend bundle
  });
  config.resolve.fallback = fallback;

  // Exclude server-side dependencies from being bundled
  config.externals = {
    express: 'commonjs express', // Exclude express from the bundle (server-side only)
    // Add other server-side modules if needed
  };

  // Add process polyfill
  config.plugins = (config.plugins || []).concat([
    new webpack.ProvidePlugin({
      process: "process/browser", // Provide process polyfill
    }),
  ]);

  return config;
};
