module.exports = {
  dependencies: {
    'react-native-vector-icons': {
      platforms: {
        android: {
          sourceDir: '../node_modules/react-native-vector-icons/android',
          packageImportPath: 'import io.callstack.react_native_vector_icons.VectorIconsPackage;',
        },
      },
    },
  },
};