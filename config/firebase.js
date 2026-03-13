const admin = require('firebase-admin');

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  try {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  } catch (error) {
    console.error('❌ Error parsing FIREBASE_SERVICE_ACCOUNT_JSON:', error.message);
  }
}

if (!serviceAccount) {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './firebase-service-account.json';
  try {
    serviceAccount = require(require('path').resolve(serviceAccountPath));
  } catch (error) {
    console.warn('⚠️ No Firebase service account file found. Security features may be limited.');
  }
}

if (serviceAccount) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
} else {
  console.error('❌ Firebase Admin SDK failed to initialize: No credentials provided.');
}

module.exports = admin;
