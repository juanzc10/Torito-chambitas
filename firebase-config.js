/* Configuración de Firebase para Torito Chambitas (proyecto torito-chambitas).
   Estos datos son públicos por diseño: la seguridad la dan las reglas de Firestore (firestore.rules).
   ADMINS: correos de Google que pueden entrar a la central. Si agregas uno, agrégalo también en firestore.rules. */
window.FB_CONFIG = {
  apiKey: "AIzaSyA4vdGjapN8HM2AS6_HFfFkzcHskFqt6kE",
  authDomain: "torito-chambitas.firebaseapp.com",
  projectId: "torito-chambitas",
  storageBucket: "torito-chambitas.firebasestorage.app",
  messagingSenderId: "369249542362",
  appId: "1:369249542362:web:af744100fbd17879d545e3"
};
window.ADMINS = ["toritodeliveryperote@gmail.com"];

/* App Check (reCAPTCHA v3): protege la escritura a Firestore contra bots/abuso.
   Pasos para activarlo:
   1. En la consola de Firebase → App Check → registra la app web con el proveedor
      reCAPTCHA v3. Google te da una "clave del sitio" (site key) pública.
   2. Pega esa clave aquí abajo (entre las comillas).
   3. En App Check → APIs, pon Cloud Firestore en "Exigir" (enforce).
   Mientras esté vacío, App Check no se activa y la app sigue funcionando igual. */
window.APPCHECK_SITE_KEY = "";
