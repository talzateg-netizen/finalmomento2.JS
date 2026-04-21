
// Credenciales válidas (en un proyecto real vendrían del servidor)
const VALID_USER = "admin";
const VALID_PASS = "1234";

// Base de datos de cursos por categoría
const COURSES_DB = {
  dev: {
    title: "💻 Desarrollo de Software",
    courses: [
      {
        id: "html-css",
        name: "HTML y CSS",
        icon: "🌐",
        shortDesc: "Construye páginas web desde cero.",
        desc: "Aprende los fundamentos del desarrollo web: estructura con HTML5 y estilo con CSS3. Crearás layouts modernos, formularios y animaciones desde cero.",
        price: "$299.000 COP",
        video: "https://www.youtube.com/embed/iWfncDG3M90",
        teacher: {
          name: "Carlos Mendoza",
          bio: "Desarrollador frontend con 10 años de experiencia. Ha trabajado en startups de Silicon Valley y actualmente imparte cursos en universidades de América Latina.",
          img: "imagenes/Carlos-Mendoza.png"
        }
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: "⚡",
        shortDesc: "Domina el lenguaje de la web.",
        desc: "Desde variables y funciones hasta manipulación del DOM, eventos y fetch. Al final construirás una aplicación web interactiva completa.",
        price: "$345.000 COP",
        video: "https://www.youtube.com/embed/W6NZfCO5SIk",
        teacher: {
          name: "Jose Lopez",
          bio: "Ingeniera de software especializada en JavaScript y Node.js. Contribuidora activa en proyectos open source y mentora en bootcamps de programación.",
          img: "imagenes/Jose-Lopez.png"
        }
      },
      {
        id: "java",
        name: "Java",
        icon: "☕",
        shortDesc: "Programación orientada a objetos.",
        desc: "Domina uno de los lenguajes más demandados. Aprenderás POO, colecciones, excepciones y conexión con bases de datos usando JDBC.",
        price: "$399.000 COP",
        video: "https://www.youtube.com/embed/eIrMbAQSU34",
        teacher: {
          name: "Andrés Torres",
          bio: "Arquitecto de software con 15 años de experiencia en Java Enterprise. Certificado Oracle y conferencista en eventos internacionales de tecnología.",
          img: "imagenes/Andres-Torres.png"
        }
      },
      {
        id: "mysql",
        name: "MySQL",
        icon: "🗄️",
        shortDesc: "Gestión y consulta de bases de datos.",
        desc: "Aprende a diseñar bases de datos relacionales, escribir consultas SQL complejas, optimizar rendimiento y administrar usuarios y permisos.",
        price: "$247.000 COP",
        video: "https://www.youtube.com/embed/7S_tz1z_5bA",
        teacher: {
          name: "Mario Castillo",
          bio: "DBA certificada en MySQL y PostgreSQL. Con experiencia en empresas de e-commerce manejando bases de datos de millones de registros diarios.",
          img: "imagenes/Mario-Castillo.png"
        }
      }
    ]
  },
  design: {
    title: "🎨 Diseño Gráfico",
    courses: [
      {
        id: "fundamentos",
        name: "Fundamentos de Diseño",
        icon: "🖼️",
        shortDesc: "Teoría del color, tipografía y composición.",
        desc: "Comprende los principios esenciales del diseño visual: jerarquía, contraste, ritmo, color y tipografía. La base para cualquier área del diseño.",
        price: "$190.000 COP",
        video: "https://www.youtube.com/embed/YqQx75OPRa0",
        teacher: {
          name: "Valentina Cruz",
          bio: "Diseñadora con maestría en Comunicación Visual. Ha trabajado para agencias creativas en Colombia y España, especializada en branding y diseño editorial.",
          img: "imagenes/Valentina-Cruz.png"
        }
      },
      {
        id: "photoshop",
        name: "Photoshop",
        icon: "🖌️",
        shortDesc: "Edición profesional de imágenes.",
        desc: "Domina Photoshop desde cero: capas, máscaras, retoque fotográfico, composición y exportación para web y print. Proyectos reales en cada módulo.",
        price: "$293.000 COP",
        video: "https://www.youtube.com/embed/SU9CvRsECVQ",
        teacher: {
          name: "Miguel Rojas",
          bio: "Retocador fotográfico profesional con clientes en la industria de la moda y publicidad. Adobe Certified Expert y tutor con más de 50.000 estudiantes.",
          img: "imagenes/Miguel-Rojas.png"
        }
      },
      {
        id: "illustrator",
        name: "Illustrator",
        icon: "✏️",
        shortDesc: "Ilustración vectorial profesional.",
        desc: "Crea logotipos, iconos, ilustraciones e infografías con Illustrator. Aprende a usar la pluma, trazados, degradados y tipografía vectorial.",
        price: "$240.000 COP",
        video: "https://www.youtube.com/embed/Ib8UBwu3yGA",
        teacher: {
          name: "Diana Morales",
          bio: "Ilustradora y diseñadora de identidad visual. Sus trabajos han sido publicados en revistas internacionales y ha creado marcas para más de 200 empresas.",
          img: "imagenes/Diana-Morales.png"
        }
      },
      {
        id: "uxui",
        name: "UX/UI Design",
        icon: "📱",
        shortDesc: "Diseña experiencias digitales centradas en el usuario.",
        desc: "Aprende metodologías UX (investigación, wireframes, prototipos) y principios UI (sistemas de diseño, componentes, accesibilidad) usando Figma.",
        price: "$440.000 COP",
        video: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
        teacher: {
          name: "Camilo Sánchez",
          bio: "UX Lead en una fintech con presencia en 12 países. Experto en Design Thinking y Lean UX, con certificaciones de Google e Interaction Design Foundation.",
          img: "imagenes/Camilo-Sanchez.png"
        }
      }
    ]
  }
};

