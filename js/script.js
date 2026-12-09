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