// TODO: Create a global variable called globalCount

let globalCount = 0;

console.log(globalCount);

// TODO: Create a function that demonstrates local scope

function showLocalScope() {

    let localCount = 10;

    console.log(localCount);

}

showLocalScope();

// TODO: Create a function that tries to modify both variables 

function modifyBothVariables() {

    globalCount = globalCount + 5;

    let localCount = 10;
    localCount = localCount + 5;

    console.log("Global count:", globalCount);
    console.log("Local count:", localCount);

}

modifyBothVariables();

console.log("Updated global count:", globalCount);

// TODO: Create a Student constructor function

function Student(name, age, course) {

    this.name = name;
    this.age = age;
    this.course = course;

}

// TODO: Create several student instances

let student1 = new Student("Sarah", 21, "Web Development");

let student2 = new Student("Ahmed", 22, "Graphic Design");

let student3 = new Student("Maryam", 20, "Marketing");

console.log(student1);
console.log(student2);
console.log(student3);

// TODO: Create an object literal with nested properties

let studentDetails = {

    firstName: "Salmah",
    lastName: "Samodien",

    address: {
        city: "Cape Town",
        country: "South Africa"
    },

    course: {
        name: "Web Development",
        level: "Beginner"
    }

};

console.log(studentDetails);
