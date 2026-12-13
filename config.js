/* CityFix баптаулары
 * 1) Firebase қоспасаңыз да қосымша ДЕМО режимде жұмыс істейді:
 *    деректер осы браузерде сақталады, бір браузердегі index.html мен dashboard.html бір-бірін көреді.
 * 2) Ортақ (нақты) деректер үшін Firebase Console → Project settings → Your apps → Web app
 *    бөлімінен firebaseConfig объектісін көшіріп, төмендегі firebase: null орнына қойыңыз.
 */
window.CITYFIX_CONFIG = {
  firebase: null,
  /* Мысалы:
  firebase: {
    apiKey: "AIza...",
    authDomain: "cityfix-demo.firebaseapp.com",
    projectId: "cityfix-demo",
    storageBucket: "cityfix-demo.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
  },
  */

  // Картаның бастапқы орны: Алматы, Бостандық ауданы
  center: [43.2275, 76.9020],
  zoom: 15
};
