const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function(env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Add font loader for react-native-vector-icons
  config.module.rules.push({
    test: /\.ttf$/,
    loader: "url-loader",
    include: /node_modules\/react-native-vector-icons/,
  });
  
  return config;
};
