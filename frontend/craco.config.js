const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.ignoreWarnings = [
        ...(webpackConfig.ignoreWarnings || []),
        /Critical dependency: require function is used in a way in which dependencies cannot be statically extracted/,
      ];
      webpackConfig.resolve.fallback = {
        ...webpackConfig.resolve.fallback,
        crypto: require.resolve('crypto-browserify'),
        stream: require.resolve('stream-browserify'),
        util: require.resolve('util'),
        buffer: require.resolve('buffer'),
        vm: false,
        fs: false,
        path: false,
        os: false,
        net: false,
        tls: false,
      };
      return webpackConfig;
    },
  },
};
