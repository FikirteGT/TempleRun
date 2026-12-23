const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Required for Three.js and @react-three/fiber module resolution
config.resolver.sourceExts.push('cjs', 'mjs');

module.exports = config;
