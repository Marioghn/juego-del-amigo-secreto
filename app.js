// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos=[];

console.log(listaAmigos)

function agregarAmigo(){
    let amigoAgregado = document.getElementById("amigo").value;
    if (amigoAgregado == ""){
        alert("Por favor, inserte un nombre");
    } else {
        listaAmigos.push(amigoAgregado);
        limpiarCaja();
        actualizarListaAmigos();
        return agregarAmigo;
    

    }
    


}
function limpiarCaja(){
    document.getElementById("amigo").value = "";
}

function actualizarListaAmigos(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let i = 0; i < listaAmigos.length; i++) {
        let amigoAgregado = document.createElement("li");
        let texto = document.createTextNode(listaAmigos[i]);
        amigoAgregado.appendChild(texto);
        lista.appendChild(amigoAgregado);
        sortearAmigo
    }
        
    
}

function sortearAmigo() {
    if (listaAmigos.length == 0) {
        alert("Por favor, ingrese un nombre válido.");
    } else {

        if (listaAmigos.length == 1){
        alert("Debes agregar al menos dos amigos para realizar el sorteo.");
    }  else  {
        let sorteo = Math.floor(Math.random() * listaAmigos.length);
        console.log(sorteo);
     //mostrar el resultado del sorteo
     let resultado = document.getElementById("resultado");
     resultado.innerHTML = "El amigo secreto sorteado es: " + listaAmigos[(sorteo + 1) % listaAmigos.length];
        actualizarListaAmigos();
     }
    }  

}
