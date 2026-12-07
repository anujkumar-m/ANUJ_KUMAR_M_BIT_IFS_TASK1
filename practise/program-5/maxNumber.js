
let num1 = Number(window.prompt("Enter the first number: "));
let num2 = Number(window.prompt("Enter the second number: "));
let num3 = Number(window.prompt("Enter the third number: "));

if(num1 >= num2 && num1 >= num3){
    document.getElementById("output").innerHTML = num1 + " is the largest number";
}
else if(num2 >= num1 && num2 >= num3){
    document.getElementById("output").innerHTML = num2 + " is the largest number";
}
else{
    document.getElementById("output").innerHTML = num3 + " is the largest number";
}