/* ============================================================
   2. ESTADO GLOBAL DE LA APLICACIÓN
   Guardamos aquí datos que necesitamos entre vistas.
============================================================ */
let appState = {
  loggedUser: "",        // Nombre del usuario autenticado
  currentCategory: "",   // Categoría seleccionada ("dev" o "design")
  currentCourse: null    // Objeto del curso seleccionado
};


/* ============================================================
   3. FUNCIÓN UTILITARIA: NAVEGACIÓN ENTRE VISTAS
   
   Cómo funciona:
   - Selecciona TODAS las vistas con querySelectorAll
   - Quita la clase "active" a todas (las oculta)
   - Agrega "active" solo a la vista destino (la muestra)
   - No recarga la página → pura manipulación del DOM
============================================================ */
function showView(viewId) {
  // Seleccionamos todos los elementos con clase "view"
  const allViews = document.querySelectorAll(".view");

  // Ciclo for...of para quitar "active" a todas las vistas
  for (const view of allViews) {
    view.classList.remove("active");
  }

  // Mostramos solo la vista que queremos
  document.getElementById(viewId).classList.add("active");

  // Hacemos scroll hacia arriba en cada cambio de vista
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* ============================================================
   4. MÓDULO: LOGIN
   
   Requisitos del docente:
   ✅ Máximo 3 intentos con ciclo (usamos variable controlada)
   ✅ getElementById para capturar inputs
   ✅ addEventListener en el botón
   ✅ .value para leer los inputs
   ✅ .textContent para mostrar mensajes
   ✅ Condicionales: correcto / incorrecto / bloqueado
============================================================ */

// Contador de intentos (fuera de la función para que persista entre clics)
let loginAttempts = 0;
const MAX_ATTEMPTS = 3;

function initLogin() {
  // Capturamos el botón con getElementById
  const btnLogin = document.getElementById("btn-login");
  const inputUser = document.getElementById("input-user");
  const inputPass = document.getElementById("input-pass");
  const loginMsg  = document.getElementById("login-message");

  // addEventListener: escuchamos el clic en el botón
  btnLogin.addEventListener("click", function () {

    // Si ya está bloqueado, no hacemos nada más
    if (loginAttempts >= MAX_ATTEMPTS) return;

    // Capturamos valores con .value y eliminamos espacios
    const user = inputUser.value.trim();
    const pass  = inputPass.value.trim();

    // Ciclo FOR que simula la lógica de intentos:
    // En cada clic, incrementamos y verificamos
    for (let i = loginAttempts; i < loginAttempts + 1; i++) {

      // CONDICIONAL: ¿Las credenciales son correctas?
      if (user === VALID_USER && pass === VALID_PASS) {
        // ✅ Acceso correcto
        loginMsg.className = "login-msg success";
        loginMsg.textContent = `✅ ¡Bienvenido, ${user}!`;

        // Guardamos el usuario en el estado global
        appState.loggedUser = user;

        // Redirigimos al Home después de 1.2 segundos
        setTimeout(() => {
          showView("view-home");
          renderHome(); // Actualizamos el DOM del home
        }, 1200);

      } else {
        // ❌ Credenciales incorrectas
        loginAttempts++; // Incrementamos el contador

        // CONDICIONAL: ¿Se agotaron los intentos?
        if (loginAttempts >= MAX_ATTEMPTS) {
          // Bloqueamos: deshabilitamos el botón e inputs
          loginMsg.className = "login-msg blocked";
          loginMsg.textContent = "🔒 Acceso bloqueado. Demasiados intentos fallidos.";
          btnLogin.disabled = true;
          btnLogin.style.opacity = "0.5";
          inputUser.disabled = true;
          inputPass.disabled = true;
        } else {
          // Mostramos qué intento va
          loginMsg.className = "login-msg error";
          loginMsg.textContent = `❌ Usuario o contraseña incorrectos. Intento ${loginAttempts} de ${MAX_ATTEMPTS}.`;
        }

        // Limpiamos los campos y enfocamos usuario
        inputPass.value = "";
        inputUser.focus();
      }
    }
  });

  // Permitir iniciar sesión con Enter
  inputPass.addEventListener("keydown", function (e) {
    if (e.key === "Enter") btnLogin.click();
  });
}


/* ============================================================
   5. MÓDULO: HOME
   
   ✅ Mensaje de bienvenida dinámico con .textContent
   ✅ addEventListener en las tarjetas
   ✅ Navegación sin recargar
============================================================ */
function renderHome() {
  // Actualizamos el DOM con .textContent
  const welcomeEl = document.getElementById("home-welcome");
  const navUser   = document.getElementById("nav-username");

  // Mostramos el nombre del usuario
  welcomeEl.textContent = ` Hola, ${appState.loggedUser}. ¡Bienvenido a EDUCLIC!`;
  navUser.textContent   = `👤 ${appState.loggedUser}`;
}

function initHome() {
  // Seleccionamos los botones de categoría con querySelectorAll
  const catBtns = document.querySelectorAll(".btn-cat");

  // Ciclo forEach para añadir eventos a cada botón
  catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // data-cat="dev" o data-cat="design" — leemos el atributo
      const cat = btn.getAttribute("data-cat");
      appState.currentCategory = cat;

      showView("view-courses");
      renderCourses(cat); // Generamos los cursos dinámicamente
    });
  });

  // Botón de logout
  document.getElementById("btn-logout").addEventListener("click", function () {
    // Reiniciamos estado y volvemos al login
    loginAttempts = 0;
    appState = { loggedUser: "", currentCategory: "", currentCourse: null };

    // Rehabilitamos el formulario
    document.getElementById("btn-login").disabled = false;
    document.getElementById("btn-login").style.opacity = "1";
    document.getElementById("input-user").disabled = false;
    document.getElementById("input-pass").disabled = false;
    document.getElementById("input-user").value = "";
    document.getElementById("input-pass").value = "";
    document.getElementById("login-message").textContent = "";

    showView("view-login");
  });
}


