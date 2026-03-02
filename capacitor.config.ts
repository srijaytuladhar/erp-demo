import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.fonepay.ims',
  appName: 'ims-ui',
  webDir: 'dist/ims-ui/browser',
  server: {
    cleartext: true
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    }
  }
};

export default config;
