export default {
  name: "Lime Media",
  slug: "lime-media",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./icon.png",
  scheme: "limemedia",
  userInterfaceStyle: "light",
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
    edgeToEdgeEnabled: true,
    package: "com.limemedia.app",
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./favicon.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./splash-icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff",
      },
    ],
    "expo-web-browser",
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    router: {},
    eas: {
      projectId: "9b5a8a62-8b27-429a-9c9a7a33b5e5d3e",
    },
  },
  owner: "limemedia",
};
