import 'dotenv/config';

export default {
  expo: {
    name: "Skip",
    slug: "SkipApp",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#FF8000"
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.skip.fooddelivery",
      infoPlist: {
        NSLocationWhenInUseUsageDescription:
          "Skip needs your location to show restaurants near you.",
        NSCameraUsageDescription:
          "Skip needs camera access to scan payment cards."
      }
    },
    scheme: "com.skip.fooddelivery",
    android: {
      package: "com.skip.fooddelivery",
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#FF8000"
      },
      edgeToEdgeEnabled: true,
      permissions: [
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION"
      ]
    },
    plugins: [
      "expo-font",
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission:
            "Skip needs your location to show restaurants near you."
        }
      ],
      "expo-web-browser"
    ],
    extra: {
      googleClientId: process.env.GOOGLE_CLIENT_ID,
      eas: {
        projectId: "c077aafe-0936-4ec4-bbea-1169843cdb5e"
      }
    }
  }
};
