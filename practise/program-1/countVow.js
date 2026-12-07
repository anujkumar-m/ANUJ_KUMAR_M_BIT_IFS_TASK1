

let str = window.prompt("Enter the string: ");
let count = 0;

let vowels = "aeiouAEIOU";
for(let i = 0; i < str.length; i++){
    if(vowels.includes(str[i])) count++;
}
document.getElementById("output").innerHTML = "VOWELS COUNT: " + count;