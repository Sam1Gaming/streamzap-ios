import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.streamzap.app',
  appName: 'StreamZap',
  webDir: 'www',
  // Hosted web app: the native shell loads the live site in WKWebView.
  // Update the URL here (and re-run `npx cap sync ios`) to point at a new deploy.
  server: {
    url: 'https://streamzapio.netlify.app/',
    cleartext: false,
    androidScheme: 'https',
  },
  ios: {
    contentInset: 'always',
    backgroundColor: '#050508',
    // Allow in-app navigation to stay inside the web app; external links
    // (e.g. auth/payment providers) still open in Safari when tapped.
    limitsNavigationsToAppBoundDomains: false,
    scheme: 'StreamZap',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#050508',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#050508',
    },
  },
};

export default config;
