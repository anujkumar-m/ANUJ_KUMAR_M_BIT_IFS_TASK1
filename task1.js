const prompt = require('prompt-sync')();

let n = Number(prompt("Enter the number: "));
let arr = [];
for(let i = 0; i < n; i++){

    let name = prompt(`Enter the student name ${i + 1}: `);
    let marks = prompt("Enter the marks(space seperated): ").split(" ").map(Number);
    let totalMarks = marks.reduce((a, b) => a + b, 0) + " / " + (marks.length * 100);
    let percentage = getPercentage(marks);
    let grade = getGrade(percentage);
    let status = check(marks) ? "pass" : "fail";
    
    let student = {
        name: name,
        marks: totalMarks,
        percentage: percentage,
        grade: grade,
        status: status

    };

    arr.push(student);
}
console.log(arr);

function getPercentage(marks){
    let n = marks.length;
    let sum = 0;
    for(let i = 0; i < n; i++){
        sum += marks[i];
    }
    return (sum / n);
}

function getGrade(percentage){
    if(percentage >= 90) return "O";
    else if(percentage >= 80) return "A";
    else if(percentage >= 70) return "B";
    else if(percentage >= 60) return "C";
    else if(percentage >= 50) return "D";
    else return "F";
}

function check(marks){
    for(let n of marks){
        if(n < 50) return false;
    }
    return true;
}