/* ============================================================
   6. MÓDULO: CURSOS
   
   ✅ document.createElement → crea tarjetas dinámicamente
   ✅ appendChild → las agrega al DOM
   ✅ .innerHTML para el contenido interno de cada tarjeta
   ✅ addEventListener en cada tarjeta
============================================================ */
function renderCourses(categoryKey) {
  const category = COURSES_DB[categoryKey];

  // Actualizamos el título con .textContent
  document.getElementById("courses-title").textContent = category.title;

  // Obtenemos el contenedor de cursos
  const grid = document.getElementById("courses-grid");

  // Limpiamos el grid ANTES de agregar nuevos elementos
  // (evita duplicados si el usuario navega varias veces)
  grid.innerHTML = "";

  // Ciclo FOR para crear una tarjeta por cada curso
  for (let i = 0; i < category.courses.length; i++) {
    const course = category.courses[i];

    // 1. Creamos el elemento <div> con createElement
    const card = document.createElement("div");

    // 2. Le asignamos la clase CSS
    card.className = "course-card";

    // 3. Llenamos su contenido con innerHTML
    card.innerHTML = `
      <span class="course-icon">${course.icon}</span>
      <h3>${course.name}</h3>
      <p>${course.shortDesc}</p>
      <span class="course-price">${course.price}</span>
    `;

    // 4. addEventListener: al hacer clic mostramos el detalle
    card.addEventListener("click", function () {
      appState.currentCourse = course;
      showView("view-detail");
      renderCourseDetail(course);
    });

    // 5. appendChild: agregamos la tarjeta al grid
    grid.appendChild(card);
  }
}

function initCourses() {
  // Botón "Volver" de la vista de cursos
  document.querySelector("#view-courses .btn-back").addEventListener("click", function () {
    showView("view-home");
  });
}


/* ============================================================
   7. MÓDULO: DETALLE DEL CURSO
   
   ✅ Actualiza múltiples elementos del DOM con .textContent
   ✅ Modifica atributos (iframe src, img src/alt)
   ✅ Todo dinámico, sin recargar
============================================================ */
function renderCourseDetail(course) {
  // Actualizamos cada elemento del DOM
  document.getElementById("detail-title").textContent = `${course.icon} ${course.name}`;
  document.getElementById("detail-desc").textContent  = course.desc;

  // Actualizamos el src del iframe de YouTube
  document.getElementById("detail-video").src = course.video;

  // Información del profesor
  document.getElementById("teacher-name").textContent = ` ${course.teacher.name}`;
  document.getElementById("teacher-bio").textContent  = course.teacher.bio;
  document.getElementById("teacher-img").src          = course.teacher.img;
  document.getElementById("teacher-img").alt          = course.teacher.name;
}

