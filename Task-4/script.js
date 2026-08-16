//Task-1

let salary=30000;
let bonus=5000;
let tax=2000;

let Tax_Salary=salary-tax;
let FinalSalary=Tax_Salary+bonus;

console.log(FinalSalary);


//Task-2

let a = 10;
let b = a++; //post increment so b get the valu of a before increment b=10 then a=11
let c = ++a; //pre-increment so increment first 11+1=12---> a=12 then c=12
console.log(a);
console.log(b);
console.log(c);

//Task-3
//false
//true
//false
console.log(10 > 5 && 20 < 10 || 5 === "5");
console.log(10 < 5 || 20 >= 20 && 5 == "5");
console.log(!(10 > 5));

//Task-4
let balance=10000;
let withdrawal=2500;

if(withdrawal<0){
    console.log("Withdrawal must be greater than 0");
    
}
else if(withdrawal>balance) {
    console.log(`Withdrawal cannot exceed balance`);
}
else if(withdrawal%100!==0){
    console.log(`Withdrawal must be a multiple of 100`);
}
else {
    balance = balance - withdrawal;
    console.log(`Withdrawal successful. Remaining balance: ${balance}`);
}


//Task-5
let mark=58;
if(mark>=90&&mark<=100){
    console.log(`A`);
}
else if(mark>=80&&mark<=89){
    console.log(`B`);
}
else if(mark>=70&&mark<=79){
    console.log(`c`);
}
else if(mark>=60&&mark<=69){
    console.log(`D`);
}
else{
    console.log(`Fail`);
    
}

//Task-6
/*let username = "admin";
let password = "1234";
let otp = 5555;

let C_name=prompt("enter the username");

if(username===C_name){

    let pass=prompt("enter password");

    if(password===pass){

        let userOtp=prompt("enter otp")

        if(otp===userOtp){
            console.log("login sucessfully");
             }
             else{console.log("OTP is incorrect");
             }
    }
          else{console.log("login faild password is incorrect");
          }
}

else{
    console.log("login faild user name is incorrect");
    
}
*/

//Task-7
for(i=1;i<=10;i++){
    console.log(i);
}


//Task-8
let num=7;
for(let i=1;i<=10;i++){
    console.log(`${num}x${i}=${num*i}`);  
}

//Task-9
let x=10;
while (x>=0) {
    console.log(x);
    x--;
}


//Task-10
/*
let correctOTP = 1234;
let attempts = 0;
let verified = false;

while (attempts < 3) {
  let userOTP = Number(prompt("Enter OTP:"));
  attempts++;

  if (userOTP === correctOTP) {
    verified = true;
    break;
  } else {
    console.log(`Incorrect OTP. Attempts left: ${3 - attempts}`);
  }
}

if (verified) {
  console.log("OTP verified");
} else {
  console.log("Account blocked");
}
  */


//Task-11
let fruits = ["apple", "banana", "orange", "grapes", "mango"];
for(y=0;y<=fruits.length-1;y++){
    console.log(fruits[y]);
}
    console.log(`First fruit:${fruits[0]}`);
    console.log(`last fruit:${fruits[fruits.length-1]}`);


//Task-12
let employee = {
    name: "deepan",
    empId: "STK-101",
    role: "Developer",
    salary: 45000
};

for(let key in employee){
    console.log(`${key}:${employee[key]}`);
}

//Task-13
function calculator(a,b,operator){
     switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return a / b;
        case "%":
            return a % b;
        default:
            return "Invalid operator";
    }
}
console.log( calculator(20,5,"+"));
console.log( calculator(20,5,"-"));
console.log( calculator(20,5,"*"));
console.log( calculator(20,5,"/"));


//Task-14
function salaryDetails(salary, bonus) {
    let TotalSalary=salary+bonus
    return TotalSalary;
}
console.log(salaryDetails(40000,5000));
 

//Task-15
function employeeDetail(name, role = "Trainee") {
    console.log(`employee:${name},${role}`);
}
employeeDetail("deepan")
employeeDetail("raja","developer")


//Task-16
function Calculator(a,b,callback){
      return callback(a,b);
}

function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function mul(a,b){
    return a*b;
}

console.log(Calculator(20,5,add));
console.log(Calculator(20,5,sub));
console.log(Calculator(20,5,mul));

//Task-17
function* rewardGenerator() {
    yield "₹100 Cashback";
    yield "10% Discount";
    yield "₹500 Cashback";
    yield "20% Discount";
    yield "Better Luck Next Time";
}

let reward = rewardGenerator();

console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);
console.log(reward.next().value);


//Task-18
let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node", "Express", "MongoDB"];
let fullstack=[...frontend,...backend]
console.log(fullstack);


//Task-19
let student = ["Arun", "ECE", 8.5, "Developer"];

let [name, department, cgpa, role] = student;

console.log(name);        
console.log(department);  
console.log(cgpa);        
console.log(role);        


//Task-20
/*
let company = {
    name: "Stackly",
    employee: {
        name: "Arun",
        role: "Developer",
        salary: 50000
    }
};
*/




//Final challenge
let allStudents = [
    {
        S_name: "Arun",
        S_department: "ECE",
        S_mark: 85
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

function printAllStudents() {
    for (a=0;a>= allStudents.length-1;a++) {
        console.log(a);
        
        console.log( allStudents[a]);
    }
}
printAllStudents()