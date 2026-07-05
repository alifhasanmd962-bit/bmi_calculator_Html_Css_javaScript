
let body = document.getElementById("body");
let button = document.querySelectorAll("li");

button.forEach((value)=>{
    value.addEventListener("click", function(){
        let className  = this.classList.value
        if(className=== "red"){
            body.style.backgroundColor ="orange"
        }else if(className=== "black"){
            body.style.backgroundColor ="green"
        }else if (className=== "yellow"){
            body.style.backgroundColor ="white"
        }else if(className=== "black"){
            body.style.backgroundColor ="green"
        } else{
            body.style.backgroundColor ="black"
        }
    });
})
