    
let arr = window.prompt("Enter the elements separated by spaces: ").split(" ").map(Number);
let sum = 0; 
for(let n of arr){
    sum += n;
}
document.getElementById("output").innerHTML = "SUM: " + sum;