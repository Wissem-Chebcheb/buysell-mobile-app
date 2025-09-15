module.exports = function (api) {
  api.cache(true)
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      ['@babel/plugin-transform-flow-strip-types'],
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      ['@babel/plugin-proposal-class-properties', { loose: true }],
      ['module:react-native-dotenv'],
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          alias: {
            '*': ['node_modules/*'],
            '@components': './src/components',
            '@buttons': './src/components/basic/buttons',
            '@containers': './src/components/containers',
            '@screens': './src/screens',
            '@navigation': './src/navigation',
            '@assets': './src/assets',
            // "@libs/*": ["src/renderer/libs/*"],
            '@config': './src/config',
            // "@helpers/*": ["src/renderer/utils/helpers/*"],
            '@modals': './src/components/containers/modals',
            '@toSvg': './src/assets/svg',
            '@toPng': './src/assets/pictures',
            '@api': './src/services/api',
            '@colors': './src/config/colors.ts',
            '@fonts': './src/config/fonts.ts',
            '@routes': './src/navigation/routes.ts',
            '@services': './src/services',
            '@stores': './src/services/zustand',
            '@Types': './src/types',
            '@i18n': './src/i18n',
            '@utils': './src/utils',
            '@hooks': './src/hooks',
          },
          extensions: ['.ts', '.tsx'],
        },
      ],
    ],
  }
}
