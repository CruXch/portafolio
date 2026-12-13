//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//
//~~~SECCION MENÚ
//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//

//Agregar el .scrolled a las clases de nav para modificar el menu
//Cuando se hace scrollconst menuScroll = document.getElementById("navbar");
const menuScroll = document.getElementById('navbar')

window.addEventListener('scroll', () => {
  if(window.scrollY > 50) {
    menuScroll.classList.add('con-scroll')
  } else{
    menuScroll.classList.remove('con-scroll')
  }
});

//-----------------------------------------------------------------------------------------------------------

// Lógica para el Menú Hamburguesa en Móvil
const menuBarra = document.getElementById('menu-barra')
const navLinks = document.getElementById('nav-links')

menuBarra.addEventListener('click', () => {
    navLinks.classList.toggle('active')
    menuBarra.classList.toggle('active')
})
// Cerrar el menú automáticamente al hacer clic en un enlace del menú
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active')
        menuBarra.classList.remove('active')
    })
})
// Cerrar el menú automáticamente al hacer clic fuera del menú
document.addEventListener('click', (evento) =>{
  const ruta = evento.composedPath()

  if(navLinks.classList.contains('active') && !ruta.includes(navLinks) && !ruta.includes(menuBarra)) {
    navLinks.classList.remove('active')
    menuBarra.classList.remove('active')
  }
})


//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//
//~~~PROYECTOS
//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//


/* ==========================================================================
   LÓGICA: GENERAR TARJETAS
   ========================================================================== */
//Información de cada tarjeta/modal. Cada objeto del arreglo es una tarjeta/modal
const datosProyectos = [
  {
    id: "invenpro",
    nombre: "InvenPro",
    descripcionCorta: "Aplicación web que permite crear tomas de inventario ciclicas.",
    imagen: "assets/img/proyectos/invenpro.webp",
    imagenAlt: "Portada InvenPro",
    tecnologias: ["PHP", "JavaScript", "CSS", "HTML", "MySQL"],
    descripcion: "Aplicación web que permite crear tomas de inventario cíclicas. Enfocada a una empresa del sector harinero (Luego le pongo mas texto)",
    caracteristicas: ["Varios tipos de usuarios", "Importación de archivos .csv", "Generación de reportes en PDF"],
    capturas: [
      { src: "assets/img/proyectos/invenpro.webp", alt: "Foto de prueba" },
      { src: "assets/img/ventana.webp", alt: "Foto de prueba" },
      { src: "assets/img/proyectos/invenpro.webp", alt: "Foto de prueba" },
      { src: "assets/img/proyectos/invenpro.webp", alt: "Foto de prueba" }
    ],
    repo: "https://github.com/"
  },


  {
    id: "invenpro2",
    nombre: "InvenPro2",
    descripcionCorta: "Aplicación web que permite crear tomas de inventario ciclicas.",
    imagen: "assets/img/proyectos/invenpro.webp",
    imagenAlt: "Portada InvenPro",
    tecnologias: ["PHP", "JavaScript", "CSS", "HTML", "MySQL"],
    descripcion: "Aplicación web que permite crear tomas de inventario cíclicas. Enfocada a una empresa del sector harinero (Luego le pongo mas texto)",
    caracteristicas: ["Varios tipos de usuarios", "Importación de archivos .csv", "Generación de reportes en PDF"],
    capturas: [
      { src: "assets/img/proyectos/captura-1.webp", alt: "Foto de prueba" },
      { src: "assets/img/proyectos/captura-1.webp", alt: "Foto de prueba" }
    ],
  },

]


// Lógica para que se muestren las Tarjetas por cada objeto de arriba.
const listaProyectos = document.querySelector(".proyectos-lista")

