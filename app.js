// Importamos nuestra pipeline de datos
import { escucharEstadoAlerta, enviarComandoAlDispositivo } from './firebase-service.js';

// Elementos del DOM (Interfaz)
const body = document.body;
const estadoTexto = document.getElementById('estado-texto');
const btnLuz = document.getElementById('btn-luz');

// 1. Affordance: Escuchar cambios en la alerta del niño en tiempo real
escucharEstadoAlerta((hayAlerta) => {
    if (hayAlerta === true) {
        body.classList.add('alerta-activa');
        estadoTexto.innerText = "¡ALERTA! Conexión Perdida";
    } else {
        body.classList.remove('alerta-activa');
        estadoTexto.innerText = "Estado: Seguro y Conectado";
    }
});

// 2. Acción del Padre: Enviar comando al pulsar el botón
btnLuz.addEventListener('click', () => {
    enviarComandoAlDispositivo("encender_luz")
        .then(() => {
            // Feedback visual temporal
            const textoOriginal = btnLuz.innerText;
            btnLuz.innerText = "¡Comando Enviado!";
            btnLuz.style.backgroundColor = "#4caf50"; // Verde de éxito
            
            setTimeout(() => {
                btnLuz.innerText = textoOriginal;
                btnLuz.style.backgroundColor = "var(--color-boton)";
                // Devolvemos el estado a reposo para poder volver a activar la alerta luego
                enviarComandoAlDispositivo("reposo");
            }, 2000);
        })
        .catch((error) => console.error("Error al enviar comando: ", error));
});