module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // WatermelonDB용 플러그인 (필수)
      [
        'module-resolver',
        {
          alias: {
            'react-native-worklets/plugin': 'react-native-worklets-core/plugin',
          },
        },
      ],
      ['@babel/plugin-proposal-decorators', { legacy: true }],

      // 아래 줄이 핵심입니다. 반드시 마지막에 있어야 합니다.
      'react-native-reanimated/plugin',
    ],
  };
};