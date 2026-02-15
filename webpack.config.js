const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const appDirectory = path.resolve(__dirname);
const webStubs = path.resolve(appDirectory, 'web', 'stubs');

const babelLoaderConfig = {
  test: /\.(ts|tsx|js|jsx)$/,
  exclude: /node_modules\/(?!(react-native-paper|react-native-safe-area-context|react-native-screens|@react-native-async-storage|react-native-vector-icons|@react-navigation|react-native-youtube-iframe|react-native-svg|zustand|react-i18next|use-sync-external-store|html-parse-stringify)\/).*/,
  use: {
    loader: 'babel-loader',
    options: {
      configFile: false,
      babelrc: false,
      presets: [
        ['@babel/preset-env', { targets: { browsers: ['last 2 versions'] }, modules: false }],
        ['@babel/preset-react', { runtime: 'automatic' }],
        '@babel/preset-typescript',
      ],
      sourceType: 'unambiguous',
      plugins: [
        'react-native-web',
      ],
    },
  },
};

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
  entry: path.resolve(appDirectory, 'web', 'index.tsx'),
  output: {
    path: path.resolve(appDirectory, 'docs'),
    filename: 'bundle.[contenthash].js',
    publicPath: isProd ? './' : '/',
    clean: true,
  },
  resolve: {
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
    alias: {
      'react-native$': 'react-native-web',
      'react-native-video': path.resolve(webStubs, 'react-native-video.ts'),
      'react-native-maps': path.resolve(webStubs, 'react-native-maps.ts'),
      '@notifee/react-native': path.resolve(webStubs, 'notifee.ts'),
      'react-native-background-fetch': path.resolve(webStubs, 'react-native-background-fetch.ts'),
      '@d11/react-native-fast-image': path.resolve(webStubs, 'fast-image.ts'),
      'react-native-youtube-iframe': path.resolve(webStubs, 'react-native-youtube-iframe.ts'),
      'react-native-webview': path.resolve(webStubs, 'react-native-webview.ts'),
      '@expo/vector-icons/MaterialCommunityIcons': path.resolve(webStubs, 'expo-vector-icons.ts'),
      '@expo/vector-icons': path.resolve(webStubs, 'expo-vector-icons.ts'),
    },
  },
  module: {
    rules: [
      babelLoaderConfig,
      {
        test: /\.m?[jt]sx?$/,
        resolve: { fullySpecified: false },
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.ttf$/,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(appDirectory, 'web', 'index.html'),
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(appDirectory, 'node_modules', 'react-native-vector-icons', 'Fonts', 'MaterialCommunityIcons.ttf'),
          to: path.resolve(appDirectory, 'docs', 'fonts'),
        },
        {
          from: path.resolve(appDirectory, 'node_modules', 'react-native-vector-icons', 'Fonts', 'MaterialIcons.ttf'),
          to: path.resolve(appDirectory, 'docs', 'fonts'),
        },
      ],
    }),
  ],
  devServer: {
    static: {
      directory: path.resolve(appDirectory, 'docs'),
    },
    hot: true,
    port: 8080,
    historyApiFallback: true,
  },
};
};
