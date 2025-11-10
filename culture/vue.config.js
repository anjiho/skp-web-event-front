const webpack = require('webpack');

module.exports = {
  devServer: {
    https: true,
    // 프록시 설정
    proxy: {
      // 프록시 요청을 보낼 api의 시작 부분
      '/api': {
        // 프록시 요청을 보낼 서버의 주소
        target: process.env.API_PROXY_PATH,
      },
    },
  },
  chainWebpack: (config) => {
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap((options) => {
        // modify the options...
        options.compilerOptions = {
          isCustomElement: (tag) => tag.startsWith('a-'),
        };
        return options;
      });

    // Add a rule to transpile fireworks-js
    config.module
      .rule('fireworks-js')
      .test(/\.js$/)
      .include.add(/node_modules\/fireworks-js/)
      .end()
      .use('babel-loader')
      .loader('babel-loader')
      .tap((options) => {
        options = {
          presets: ['@babel/preset-env'],
          plugins: ['@babel/plugin-proposal-class-properties'],
        };
        return options;
      });
  },
  configureWebpack: {
    plugins: [
      new webpack.DefinePlugin({
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false), // 'true'로 설정하면 자세한 불일치 정보를 얻을 수 있습니다.
      }),
    ],
  },
  publicPath: process.env.VUE_APP_PUBLIC_PATH,
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'public/index.html',
      filename: 'index.html',
    },
    gwangju: {
      entry: 'src/pages/gwangju/main.js',
      template: 'public/gwangju.html',
      filename: 'gwangju.html',
    },
    paju: {
      entry: 'src/pages/paju/main.js',
      template: 'public/paju.html',
      filename: 'paju.html',
    },
    pin: {
      entry: 'src/pages/pin/main.js',
      template: 'public/pin.html',
      filename: 'pin.html',
    },
  },
};
