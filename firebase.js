// Firebase Web SDK (Modular v13 CDN) — zero-bundler browser setup for TestYourMicrophone.com
const FIREBASE_SDK_VERSION = '13.4.0';

export const firebaseConfig = {
  apiKey: 'AIzaSyAEXxQmhz64C3e9W0YOfxxdvtdzAtrxo5A',
  authDomain: 'testyourmicrophone-com.firebaseapp.com',
  projectId: 'testyourmicrophone-com',
  storageBucket: 'testyourmicrophone-com.firebasestorage.app',
  messagingSenderId: '464625000422',
  appId: '1:464625000422:web:ea47fe0c3cb4b132ac0027',
  measurementId: 'G-M6VW78VGG2'
};

let initPromise = null;

export function initFirebase() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const [{ getApp, getApps, initializeApp }, { getAnalytics, isSupported }] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-analytics.js`)
      ]);

      const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      const analyticsSupported = await isSupported().catch(() => false);
      const analytics = analyticsSupported ? getAnalytics(app) : null;

      window.__TYM_FIREBASE__ = { app, analytics };
      return window.__TYM_FIREBASE__;
    } catch {
      return null;
    }
  })();

  return initPromise;
}

if (typeof window !== 'undefined') {
  const start = () => {
    void initFirebase();
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(start, { timeout: 3000 });
  } else {
    window.setTimeout(start, 2000);
  }
}
