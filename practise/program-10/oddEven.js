
let num = Number(window.prompt("Enter the number: "));
if(num % 2 === 0){
    document.getElementById("output").innerHTML = num + " is even number";
}
else{
    document.getElementById("output").innerHTML = num + " is odd number";
}