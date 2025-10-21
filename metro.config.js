const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

// Base Metro configuration
const defaultConfig = getDefaultConfig(__dirname);

// Custom Metro configuration
const customConfig = {
  resolver: {
    blacklistRE: exclusionList([/node_modules\/.*/]),
  },
  watchFolders: ['./src'], // Adjust this based on your project structure
};

// Merging default and custom configurations
module.exports = mergeConfig(defaultConfig, customConfig);
