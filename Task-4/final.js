
//Final challenge
let students = [
    {
        name: "Arun",
        department: "ECE",
        mark: 85
    },
    {
        name: "Kamal",
        department: "CSE",
        mark: 72
    },
    {
        name: "Livin",
        department: "ECE",
        mark: 92
    }
];

console.log("---------all student----------");

for (let student of students) {
    console.log("Name:", student.name);
    console.log("Department:", student.department);
    console.log("Mark:", student.mark);
     
}

console.log("---------ece student----------");

function selectivestudent(){
   for (let student of students) {
    if (student.department === "ECE") {
        console.log("Name:", student.name);
        console.log("Department:", student.department);
        console.log("Mark:", student.mark);
    }
 }

}
selectivestudent()

console.log("---------above 80----------");

function selectivemark(){
   for (let student of students) {
    if (student.mark>80) {
        console.log("Name:", student.name);
        console.log("Department:", student.department);
        console.log("Mark:", student.mark);
    }
 }

}
selectivemark()


function totalmark(){
    let total = 0;
for (let { mark } of students) {
    total += mark;
}
let average = total / students.length;

console.log("Total Marks:", total);
console.log("Average Marks:", average);
}

totalmark()


let highest = students[0].mark;
let lowest = students[0].mark;

for (let { mark } of students) {
    if (mark > highest) {
        highest = mark;
    }
    if (mark < lowest) {
        lowest = mark;
    }
}

console.log("Highest Mark:", highest);
console.log("Lowest Mark:", lowest);