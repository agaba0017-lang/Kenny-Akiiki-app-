export default {
  expo: {
    name: "Akiiki Kenny App",
    slug: "kenny-akiiki-app-2",
owner: "kenny-arts",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    scheme: "akiikikennyapp",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.kennyakiiki.app"
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true,
      package: "com.kennyakiiki.app"
    },
    web: {
      favicon: "./assets/favicon.png"
    } ,
    extra: {
  eas: {
    projectId: "a7c14d22-f303-40ec-b026-7675028055a9"
  }
    }
  }
};
