

let arr = [];
let n = Number(window.prompt("Enter the no. of elements: "));
let freq = {};

for(let i = 0; i < n; i++){
    arr[i] = Number(window.prompt("Enter an element: "));
    freq[arr[i]] = (freq[arr[i]] || 0) + 1;
}
for(let num of arr){
    if(freq[num] >= 1){
        document.getElementById("output").innerHTML += num + " ";
    }
    freq[num] = 0;
}