if (listaProyectos) {

  // .map recorre datosProyectos y devuelve una LISTA con un texto HTML por proyecto
  const tarjetas = datosProyectos.map((proyecto) => {

    //Se buscan las 3 tecnologias principales usadas para poner en la tarjeta antes de crear el html 
    //dinámico de mas abajo del return
    const tecnologias = proyecto.tecnologias

      .slice(0, 3) // .slice(0, 3) -> toma solo las 3 primeras (el arreglo original no cambia)

      .map((tecnologia) => `<li>${tecnologia}</li>`) // Convierte cada tecnología de tecnologias en un texto: 
      // "<li>PHP</li> <li>JavaScript/li> <li>CSS</li>"

      .join("") //pega esa lista en UN solo texto, sin nada entre ellos.
      // Sin el join, JavaScript pondría comas entre los <li>

    return `
      <li class="proyecto">
        <img class="proyecto-imagen" src="${proyecto.imagen}" alt="${proyecto.imagenAlt}" width="1280" height="720">

        <div class="proyecto-texto">
          <h3 class="proyecto-nombre">
            <button class="proyecto-boton" type="button" aria-haspopup="dialog" data-proyecto="${proyecto.id}">
              ${proyecto.nombre}
            </button>
          </h3>
          <p class="proyecto-descripcion">${proyecto.descripcionCorta}</p>
          <ul class="proyecto-tecnologias">
            ${tecnologias}
          </ul>
          <span class="proyecto-indicacion" aria-hidden="true">Ver detalles</span>
        </div>
      </li>
    `
  })

  listaProyectos.innerHTML = tarjetas.join("") //.join("") los pega en UN solo texto, sin separadores.
}



/* ==========================================================================
   LÓGICA: MODAL DE PROYECTOS Y LIGHTBOX DE CAPTURAS
   ========================================================================== */

// Referencia al modal principal (el dialog de cada proyecto)
const dialogoModal = document.querySelector(".proyectos-modal")

