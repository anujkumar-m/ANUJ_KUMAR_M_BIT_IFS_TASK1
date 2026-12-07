    
let n = Number(window.prompt("Enter the number: "));

let isPrime = true;
if(n <= 1){
    isPrime = false;
}
else{
    for(let i = 2; i * i <= n; i++){
        if(n % i === 0){
            isPrime = false;
            break;
        }
    }
}
if(isPrime){
    document.getElementById("output").innerHTML = n + " is a prime number";
}
else{
    document.getElementById("output").innerHTML = n + " is not a prime number";
}