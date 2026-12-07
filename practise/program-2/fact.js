let num = Number(window.prompt("Enter the number: "));
let ans = 1;

for(let i = 1; i <= num; i++){
    ans *= i;
}

document.getElementById("output").innerHTML =
    "Factorial of " + num + " is: " + ans;