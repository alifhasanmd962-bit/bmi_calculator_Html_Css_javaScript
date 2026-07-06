let body = document.getElementById("body");
let li = document.querySelectorAll("li");

li.forEach(function(value){
    value.addEventListener("click", function(){
        let classlist = this.classList.value

        if(classlist ==="red"){
            body.style.backgroundColor = "orange"
        }else if (classlist==="yellow"){
              body.style.backgroundColor = "black"
        }else if (classlist==="yellow"){
              body.style.backgroundColor = "pink"
        }else if (classlist==="black"){
              body.style.backgroundColor = "brown"
        }else{
              body.style.backgroundColor = "green"
        }
         console.log("ঠিক আছে", classlist);
    })
})