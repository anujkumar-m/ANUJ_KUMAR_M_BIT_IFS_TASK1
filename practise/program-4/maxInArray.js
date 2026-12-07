

let arr = [];
let n = Number(window.prompt("Enter the number of elements: "));

let max = Number.MIN_VALUE;
let min = Number.MAX_VALUE;

for(let i = 0; i < n; i++){
    arr[i] = Number(window.prompt("Enter the element: "));
    max = max < arr[i] ? arr[i] : max;
    min = min > arr[i] ? arr[i] : min;
}
document.getElementById("output").innerHTML = "Maximum number is: " + max;
document.getElementById("output").innerHTML += "<br>Minimum number is: " + min;