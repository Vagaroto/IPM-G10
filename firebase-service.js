// 1. Importar SDK de Firebase (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// 2. Configuración de Firebase
const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    databaseURL: "https://TU_PROYECTO-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "TU_PROYECTO",
    storageBucket: "TU_PROYECTO.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID"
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