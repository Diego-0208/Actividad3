const precioInicial = document.querySelector("#precio");
const cantidadInicial = document.querySelector("#cantidad"); 
const totalInicial = document.querySelector("#total");  

let precioInicio = Number(precioInicial.innerHTML);
let cantidad = Number(cantidadInicial.innerHTML); 

function actualizarcontador(){
    const total = precioInicio*cantidad; 
    totalInicial.innerHTML = total;
} 

function incrementar(){
    cantidad ++;
    cantidadInicial.innerHTML = cantidad; 
    actualizarcontador(); 
}

function disminuir(){
    if (cantidad>1){
        cantidad--; 
        cantidadInicial.innerHTML = cantidad;
        actualizarcontador(); 
    }
}
actualizarcontador(); 