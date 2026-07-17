

const frases = [
    '"Mi mente está abierta a nuevas ideas y posibilidades."',
    '"Estoy en constante evolución y mejora."',
    '"Tengo derecho a obtener felicidad, abundancia y éxito."',
    '"Cada pequeño hábito me acerca a mi mejor versión."',
    '"Hoy elijo cuidar de mi cuerpo y mi mente."'
];

document.addEventListener("DOMContentLoaded", function(){

    const frase = document.getElementById("frase");

    let indice = 0;

    setInterval(function(){

        frase.style.opacity = "0";

        setTimeout(function(){

            indice++;

            if(indice >= frases.length){
                indice = 0;
            }

            frase.textContent = frases[indice];

            frase.style.opacity = "1";

        },500);

    },10000);

});

document.addEventListener("DOMContentLoaded",()=>{
const frasesCarrusel = [

    "Beber agua al despertar ayuda a activar tu organismo.",
    "Los pequeños hábitos construyen grandes cambios.",
    "Caminar 20 minutos al día contribuye a mejorar tu salud.",
    "Dormir entre 7 y 8 horas favorece tu concentración y descanso.",
    "Leer 10 páginas al día estimula tu mente y amplía tus conocimientos.",
    "Respira profundamente durante cinco minutos para reducir el estrés.",
    "Consumir una fruta al día aporta nutrientes esenciales para tu organismo.",
    "No busques la perfección, busca el progreso.",
    "Cada paso cuenta hacia una vida más saludable.",
    "Hoy es un excelente día para empezar.",
    "La constancia vence a la motivación.",
    "Tu bienestar comienza con las pequeñas decisiones que tomas cada día."

];


let actualCarrusel = 0;


// Seleccionamos las tarjetas

const izquierda = document.querySelector(".izquierda");
const centro = document.querySelector(".stack-card.centro");
const derecha = document.querySelector(".derecha");


// Seleccionamos los textos

const textoIzquierda = document.getElementById("fraseIzquierda");
const textoCentro = document.getElementById("fraseCentro");
const textoDerecha = document.getElementById("fraseDerecha");


// Función para actualizar las tarjetas

function actualizarCarrusel(){

    let indiceIzquierda = (actualCarrusel - 1 + frasesCarrusel.length) % frasesCarrusel.length;
    let indiceDerecha = (actualCarrusel + 1) % frasesCarrusel.length;


    textoIzquierda.textContent = frasesCarrusel[indiceIzquierda];

    textoCentro.textContent = frasesCarrusel[actualCarrusel];

    textoDerecha.textContent = frasesCarrusel[indiceDerecha];


}


// Movimiento hacia adelante

function siguiente(){

    actualCarrusel++;

    if(actualCarrusel >= frasesCarrusel.length){
        actualCarrusel = 0;
    }

    actualizarCarrusel();

}


// Movimiento hacia atrás

function anterior(){

    actualCarrusel--;

    if(actualCarrusel < 0){
        actualCarrusel = frasesCarrusel.length - 1;
    }

    actualizarCarrusel();

}


// Botones

document.querySelector(".next")
.addEventListener("click", siguiente);


document.querySelector(".prev")
.addEventListener("click", anterior);


// Cambio automático cada 10 segundos

setInterval(()=>{

    siguiente();

},8000);


// Cargar la primera vista

const imagenesArriba=[

    "imagenes/Img-03.jpg",
    "imagenes/Img-05.jpg",
    "imagenes/Img-08.jpg"

];


const imagenesAbajo=[

    "imagenes/Img-04.jpg",
    "imagenes/Img-06.jpg",
    "imagenes/Img-07.jpg"

];


let posicion=0;


const superior=document.getElementById("imagenSuperior");
const inferior=document.getElementById("imagenInferior");


function cambiarImagenes(){

    if(!superior || !inferior){
        console.log("No se encontraron las imágenes del carrusel");
        return;
    }

    superior.classList.add("salir-izquierda");
    inferior.classList.add("salir-derecha");


    setTimeout(()=>{

        posicion++;

        if(posicion >= imagenesArriba.length){
            posicion=0;
        }

        superior.src = imagenesArriba[posicion];
        inferior.src = imagenesAbajo[posicion];

        superior.classList.remove("salir-izquierda");
        inferior.classList.remove("salir-derecha");

    },600);

}

cambiarImagenes();

setInterval(cambiarImagenes,4000);

});