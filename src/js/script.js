//Função trocar
function trocar(cor) {
    document.body.style.background=cor;
}

//Função slideshow
let imagens=[
    "src/assets/image1.jpg",
    "src/assets/image2.jpg",
    "src/assets/image3.jpg"
];
//Declarando as variaveis

let i=0;
let tempo =5000; //milisegundos

//função 

function slideShow(){
    document.getElementById("image").src=imagens[i];
    i++;
    if(i == imagens.length){
        i=0
    }
    setTimeout(slideShow,tempo)
}
slideShow();