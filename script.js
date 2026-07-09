/* =====================================
        ELEMENTOS
===================================== */


const openButton = document.getElementById("openLetter");

const hero = document.getElementById("hero");

const letterSection = document.getElementById("letter");

const finalSection = document.getElementById("final");

const typedText = document.getElementById("typedText");

const petalsContainer = document.getElementById("petals");

const music = document.getElementById("music");





/* =====================================
        MENSAJE
===================================== */


const message = `Corazón...

Quería hacer algo especial para ti.

Sé que estos días no serán los más cómodos
y que tu cuerpo está pasando por un momento difícil.

Todavia sumado a eso lidiar con mi torpeza y mi lado emocional
de vdd perdoname por hablarte de una manera que no merecías y 
haber sumado un poquito mas de peso a tu dia  :(  
Estoy aprendiendo y quiero seguir mejorando por ti.

Sé que una carta no puede quitarte las molestias
ni hacer que todo desaparezca de repente...

pero sí espero que pueda darte un pequeño momento bonito,
sacarte una sonrisa y recordarte que estoy aquí para ti.

Quiero que nunca olvides lo increíble que eres.

Me encanta tu forma de ser,
tu sonrisa,
la manera en la que haces que mis días sean mejores
y lo feliz que me hace poder compartir momentos contigo.

Ojalá pudiera estar ahí ahora mismo,
abrazarte, consentirte y hacerte sentir un poquito mejor.

Mientras lees esto quiero que recuerdes algo:

Hay alguien que piensa en ti,
que se preocupa por ti
y que está muy feliz de tenerte en su vida.

Descansa mucho, cuídate
y nunca olvides lo especial que eres para mí. tqm <3`;






/* =====================================
        ABRIR CARTA
===================================== */


openButton.addEventListener("click",()=>{


    hero.style.display="none";


    letterSection.style.display="flex";


    letterSection.scrollIntoView({

        behavior:"smooth"

    });



    if(music){

        music.play().catch(()=>{});

    }



    createPetals();


    setTimeout(()=>{

        typeWriter();

    },800);



});







/* =====================================
        EFECTO ESCRITURA
===================================== */


let index = 0;


function typeWriter(){


    if(index < message.length){


        typedText.textContent += message.charAt(index);


        index++;


        setTimeout(typeWriter,35);



    }else{


        setTimeout(()=>{


            finalSection.style.display="flex";


        },2500);


    }


}







/* =====================================
        PETALOS
===================================== */


function createPetals(){


    setInterval(()=>{


        const petal = document.createElement("span");


        petal.classList.add("petal");



        petal.style.left = Math.random()*100+"vw";


        petal.style.animationDuration =

        (6 + Math.random()*6)+"s";



        petal.style.opacity =

        .3 + Math.random()*.4;



        petalsContainer.appendChild(petal);



        setTimeout(()=>{


            petal.remove();


        },12000);



    },500);



}