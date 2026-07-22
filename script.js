// ===============================
// CloudBrain AI
// Asistente inteligente educativo
// ===============================

const boton = document.getElementById("generar");
const temaInput = document.getElementById("tema");

const resultado = document.getElementById("resultado");

const resumen = document.getElementById("resumen");
const conceptos = document.getElementById("conceptos");
const preguntas = document.getElementById("preguntas");
const ejemplo = document.getElementById("ejemplo");

const loading = document.getElementById("loading");


// Base de conocimientos

const contenidos = {

    "cloud computing": {

        resumen:
        "Cloud Computing es un modelo tecnológico que permite acceder a recursos informáticos como almacenamiento, servidores y aplicaciones mediante Internet sin necesidad de tener una infraestructura propia.",

        conceptos:
        "• Computación en la nube<br>• SaaS<br>• PaaS<br>• IaaS<br>• Virtualización<br>• Escalabilidad",

        preguntas:
        "1. ¿Qué es Cloud Computing?<br><br>" +
        "2. ¿Qué significa SaaS?<br><br>" +
        "3. ¿Cuáles son las ventajas de la nube?<br><br>" +
        "4. ¿Qué es IaaS?<br><br>" +
        "5. ¿Qué empresas utilizan servicios cloud?",

        ejemplo:
        "Google Drive, Microsoft Azure y Amazon Web Services son ejemplos de servicios basados en computación en la nube."
    },


    "inteligencia artificial": {

        resumen:
        "La Inteligencia Artificial es una rama de la informática que permite a las máquinas aprender, analizar información y realizar tareas que normalmente requieren inteligencia humana.",

        conceptos:
        "• Machine Learning<br>• Redes neuronales<br>• Automatización<br>• Algoritmos<br>• Datos",

        preguntas:
        "1. ¿Qué es Inteligencia Artificial?<br><br>" +
        "2. ¿Qué es Machine Learning?<br><br>" +
        "3. ¿Dónde se aplica la IA?<br><br>" +
        "4. ¿Qué importancia tienen los datos?<br><br>" +
        "5. ¿Qué ventajas ofrece la IA?",

        ejemplo:
        "Los asistentes virtuales como Siri, Alexa y sistemas de recomendación utilizan Inteligencia Artificial."
    },


    "redes": {

        resumen:
        "Las redes informáticas permiten conectar dispositivos para compartir información y recursos mediante diferentes protocolos de comunicación.",

        conceptos:
        "• Router<br>• Switch<br>• IP<br>• Protocolos<br>• Internet",

        preguntas:
        "1. ¿Qué es una red informática?<br><br>" +
        "2. ¿Qué función cumple un router?<br><br>" +
        "3. ¿Qué es una dirección IP?<br><br>" +
        "4. ¿Qué es un protocolo?<br><br>" +
        "5. ¿Qué tipos de redes existen?",

        ejemplo:
        "Una red WiFi doméstica permite conectar teléfonos, computadoras y otros dispositivos a Internet."
    },


    "bases de datos": {

        resumen:
        "Una base de datos es un sistema organizado para almacenar, administrar y consultar información de manera eficiente.",

        conceptos:
        "• Tablas<br>• Registros<br>• SQL<br>• Gestión de datos<br>• Servidores",

        preguntas:
        "1. ¿Qué es una base de datos?<br><br>" +
        "2. ¿Qué es SQL?<br><br>" +
        "3. ¿Qué es una tabla?<br><br>" +
        "4. ¿Qué función tiene un gestor de base de datos?<br><br>" +
        "5. ¿Qué bases de datos conoces?",

        ejemplo:
        "Un sistema universitario utiliza bases de datos para almacenar estudiantes, cursos y calificaciones."
    },


    "ciberseguridad": {

        resumen:
        "La ciberseguridad protege sistemas, redes y datos contra ataques informáticos y accesos no autorizados.",

        conceptos:
        "• Seguridad informática<br>• Malware<br>• Firewall<br>• Criptografía<br>• Protección de datos",

        preguntas:
        "1. ¿Qué es ciberseguridad?<br><br>" +
        "2. ¿Qué es un malware?<br><br>" +
        "3. ¿Para qué sirve un firewall?<br><br>" +
        "4. ¿Qué es la criptografía?<br><br>" +
        "5. ¿Por qué es importante proteger los datos?",

        ejemplo:
        "Un antivirus y un firewall ayudan a proteger una computadora frente a amenazas digitales."
    }

};


// Evento del botón

boton.addEventListener("click", () => {


    let tema = temaInput.value.toLowerCase().trim();


    if(tema === ""){

        alert("Por favor escribe un tema.");

        return;

    }


    loading.classList.remove("hidden");

    resultado.classList.add("hidden");


    setTimeout(()=>{


        loading.classList.add("hidden");


        let encontrado = contenidos[tema];


        if(encontrado){


            resumen.innerHTML = encontrado.resumen;

            conceptos.innerHTML = encontrado.conceptos;

            preguntas.innerHTML = encontrado.preguntas;

            ejemplo.innerHTML = encontrado.ejemplo;


        }else{


            resumen.innerHTML =
            "No encontramos información para ese tema.";

            conceptos.innerHTML =
            "Prueba con: Cloud Computing, Inteligencia Artificial, Redes, Bases de Datos o Ciberseguridad.";

            preguntas.innerHTML =
            "Ingresa uno de los temas disponibles.";

            ejemplo.innerHTML =
            "La base educativa puede ampliarse agregando nuevos temas.";

        }


        resultado.classList.remove("hidden");


    },1500);


});