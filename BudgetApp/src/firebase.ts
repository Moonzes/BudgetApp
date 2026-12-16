import {initializeApp} from 'firebase/app'
import {getAuth} from 'firebase/auth'
import {initializeFirestore, persistentLocalCache, persistentMultipleTabManager} from 'firebase/firestore'

// Deze gegevens zijn niet geheim: ze staan in elke Firebase-webapp.
// De beveiligingsregels in firestore.rules beschermen je gegevens.
const firebaseConfig = {
  apiKey: 'AIzaSyA9ZH4hB3Y2VW4lBmyi3dPA_kZODmlsP10',
  authDomain: 'budgetapp-5ea83.firebaseapp.com',
  projectId: 'budgetapp-5ea83',
  storageBucket: 'budgetapp-5ea83.firebasestorage.app',
  messagingSenderId: '159414817070',
  appId: '1:159414817070:web:68946d0edf56dd11312abf',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
auth.languageCode = 'nl'

export const db = initializeFirestore(app, {
  // Velden zonder waarde (bv. geen eigen pictogram) gewoon overslaan
  ignoreUndefinedProperties: true,
  // Offline werken: je gegevens blijven op het toestel bewaard, en wat je
  // zonder internet ingeeft, wordt later vanzelf naar Firebase gestuurd.
  localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()}),
})
