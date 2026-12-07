

let str = window.prompt("Enter a string: ");
//console.log("The reverse of the string is: " + str.split('').reverse().join(''));

let revStr = str.split('');

let i = 0;
let  j = str.length - 1;

while(i < j){
    let temp = revStr[i];
    revStr[i] = revStr[j];
    revStr[j] = temp;
    i++;
    j--;
}
document.getElementById("output").innerHTML = "The reverse of string is: " + revStr.join('');