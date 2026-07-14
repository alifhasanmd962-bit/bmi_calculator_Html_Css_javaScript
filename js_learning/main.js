let height = document.getElementById("Height");
let weight = document.getElementById("Weight");
let button = document.getElementById("button")

let result = document.querySelector(".result")
let score = document.getElementById("score")

button.addEventListener("click", function(){
     let  newHeight = parseFloat(height.value )
     let  newWeight = parseFloat(weight.value )
           newHeight =  newHeight / 100
   let  squareResult = newHeight * newHeight
   let   bmi =  newWeight / squareResult;
    score.textContent = bmi.toFixed(2);
    result.style.display = "block"

    if(score.textContent > 18.6){
        score.style.backgroundColor = "green"
    }else if( 24.9 > score.textContent){
        score.style.backgroundColor = "red"
    }else{
        score.style.backgroundColor = "yellow"
    }
});

let form = document.getElementById("form");

form.addEventListener("submit", function(e){
    e.preventDefault();
})