//boton hamburguesa
const btnAmburguesa = document.getElementById("btnAmburguesa")
const menuNavegacion = document.querySelector(".navegacion")
const navegacionLinks = document.querySelectorAll(".navegacionLink")

btnAmburguesa.addEventListener ("click", () => {
 menuNavegacion.classList.toggle("abierto")
})

navegacionLinks.forEach((link) => {
 link.addEventListener("click", () => {
    menuNavegacion.classList.remove("abierto")
 }
 )
})

document.addEventListener ("click", (e) => {
    if (!btnAmburguesa.contains(e.target) &&
    !menuNavegacion.contains(e.target)
){menuNavegacion.classList.remove("abierto")}
})

//boton oscuro
const btnModoOscuro = document.getElementById("btnModoOscuro")
//const modoOscuro = document.querySelector(".icono-luna")
//const mocoClaro = document.querySelector("icono-sol")
const body = document.body

function aplicarModoOscuro (activar) {
    if (activar) {
        body.classList.add("modo-oscuro")
        localStorage.setItem("modo-oscuro", "true")
    }else {body.classList.remove("modo-oscuro")
    localStorage.setItem("modo-oscuro", "false")}
    
}

btnModoOscuro.addEventListener("click", () => {
    const isDarkMode = body.classList.contains("modo-oscuro")
    aplicarModoOscuro(!isDarkMode)
})

function cargarPreferenciaTema() {
    const temaGurdado = localStorage.getItem("modo-oscuro")
    if (temaGurdado === "true") {
        aplicarModoOscuro(true)
    }
}
cargarPreferenciaTema();