// Todo el código del modal solo corre si existen el modal y la lista de tarjetas
if(dialogoModal && listaProyectos) {

  /* ---------- 1. REFERENCIAS DEL MODAL ---------- */
  // Elementos que se rellenan con los datos del proyecto
  const portadaModal = dialogoModal.querySelector(".proyectos-modal-portada")
  const botonCerrar = dialogoModal.querySelector(".proyectos-modal-cerrar")
  const tituloModal = dialogoModal.querySelector(".proyectos-modal-titulo")
  const tecnologiasModal = dialogoModal.querySelector(".proyectos-modal-lista-tecnologias")
  const parrafoModal = dialogoModal.querySelector(".proyectos-modal-parrafo")
  const caracteristicasModal = dialogoModal.querySelector(".proyectos-modal-lista")
  const galeriaModal = dialogoModal.querySelector(".proyectos-modal-galeria")

  // Los dos enlaces (li) y sus etiquetas a, para repo y demo
  const enlaceRepoModal = dialogoModal.querySelector('[data-enlace="repo"]')
  const enlaceDemoModal = dialogoModal.querySelector('[data-enlace="demo"]')
  const linkRepoModal = enlaceRepoModal.querySelector("a")
  const linkDemoModal = enlaceDemoModal.querySelector("a")

  // Bloques que se pueden ocultar si el proyecto no tiene ese dato
  const bloqueCapturas = dialogoModal.querySelector('[data-bloque="capturas"]')
  const bloqueEnlaces = dialogoModal.querySelector('[data-bloque="enlaces"]')

  /* ---------- 2. REFERENCIAS DEL LIGHTBOX ---------- */
  // Segundo dialog, para ver las capturas en grande
  const lightbox = document.querySelector(".proyectos-lightbox")
  const imagenLightbox = lightbox.querySelector("img")
  const botonCerrarLightbox = lightbox.querySelector(".proyectos-lightbox-cerrar")
  const flechaAnterior = lightbox.querySelector(".proyectos-lightbox-anterior")
  const flechaSiguiente = lightbox.querySelector(".proyectos-lightbox-siguiente")

  /* ---------- 3. VARIABLES DE ESTADO ---------- */
  // Capturas del proyecto abierto y posición de la que se está viendo
  let capturasActuales = []
  let indiceActual = 0

  // Para devolver el foco al cerrar: tarjeta que abrió el modal
  // y miniatura que abrió el lightbox
  let botonQueAbrio = null
  let capturaQueAbrio = null

  /* ---------- 4. ABRIR Y RELLENAR EL MODAL ---------- */
  // Un solo oyente en la lista: funciona con cualquier tarjeta
  listaProyectos.addEventListener("click", (evento) => {
    // Busca el botón de la tarjeta pulsada; si no hay, no hace nada
    const boton = evento.target.closest(".proyecto-boton")
    if(!boton) return

    // Busca los datos del proyecto por su id; si no existe, no hace nada
    const proyecto = datosProyectos.find((p) => p.id === boton.dataset.proyecto)
    if(!proyecto) return

    // Guarda la tarjeta y las capturas del proyecto abierto
    botonQueAbrio = boton
    capturasActuales = proyecto.capturas || []

    // Portada, título y descripción (texto simple)
    portadaModal.src = proyecto.imagen
    portadaModal.alt = proyecto.imagenAlt
    tituloModal.textContent = proyecto.nombre
    parrafoModal.textContent = proyecto.descripcion

    // Tecnologías y características: map crea los li, join los une en un texto
    tecnologiasModal.innerHTML = proyecto.tecnologias
      .map((tecnologia) => `<li>${tecnologia}</li>`)
      .join("")
    caracteristicasModal.innerHTML = proyecto.caracteristicas
      .map((caracteristica) => `<li>${caracteristica}</li>`)
      .join("")

    // Capturas: cada una es un botón con su imagen (para poder ampliarla).
    // Si no hay capturas, se oculta el bloque entero
    if(proyecto.capturas && proyecto.capturas.length > 0) {
      galeriaModal.innerHTML = proyecto.capturas
        .map((captura, indice) => `
          <button style="background:transparent; border:none;" class="proyectos-modal-captura" type="button"
          data-indice="${indice}" aria-haspopup="dialog" aria-label="Ampliar captura ${indice + 1}">
            <img src="${captura.src}" alt="${captura.alt}">
          </button>
        `)
        .join("")
      bloqueCapturas.hidden = false
    } else {
      bloqueCapturas.hidden = true
    }

    // Enlace al repositorio: se muestra solo si existe
    if(proyecto.repo) {
      linkRepoModal.href = proyecto.repo
      enlaceRepoModal.hidden = false
    } else {
      enlaceRepoModal.hidden = true
    }

    // Enlace al demo: se muestra solo si existe
    if(proyecto.demo) {
      linkDemoModal.href = proyecto.demo
      enlaceDemoModal.hidden = false
    } else {
      enlaceDemoModal.hidden = true
    }

    // Si no hay ni repo ni demo, se oculta el bloque "Enlaces" completo
    bloqueEnlaces.hidden = !proyecto.repo && !proyecto.demo

    // Abre el modal y bloquea el scroll del fondo
    dialogoModal.showModal()
    document.body.classList.add('modal-abierto')
  })

  /* ---------- 5. CERRAR EL MODAL ---------- */
  // Con la X
  botonCerrar.addEventListener('click', () => {
    dialogoModal.close()
  })

  // Con clic fuera de la caja (el dialog ocupa toda la pantalla)
  dialogoModal.addEventListener('click', (evento) => {
    if(evento.target === dialogoModal) {
      dialogoModal.close()
    }
  })

  // Se dispara siempre que el modal se cierra (X, Escape o clic fuera):
  // quita el bloqueo del scroll y devuelve el foco a la tarjeta
  dialogoModal.addEventListener('close', () => {
    document.body.classList.remove('modal-abierto')
    if(botonQueAbrio) botonQueAbrio.focus()
  })

  /* ---------- 6. LIGHTBOX: MOSTRAR CAPTURAS ---------- */
  // Muestra la captura de la posición indicada. Es circular:
  // desde la última pasa a la primera y al revés
  const mostrarCaptura = (indice) => {
    const total = capturasActuales.length
    if(total === 0) return

    indiceActual = (indice + total) % total

    const captura = capturasActuales[indiceActual]
    imagenLightbox.src = captura.src
    imagenLightbox.alt = captura.alt

    // El foco al cerrar vuelve a la miniatura de la captura actual
    capturaQueAbrio = galeriaModal.querySelectorAll(".proyectos-modal-captura")[indiceActual]
  }

  // Al pulsar una miniatura: muestra esa captura y abre el lightbox
  galeriaModal.addEventListener('click', (evento) => {
    const botonCaptura = evento.target.closest(".proyectos-modal-captura")
    if(!botonCaptura) return

    mostrarCaptura(Number(botonCaptura.dataset.indice))

    // Con una sola captura no tienen sentido las flechas
    const variasCapturas = capturasActuales.length > 1
    flechaAnterior.hidden = !variasCapturas
    flechaSiguiente.hidden = !variasCapturas

    lightbox.showModal()
  })

  /* ---------- 7. LIGHTBOX: NAVEGAR ---------- */
  // Flechas en pantalla
  flechaAnterior.addEventListener('click', () => {
    mostrarCaptura(indiceActual - 1)
  })

  flechaSiguiente.addEventListener('click', () => {
    mostrarCaptura(indiceActual + 1)
  })

  // Flechas del teclado (Escape ya lo cierra el propio dialog)
  lightbox.addEventListener('keydown', (evento) => {
    if(capturasActuales.length < 2) return

    if(evento.key === 'ArrowLeft') mostrarCaptura(indiceActual - 1)
    if(evento.key === 'ArrowRight') mostrarCaptura(indiceActual + 1)
  })

  /* ---------- 8. LIGHTBOX: CERRAR ---------- */
  // Con la X
  botonCerrarLightbox.addEventListener('click', () => {
    lightbox.close()
  })

  // Con clic fuera de la imagen
  lightbox.addEventListener('click', (evento) => {
    if(evento.target === lightbox) {
      lightbox.close()
    }
  })

  // Al cerrar, el foco vuelve a la miniatura que se estaba viendo
  lightbox.addEventListener('close', () => {
    if(capturaQueAbrio) capturaQueAbrio.focus()
  })

}



