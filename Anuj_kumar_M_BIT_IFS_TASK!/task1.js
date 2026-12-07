
let studentCount = Number(window.prompt("Enter Student Count: "));

let arr = [];

class Student {

    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
        this.totalMarks = marks.reduce((a, b) => a + b, 0) + " / " + (marks.length * 100);
        this.percentage = this.getPercentage();
        this.grade = this.getGrade();
        this.status = this.check() ? "pass" : "fail";
    }

    getPercentage() {
        let n = this.marks.length;
        let sum = 0;

        for(let i = 0; i < n; i++) {
            sum += this.marks[i];
        }

        return sum / n;
    }

    getGrade() {
        if(this.percentage >= 90) return "O";
        else if(this.percentage >= 80) return "A";
        else if(this.percentage >= 70) return "B";
        else if(this.percentage >= 60) return "C";
        else if(this.percentage >= 50) return "D";
        else return "F";
    }

    check() {
        for(let n of this.marks) {
            if(n < 50) return false;
        }
        return true;
    }
}

for(let i = 0; i < studentCount; i++) {

    let name = window.prompt(`Enter student name ${i + 1}: `);

    let marks = window.prompt("Enter marks (space separated): ")
                    .split(" ")
                    .map(Number);

    let student = new Student(name, marks);

    arr.push(student);
}

document.getElementById("output").innerHTML =
    "<pre>" + JSON.stringify(arr, null, 4) + "</pre>";
