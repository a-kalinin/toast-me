/* global __dirname, require, module*/

const path = require('path');
const fs = require('fs');
const autoprefixer = require('autoprefixer');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const pkg = require('../../package.json');
const ESLintPlugin = require('eslint-webpack-plugin');
const webpack = require('webpack');

const appDirectory = fs.realpathSync(process.cwd());
const resolveApp = relativePath => path.resolve(appDirectory, relativePath);

module.exports = (env = {}) => {
  const libraryName = pkg.name;
  const isBuild = env === 'build' || Boolean(env.build);
  const mode = isBuild ? 'production' : 'development';
  const outputFile = isBuild ? libraryName + '.min.js' : libraryName + '.js';

  const config = {
    bail: true,
    mode: mode,
    entry: resolveApp('src/index.ts'),
    output: {
      path: resolveApp('lib'),
      filename: outputFile,
      library: libraryName,
      libraryTarget: 'umd',
      umdNamedDefine: true,
      globalObject: "typeof self !== 'undefined' ? self : this"
    },
    module: {
      rules: [
        {
          test: /(\.jsx|\.js|\.ts|\.tsx)$/,
          loader: 'babel-loader',
          exclude: /(node_modules|bower_components)/
        },
        {
          test: /\.scss$/,
          use: [
            require.resolve('style-loader'),
            {
              loader: require.resolve('css-loader'),
              options: {
                importLoaders: 1,
                modules: {
                  namedExport: false,
                  localIdentName: '[name]__[local]___[hash:base64:5]'
                }
              },
            },
            {
              loader: require.resolve('postcss-loader'),
              options: {
                postcssOptions: {
                  plugins: [
                    require.resolve('postcss-flexbugs-fixes'),
                    autoprefixer({
                      overrideBrowserslist: [
                        '>1%',
                        'last 4 versions',
                        'Firefox ESR',
                        'not ie < 9', // React doesn't support IE8 anyway
                      ],
                      flexbox: 'no-2009',
                    }),
                    require('cssnano')(),
                  ]
                },
              },
            },
            "sass-loader",
          ],
        }
      ]
    },
    plugins: [
      new ESLintPlugin({ extensions: ['jsx', 'js', 'ts', 'tsx'] }),
      new CleanWebpackPlugin(),
      new webpack.DefinePlugin({
        'VERSION': JSON.stringify(pkg.version)
      }),
    ],
    resolve: {
      modules: [
        path.resolve('./node_modules'),
        path.resolve('./src'),
      ],
      extensions: ['.json', '.js', '.ts', '.tsx']
    }
  };

  return config;
};
