// 1. Importar SDK de Firebase (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// 2. Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA-HyBguyyU87An5T1B3nY6JV2mKKl6Tok",
  authDomain: "ipm-g10.firebaseapp.com",
  databaseURL: "https://ipm-g10-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ipm-g10",
  storageBucket: "ipm-g10.firebasestorage.app",
  messagingSenderId: "859822041051",
  appId: "1:859822041051:web:2e54e6c0be69d78ccc69fe"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const alertaRef = ref(db, 'dispositivo_G10/alerta_nino');
const comandoRef = ref(db, 'dispositivo_G10/comando_padre');

// Exportamos funciones limpias para que el resto de la app las use
export function escucharEstadoAlerta(callback) {
    onValue(alertaRef, (snapshot) => {
        callback(snapshot.val());
    });
}

export function enviarComandoAlDispositivo(comando) {
    return set(comandoRef, comando);
}