module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // WatermelonDB용 플러그인 (필수)
      ['@babel/plugin-proposal-decorators', { legacy: true }],
    ],
  };
};