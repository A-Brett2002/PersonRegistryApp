const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure web doesn't try to bundle native-only modules
config.resolver.blockList = config.resolver.blockList || [];
config.resolver.blockList.push(/\.native\.js$/);

module.exports = config;
