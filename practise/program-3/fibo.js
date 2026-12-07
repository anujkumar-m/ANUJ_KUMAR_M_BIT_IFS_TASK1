
let n = Number(window.prompt("Enter the number: "));

let num1 = 0, num2 = 1, nextTerm = num1 + num2;
for (let i = 1; i <= n; i++) {
    document.getElementById("output").innerHTML += num1 + " ";
    num1 = num2;
    num2 = nextTerm;
    nextTerm = num1 + num2;
}