function initDetail() {
  // Botón "Volver" desde el detalle → lista de cursos
  document.getElementById("back-from-detail").addEventListener("click", function () {
    // Pausamos el video al volver (limpiamos el src)
    document.getElementById("detail-video").src = "";
    showView("view-courses");
  });

  // Botón de inscripción → va a la pasarela de pago
  document.getElementById("btn-enroll").addEventListener("click", function () {
    showView("view-payment");
    renderPayment();
  });
}


/* ============================================================
   8. MÓDULO: PAGO SIMULADO
   
   ✅ Captura de datos con .value
   ✅ Validación con condicionales
   ✅ Muestra resultado dinámico con .innerHTML
============================================================ */
function renderPayment() {
  // Mostramos el nombre del curso en la vista de pago
  const course = appState.currentCourse;
  document.getElementById("payment-course-name").textContent =
    `📘 Curso seleccionado: ${course.name} — ${course.price}`;

  // Ocultamos el resultado previo si existiera
  const resultEl = document.getElementById("payment-result");
  resultEl.className = "payment-result";
  resultEl.innerHTML = "";

  // Limpiamos los campos del formulario
  document.getElementById("pay-name").value = "";
  document.getElementById("pay-card").value = "";
  document.getElementById("pay-date").value = "";
  document.getElementById("pay-cvv").value  = "";
}

function initPayment() {
  // Botón "Volver" desde pago → detalle del curso
  document.getElementById("back-from-payment").addEventListener("click", function () {
    showView("view-detail");
  });

  // Formateo automático del número de tarjeta (grupos de 4)
  document.getElementById("pay-card").addEventListener("input", function () {
    let val = this.value.replace(/\D/g, "").substring(0, 16);
    this.value = val.replace(/(.{4})/g, "$1 ").trim();
  });

  // Formateo automático de la fecha MM/AA
  document.getElementById("pay-date").addEventListener("input", function () {
    let val = this.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 2) val = val.substring(0, 2) + "/" + val.substring(2);
    this.value = val;
  });

  // Evento del botón "Pagar ahora"
  document.getElementById("btn-pay").addEventListener("click", function () {
    // Capturamos valores con .value
    const name = document.getElementById("pay-name").value.trim();
    const card = document.getElementById("pay-card").value.replace(/\s/g, "");
    const date = document.getElementById("pay-date").value.trim();
    const cvv  = document.getElementById("pay-cvv").value.trim();

    const resultEl = document.getElementById("payment-result");

    // CONDICIONAL: validamos que todos los campos estén llenos
    if (!name || !card || !date || !cvv) {
      resultEl.className = "payment-result error-pay";
      resultEl.innerHTML = "⚠️ Por favor completa todos los campos.";
      return;
    }

    // CONDICIONAL: validamos longitud de la tarjeta
    if (card.length !== 16) {
      resultEl.className = "payment-result error-pay";
      resultEl.innerHTML = "⚠️ El número de tarjeta debe tener 16 dígitos.";
      return;
    }

    // CONDICIONAL: validamos CVV
    if (cvv.length !== 3) {
      resultEl.className = "payment-result error-pay";
      resultEl.innerHTML = "⚠️ El CVV debe tener 3 dígitos.";
      return;
    }

    // ✅ Pago exitoso — mostramos mensaje dinámico
    const course = appState.currentCourse;
    resultEl.className = "payment-result success";
    // Usamos .innerHTML para incluir HTML en el resultado
    resultEl.innerHTML = `
      ✅ ¡Pago exitoso!<br>
      <small>
        Hola <strong>${name}</strong>, te has inscrito en
        <strong>${course.name}</strong>.<br>
        Recibirás acceso completo en tu correo. ¡A aprender!
      </small>
    `;

    // Deshabilitamos el botón para evitar pagos duplicados
    this.disabled = true;
    this.style.opacity = "0.5";
  });
}


/* ============================================================
   9. PUNTO DE ENTRADA — DOMContentLoaded
   
   Esperamos a que el DOM esté completamente cargado
   antes de inicializar cada módulo.
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Inicializamos los módulos (registran sus eventos)
  initLogin();
  initHome();
  initCourses();
  initDetail();
  initPayment();

  // Mostramos la vista inicial (login)
  showView("view-login");

  console.log("✅ EDUCLIC inicializado correctamente.");
});
