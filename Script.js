
console.log("Cydjian Aleca P. Ortinero");

console.log("");//Module 1

let age = 18;
const name = "Cydjian Ortinero";

const subject = "Mommyyyyy kooooo"

let isStudent = true;

console.log("");//Module 2

console.log("Name: ", name);
console.log("Age: ", age);
console.log("Student? ", isStudent);
console.log("Favorite Subject: ", subject);

console.log("");//Module 3

let x = 10, y = 5;
console.log("Addition: ", x + y);
console.log("Comparison: ", x > y);
console.log("Logical: ", (x > 5) && (y < 10));
console.log("Is age between 18 and 30? ", (age >= 18) && (age <= 30));


console.log("");//Module 4

let grade = 99;

if (grade >= 75) {
    console.log("You passed!");
} else {
    console.log("You failed!");
}

let day = "Thursday";

switch(day)
{
    case "Monday":
        console.log("Monday!");
        break;

    case "Tuesday":
        console.log("Tuesday!");
        break;

    case "Wednesday":
        console.log("Wednesday!");
        break;

    case "Thursday":
        console.log("Thursday!");
        break;

    case "Friday":
        console.log("Friday!");
        break;

    case "Saturday":
        console.log("Saturday!");
        break;

    case "Sunday":
        console.log("Sunday!");
        break;

    default:
        console.log("Invalid Day!");
        break;
}

console.log("");//Module 5

for (let i = 1; i <= 5; i++) {
    console.log("Count: ", i);
}

let i = 0;

while (i < 3) {
    console.log("Name: ", name);
    i++;
}


console.log("");//Module 6

function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Ana"));
console.log(greet("Pedro"));

function getSum(a, b){
    return a + b;
}

console.log(getSum(5, 15));
console.log(getSum(7, 7));


console.log("");//Module 7

let fruits = ["apple", "banana", "cherry"];
console.log("First fruit:" , fruits[0]);

fruits.push("orange");
console.log("All fruits: ", fruits);

let movies = ["Spiderman", "Batman", "Aquaman"];

for (let i = 0; i < 3; i++) {
    console.log("Favorite Movies: ", movies[i]);
}


console.log("");//Module 8

let student = {
name: "Ana", 
age: 20,
course: "BSIT",
university: "ParSU"

};

console.log(student.name, " is taking ", student.course, " on ", student.university);

console.log("");//Module 2