//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//
//~~~CONTACTO
//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//

const contactoFormulario = document.getElementById('contacto-formulario')
const contactoName = contactoFormulario.querySelector('#contacto-name')
const contactoNameError = contactoFormulario.querySelector('#contacto-name-error')
const contactoEmail = contactoFormulario.querySelector('#contacto-email')
const contactoEmailError = contactoFormulario.querySelector('#contacto-email-error')
const contactoMensaje = contactoFormulario.querySelector('#contacto-mensaje')
const contactoMensajeError = contactoFormulario.querySelector('#contacto-mensaje-error')
const contactoConsentimiento = contactoFormulario.querySelector('#contacto-consentimiento')
const contactoConsentimientoError = contactoFormulario.querySelector('#contacto-consentimiento-error')
const contactoBoton = contactoFormulario.querySelector('#contacto-boton')
const contactoEstado = contactoFormulario.querySelector('#contacto-estado')
const contactoErrores = contactoFormulario.querySelectorAll('.contacto-error')
const contactoCampos = [contactoName, contactoEmail, contactoMensaje, contactoConsentimiento]


contactoFormulario.addEventListener('submit', async (evento) => {

  // Evita que la página se recargue al enviar el formulario.
  evento.preventDefault()

  // Recorre todos los elementos de contactoErrores y limpia su contenido de texto.
  contactoErrores.forEach(error => {
    error.textContent = ''
  })

  // Recorre todos los elementos de contactoCampos y quita el aria-invalid que aparece cuando se 
  // genera un error anterior, esto para que al darle al boton de enviar otra vez no lleve el viejo error.
  contactoCampos.forEach(campo => {
    campo.removeAttribute('aria-invalid')
  })

  //Limpia el campo de estado de error del formulario y quita la clase que lo hace visible
  contactoEstado.textContent = ''
  contactoEstado.classList.remove('contacto-estado--error')

  // En este arreglo se guardarán los campos que presenten errores
  let camposConError = []

  // Esta función muestra que campo tiene error, muestra el texto error, agrega aria-invalid
  // y pone ese campo en el arreglo de arriba
  const mostrarError = (campo, elementoError, texto) => {
    elementoError.textContent = texto
    campo.setAttribute('aria-invalid', 'true')
    camposConError.push(campo)
  }

  // Validación de que el campo name no esté vacio
  if(contactoName.value.trim() === ''){
    mostrarError(contactoName, contactoNameError, 'Escribe tu nombre o el de tu empresa')
  }
    
  // Validación de que el campo email no esté vacio o invalido
  if(contactoEmail.checkValidity() === false){
    mostrarError(contactoEmail, contactoEmailError, 'Escribe un correo válido')
  }
  
  // Validación de que el campo mensaje no esté vacio
  if(contactoMensaje.value.trim() === ''){
    mostrarError(contactoMensaje, contactoMensajeError, 'Escribe un mensaje')
  }
  
  // Validación de que el campo consentiemiento no esté sin marcar
  if(contactoConsentimiento.checked === false){
    mostrarError(contactoConsentimiento, contactoConsentimientoError, 'Debes aceptar para poder enviar el mensaje')
  }

  // Validación de que si hay campos con errores, entonces no se envie el formulario 
  // El return hace eso, ademas se enfocará en el primer campo con el error visible del arreglo
  // Por este motivo si hay un campo de los anteriores con error entonces el formulario no se envia 
  // y le muestra al usuario cual es el campo con el error.
  if(camposConError.length > 0){
    camposConError[0].focus()
    return
  } 

  // Con estas dos lineas primero se desactiva el botón para que no hayan multiples envios
  // La segunda se encarga de mostrar el mensaje al momento de oprimir el botón y se envian los datos
  contactoBoton.disabled = true
  contactoEstado.textContent = 'Enviando...'

  //Guardamos los datos del formulario enviado dentro de una constante
  const datos = new FormData(contactoFormulario)
  /* Asi se prueba que los datos del formulario se guardaron en 'datos'
  console.log([...datos]) */

  //Se intenta el siguiente proceso
  try {
    const respuesta = await fetch(contactoFormulario.action, {
    method: 'POST',
    body: datos
  })

  const resultado = await respuesta.json()
  
  if(respuesta.ok && resultado.success){
    contactoEstado.textContent = 'Mensaje enviado. Gracias por escribirme'

    //El formulario se resetea, los inputs vuelven a su estado inicial
    contactoFormulario.reset()
  } else {
    contactoEstado.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos'
    contactoEstado.classList.add('contacto-estado--error')
  }
  }

  // Si hay error sucede esto
  catch(error) {
    contactoEstado.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos'
    contactoEstado.classList.add('contacto-estado--error')
  }

  // Paso final, ocurre haya error o no
  finally {
    //El boton de enviar vuelve a activarse
    contactoBoton.disabled = false
  }
  

})



//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//
//~~~CONTACTO
//-----------------------------------------------------------------------------------------------------------//
//-----------------------------------------------------------------------------------------------------------//

const footerFecha = document.querySelector('.footer-texto')
const footerano = new Date().getFullYear()
footerFecha.textContent = `©${footerano} David Fernando Pérez Ortiz · Desarrollador de Software ·`
 