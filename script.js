//Task Day1



// var employeeName="Varalakshmi";
// console.log(employeeName);


// let employeeAge=22;
// console.log(employeeAge);


// const companyName="Stackly";
// console.log(companyName);


// var employeeName="Varalakshmi";
// let employeeAge=22;
// const companyName="Stackly";
// console.log(employeeName);
// console.log(employeeAge);
// console.log(companyName);


// alert("Welcome to Employee Portal")


// let taskCompleted=confirm("Have you completed the today's tasks?");
// console.log(taskCompleted);


// let employeeName=prompt("Enter your name");
// console.log(employeeName);


// let employeeName=prompt("Enter your name");
// document.writeln("Welcome"+employeeName);


// console.warn("Task submitted successfully");


// console.error("Task Submission failed");


// let employeeAge=22;
// console.log("Before Promotion",employeeAge);
// employeeAge=23;
// console.log("After Promotion",employeeAge);

//--------------------------------------------------------------------------------------------------------------

//Task Day2
//Task 1

// let name = "Naveen";
// let id = "EMP101";
// let department = "Development";
// let salary = 50000;
// let permanent = true;

// console.log("Employee Details");
// console.log("----------------");
// console.log("Name        : " + name);
// console.log("ID          : " + id);
// console.log("Department  : " + department);
// console.log("Salary      : " + salary);
// console.log("Permanent   : " + permanent);




//Task 2

// let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

// console.log("First Skill  : " + skills[0]);
// console.log("Third Skill  : " + skills[2]);
// console.log("Last Skill   : " + skills[skills.length - 1]);
// console.log("Total Skills : " + skills.length);




//Task 3

// let company = {
//     companyName: "Stackly IT",
//     location: "Coimbatore",
//     employees: 100,
//     technologies: ["HTML", "CSS", "JavaScript", "React"]
// };

// console.log("Company Name : " + company.companyName);
// console.log("Location : " + company.location);
// console.log("Second Technology : " + company.technologies[1]);
// console.log("Total Technologies : " + company.technologies.length);



//Task 4

// let basicSalary = 30000;
// let bonus = 5000;

// let totalSalary = basicSalary + bonus;
// let tax = totalSalary * 10 / 100;
// let finalSalary = totalSalary - tax;

// console.log("Total Salary : " + totalSalary);
// console.log("Tax : " + tax);
// console.log("Final Salary : " + finalSalary);



// Task 5

// let attendance = 92;

// let result = attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

// console.log(result);




// Task 6

// let username = "admin";
// let password = "12345";

// if (username == "admin" && password == "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Credentials");
// }


// Task 7

// let productName = "Laptop";
// let productPrice = 45000;
// let quantity = 2;

// let total = productPrice * quantity;

// console.log("Product : " + productName);
// console.log("Price : " + productPrice);
// console.log("Quantity : " + quantity);
// console.log("Total : " + total);




// Task 8

// let visitors = 100;

// console.log(++visitors);
// console.log(visitors++);
// console.log(--visitors);
// console.log(visitors--);


// Task 9

// console.log(10 == "10");
// console.log(10 === "10");
// console.log(20 != "20");
// console.log(20 !== "20");
// console.log(5 < 10);
// console.log(15 >= 20);
// console.log(100 <= 100);




// Task 10

// let empName = prompt("Enter Employee Name");
// let empAge = prompt("Enter Employee Age");

// let join = confirm("Do you want to join our company?");

// if (join) {
//     alert("Welcome " + empName);
// } else {
//     alert("Thank You");
// }



//final challenge

// let employee = {
//     name: "Naveen",
//     id: "EMP101",
//     department: "Development",
//     experience: 3,
//     salary: 50000
// };

// let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

// let company = {
//     companyName: "Stackly IT",
//     location: "Coimbatore"
// };

// let username = "admin";
// let password = "12345";

// let loginStatus = (username == "admin" && password == "12345") ? "Success" : "Failed";

// let attendance = 92;
// let examStatus = attendance >= 75 ? "Eligible" : "Not Eligible";

// let bonus = 5000;
// let finalSalary = employee.salary + bonus;

// let join = confirm("Do you want to join our company?");

// if (join) {
//     alert("Welcome " + employee.name);
// } else {
//     alert("Thank You");
// }

// console.log("==============================");
// console.log("      EMPLOYEE PORTAL");
// console.log("==============================");
// console.log("Employee Name : " + employee.name);
// console.log("Employee ID   : " + employee.id);
// console.log("Department    : " + employee.department);
// console.log("Experience    : " + employee.experience + " Years");
// console.log("Salary        : ₹" + employee.salary);
// console.log("Bonus         : ₹" + bonus);
// console.log("Final Salary  : ₹" + finalSalary);
// console.log("Skills        : " + skills.join(", "));
// console.log("Attendance    : " + attendance + "%");
// console.log("Exam Status   : " + examStatus);
// console.log("Login Status  : " + loginStatus);
// console.log("Company       : " + company.companyName);
// console.log("Location      : " + company.location);
// console.log("==============================");




//Bonus Task
//ATM System


// let accountHolder = "Naveen";
// let accountNumber = "1234567890";
// let balance = 50000;

// let withdrawAmount = Number(prompt("Enter Withdraw Amount"));

// let remainingBalance = balance - withdrawAmount;

// let transaction = confirm("Do you want to withdraw money?");

// let status = transaction ? "Transaction Successful" : "Transaction Cancelled";

// alert("Welcome " + accountHolder);

// console.log("========================");
// console.log("       ATM SYSTEM");
// console.log("========================");
// console.log("Account Holder : " + accountHolder);
// console.log("Account Number : " + accountNumber);
// console.log("Available Balance : " + balance);
// console.log("Withdraw Amount : " + withdrawAmount);
// console.log("Remaining Balance : " + remainingBalance);
// console.log("Transaction Status : " + status);
// console.log("========================");



//----------------------------------------------------------------------------------------------------------------

//Task Day3


// Task 1: Employee Information System

// let name = prompt("Enter Employee Name");
// let age = prompt("Enter Employee Age");
// let department = prompt("Enter Employee Department");
// let salary = Number(prompt("Enter Employee Salary"));

// let employee = {
//     name: name,
//     age: age,
//     department: department,
//     salary: salary
// };

// console.log(employee);

// if (salary > 30000) {
//     console.log("Eligible for Bonus");
// } else {
//     console.log("Not Eligible");
// }


// Task 2: Supermarket Billing

// let productName = prompt("Enter Product Name");
// let productPrice = Number(prompt("Enter Product Price"));
// let quantity = Number(prompt("Enter Quantity"));

// let totalBill = productPrice * quantity;

// if (totalBill > 5000) {
//     totalBill = totalBill - (totalBill * 10 / 100);
// }

// console.log("Final Amount: " + totalBill);



// Task 3: Student Result Portal

// let studentName = prompt("Enter Student Name");
// let marks = Number(prompt("Enter Marks"));

// if (marks >= 90) {
//     console.log("Grade A");
// } else if (marks >= 75) {
//     console.log("Grade B");
// } else if (marks >= 50) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }



// Task 4: Bank ATM Eligibility

// let userName = prompt("Enter User Name");
// let balance = Number(prompt("Enter Account Balance"));
// let withdrawal = Number(prompt("Enter Withdrawal Amount"));

// if (withdrawal <= balance) {
//     console.log("Transaction Successful");
// } else {
//     console.log("Insufficient Balance");
// }



// Task 5: Login Validation

// let username = "admin";
// let password = "12345";

// let enteredUsername = prompt("Enter Username");
// let enteredPassword = prompt("Enter Password");

// if (enteredUsername === username && enteredPassword === password) {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Username or Password");
// }



// Task 6: Online Food Order

// let foods = [
//     "Pizza",
//     "Burger",
//     "Pasta",
//     "Biryani",
//     "Dosa",
//     "Idli",
//     "Noodles",
//     "Sandwich"
// ];

// console.log("First Item:", foods[0]);
// console.log("Last Item:", foods[foods.length - 1]);
// console.log("Total Items:", foods.length);

// for (let item of foods) {
//     console.log(item);
// }



// Task 7: Company Employee Directory

// let employeeDetails = {
//     name: "Naveen",
//     age: 25,
//     department: "IT",
//     salary: 40000,
//     experience: 3
// };

// for (let key in employeeDetails) {
//     console.log(key + " : " + employeeDetails[key]);
// }



// Task 8: Traffic Signal System

// let signal = prompt("Enter Signal Color");

// switch (signal.toLowerCase()) {
//     case "red":
//         console.log("Stop");
//         break;
//     case "yellow":
//         console.log("Ready");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Invalid Signal");
// }




// Task 9: Age Category Checker

// let userAge = Number(prompt("Enter Age"));

// if (userAge >= 0 && userAge <= 12) {
//     console.log("Child");
// } else if (userAge >= 13 && userAge <= 19) {
//     console.log("Teenager");
// } else if (userAge >= 20 && userAge <= 59) {
//     console.log("Adult");
// } else {
//     console.log("Senior Citizen");
// }



// Task 10: Employee Attendance

// let employeeName = prompt("Enter Employee Name");
// let attendance = prompt("Enter Attendance");

// console.log("Welcome " + employeeName);

// attendance.toLowerCase() === "present"
//     ? console.log("Attendance: Present")
//     : console.log("Attendance: Absent");





//task day4


// Task 1: Employee Management System

// let employees = [
//     {
//         name: "Naveen",
//         id: 101,
//         salary: 30000
//     },
//     {
//         name: "John",
//         id: 102,
//         salary: 60000
//     }
// ];

// for(let emp of employees){
//     console.log("Name:", emp.name);
//     console.log("ID:", emp.id);
//     console.log("Salary:", emp.salary);

//     if(emp.salary > 30000){
//         console.log("Employee Eligible For Bonus");
//     }else{
//         console.log("Employee Not Eligible For Bonus");
//     }
// }




// Task 2: Student Result Portal

// let m1 = 95;
// let m2 = 88;
// let m3 = 90;

// let total = m1 + m2 + m3;
// let percentage = total / 3;

// console.log("Total:", total);
// console.log("Percentage:", percentage);

// if(percentage >= 90){
//     console.log("Grade A+");
// }
// else if(percentage >= 80){
//     console.log("Grade A");
// }
// else if(percentage >= 70){
//     console.log("Grade B");
// }
// else if(percentage >= 60){
//     console.log("Grade C");
// }
// else{
//     console.log("Fail");
// }





// Task 3: E-Commerce Cart

// let products = [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:1000},
//     {name:"Keyboard", price:2000}
// ];

// function calculateBill(){
//     let totalBill = 0;

//     for(let product of products){
//         totalBill += product.price;
//     }

//     console.log("Total Bill:", totalBill);

//     if(totalBill > 5000){
//         let discount = totalBill * 0.10;
//         let finalBill = totalBill - discount;

//         console.log("Discount:", discount);
//         console.log("Final Bill:", finalBill);
//     }
// }

// calculateBill();




// Task 4: Login Authentication

// let username = "admin";
// let password = "12345";

// let loginResult =
// (username === "admin" && password === "12345")
// ? "Login Success"
// : "Invalid Credentials";

// console.log(loginResult);




// Task 5: Traffic Signal System

// let signal = "Green";

// switch(signal){
//     case "Red":
//         console.log("Stop");
//         break;

//     case "Yellow":
//         console.log("Ready");
//         break;

//     case "Green":
//         console.log("Go");
//         break;

//     default:
//         console.log("Invalid Signal");
// }




// Task 6: ATM Withdrawal System

// let balance = 10000;
// let withdrawAmount = 3000;

// if(withdrawAmount <= balance){
//     balance -= withdrawAmount;
//     console.log("Withdrawal Successful");
//     console.log("Remaining Balance:", balance);
// }
// else{
//     console.log("Insufficient Balance");
// }




// Task 7: Online Food Order

// function delivered(){
//     console.log("Food Delivered");
// }

// function preparing(callback){
//     console.log("Food Preparing");
//     callback();
// }

// function orderPlaced(callback){
//     console.log("Order Received");
//     callback(delivered);
// }

// orderPlaced(preparing);




// Task 8: Cashback Generator

// function* cashbackGenerator(){
//     yield "10% Cashback";
//     yield "20% Cashback";
//     yield "50% Cashback";
//     yield "Better Luck Next Time";
// }

// let offer = cashbackGenerator();

// console.log(offer.next().value);
// console.log(offer.next().value);
// console.log(offer.next().value);
// console.log(offer.next().value);




// Task 9: Hospital Patient Check

// let age = 25;
// let weight = 60;

// if(age > 18){
//     if(weight > 50){
//         console.log("Eligible For Treatment");
//     }
//     else{
//         console.log("Not Eligible");
//     }
// }
// else{
//     console.log("Not Eligible");
// }




// Task 10: Mini Employee Portal

// let employeeList = [
//     {id:101,name:"Naveen",salary:30000},
//     {id:102,name:"John",salary:60000}
// ];

// function addEmployee(id,name,salary){
//     employeeList.push({id,name,salary});
// }

// function viewEmployees(){
//     for(let emp of employeeList){
//         console.log(emp);
//     }
// }

// function calculateBonus(){
//     for(let emp of employeeList){
//         if(emp.salary > 30000){
//             console.log(emp.name + " Eligible For Bonus");
//         }else{
//             console.log(emp.name + " Not Eligible For Bonus");
//         }
//     }
// }

// function searchEmployee(id){
//     let emp = employeeList.find(e => e.id === id);
//     console.log(emp);
// }

// function deleteEmployee(id){
//     employeeList = employeeList.filter(e => e.id !== id);
// }

// function totalEmployees(){
//     console.log("Total Employees:", employeeList.length);
// }

// addEmployee(103,"Rahul",45000);
// viewEmployees();
// calculateBonus();
// searchEmployee(102);
// deleteEmployee(101);
// totalEmployees();












//Task day5

// Task 1: Employee Salary

// function yearlySalary(monthlySalary) {
//     return monthlySalary * 12;
// }

// console.log("Yearly Salary : ₹" + yearlySalary(45000));




// Task 2: Student Pass or Fail

// function checkResult(marks) {
//     if (marks >= 35) {
//         return "Pass";
//     } else {
//         return "Fail";
//     }
// }
// console.log(checkResult(72));




// Task 3: Food Bill

// function totalBill(price, quantity) {
//     return price * quantity;
// }

// console.log("Total Bill : ₹" + totalBill(180, 3));




// Task 4: Welcome Employee

// function welcomeEmployee(name, department) {
//     console.log("Welcome " + name);
//     console.log("Department : " + department);
// }

// welcomeEmployee("Naveen", "Development");




// Task 5: Shopping Discount

// function finalAmount(price, discount) {
//     return price - discount;
// }

// console.log("Final Amount : ₹" + finalAmount(5000, 500));




// Task 6: Company Login (Callback)

// function login(callback) {
//     console.log("Login Successful");
//     callback();
// }

// function dashboard() {
//     console.log("Loading Dashboard...");
// }

// login(dashboard);




//Task 7: Food Delivery (Higher Order Function)

// function delivery(process) {
//     process();
// }

// function orderStatus() {
//     console.log("Order Received");
//     console.log("Preparing Food");
//     console.log("Out for Delivery");
//     console.log("Delivered");
// }

// delivery(orderStatus);





//Task 8: Lucky Draw (Generator)

// function* coupons() {
//     yield "10%";
//     yield "20%";
//     yield "50%";
//     yield "Better Luck Next Time";
// }

// let coupon = coupons();

// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);




//Task 9: Employee Bonus (Currying)

// function bonus(salary) {
//     return function (bonusAmount) {
//         console.log("Total Salary : " + (salary + bonusAmount));
//     };
// }

// bonus(50000)(5000);





//Task 10: Merge Employee Details

// let employeePersonal = {
//     name: "Naveen",
//     age: 23
// };

// let employeeOffice = {
//     id: 101,
//     department: "Development"
// };

// let employee = {
//     ...employeePersonal,
//     ...employeeOffice
// };

// console.log(employee);


//Task 11: Shopping Cart

// let cart1 = ["Mobile", "Laptop"];
// let cart2 = ["Headphone", "Mouse"];

// let cart = [...cart1, ...cart2];

// console.log(cart);




// 12: Student Marks (Rest Operator)

// function student(name, ...marks) {
//     let total = marks.reduce((sum, mark) => sum + mark, 0);
//     let average = total / marks.length;

//     console.log("Student : " + name);
//     console.log("Total Marks : " + total);
//     console.log("Average : " + average);
// }

// student("Naveen", 90, 85, 88, 95);




//Task 13: Product Details

// let product = {
//     name: "Laptop",
//     price: 65000,
//     brand: "Dell",
//     stock: 20
// };

// let { name, price } = product;

// console.log("Name :", name);
// console.log("Price :", price);




//Task 14: Customer Details

// let customer = [101, "Naveen", "Chennai", 9876543210];

// let [id, customerName, city] = customer;

// console.log("ID :", id);
// console.log("Name :", customerName);
// console.log("City :", city);




//Task 15: Add Product

// let cartItems = ["Mobile", "Laptop"];

// cartItems.push("Headphone");

// console.log(cartItems);




//Task 16: Remove Last Product

// let products = ["Mobile", "Laptop", "Headphone"];

// products.pop();

// console.log(products);




//Task 17: Replace Employee

// let employees = ["Rahul", "Arun", "John", "David"];

// employees.splice(2, 1, "Naveen");

// console.log(employees);




//Task 18: Search Product

// let productList = ["Mouse", "Keyboard", "Monitor", "Laptop"];

// console.log(productList.includes("Laptop"));




//Task 19: Employee Ranking

// let salaries = [25000, 45000, 30000, 70000];

// salaries.sort((a, b) => a - b);

// console.log(salaries);




//Task 20: Reverse Chat Messages

// let messages = ["Hi", "Hello", "How are you?", "Good Morning"];

// messages.reverse();

// console.log(messages);




// Bonus Task: Employee Management System


// let employees = [
//     {
//         id: 101,
//         name: "Naveen",
//         department: "Development",
//         salary: 50000,
//         bonus: 5000
//     },
//     {
//         id: 102,
//         name: "Rahul",
//         department: "Testing",
//         salary: 40000,
//         bonus: 4000
//     },
//     {
//         id: 103,
//         name: "Arun",
//         department: "HR",
//         salary: 35000,
//         bonus: 3000
//     }
// ];

// employees.push({
//     id: 104,
//     name: "David",
//     department: "Support",
//     salary: 30000,
//     bonus: 2000
// });

// console.log("Employee Added Successfully");

// console.log("Employee List");
// console.log(employees);

// let employeeId = employees.find(emp => emp.id === 102);

// console.log("Search Employee by ID");
// console.log(employeeId);

// console.log("Salary + Bonus");

// employees.forEach(emp => {
//     console.log(emp.name + " : " + (emp.salary + emp.bonus));
// });

// let index = employees.findIndex(emp => emp.id === 104);

// employees.splice(index, 1);

// console.log("Employee Removed Successfully");
// console.log(employees);

// employees.sort((a, b) => a.salary - b.salary);

// console.log("Employees Sorted by Salary");
// console.log(employees);

// let employeeName = employees.find(emp => emp.name === "Naveen");

// console.log("Find Employee by Name");
// console.log(employeeName);

// let { id, name, department, salary } = employees.find(emp => emp.id === 101);

// console.log("Employee Details");
// console.log("ID :", id);
// console.log("Name :", name);
// console.log("Department :", department);
// console.log("Salary :", salary);






//Task Day6

// Task 1 - Find the Highest Salary

// let employees = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// let highest = employees[0];

// for (let i = 1; i < employees.length; i++) {
//     if (employees[i].salary > highest.salary) {
//         highest = employees[i];
//     }
// }

// console.log("Highest Salary :", highest.salary);
// console.log("Employee Name :", highest.name);




// Task 2 - Find Employee by ID

// let employees2 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// let searchId = 103;
// let found = false;

// for (let i = 0; i < employees2.length; i++) {
//     if (employees2[i].id === searchId) {
//         console.log("Employee Found");
//         console.log("Name :", employees2[i].name);
//         console.log("Salary :", employees2[i].salary);
//         found = true;
//     }
// }

// if (!found) {
//     console.log("Employee Not Found");
// }




// Task 3 - Calculate Salary with Bonus

// let employees3 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// let bonus = 5000;

// for (let i = 0; i < employees3.length; i++) {
//     console.log(employees3[i].name + " : " + (employees3[i].salary + bonus));
// }




// Task 4 - Experience Check

// let employees4 = [
//     { name: "Naveen", experience: 2 },
//     { name: "John", experience: 7 },
//     { name: "Arun", experience: 5 }
// ];

// for (let i = 0; i < employees4.length; i++) {
//     if (employees4[i].experience >= 5) {
//         console.log(employees4[i].name + " - Senior Employee");
//     } else {
//         console.log(employees4[i].name + " - Junior Employee");
//     }
// }




// Task 5 - Display Only Employee Names

// let employees5 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// for (let i = 0; i < employees5.length; i++) {
//     console.log(employees5[i].name);
// }




// Task 6 - Display Employee IDs

// let employees6 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// for (let i = 0; i < employees6.length; i++) {
//     console.log(employees6[i].id);
// }




// Task 7 - Find Total Salary

// let employees7 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// let totalSalary = 0;

// for (let i = 0; i < employees7.length; i++) {
//     totalSalary += employees7[i].salary;
// }

// console.log("Total Salary :", totalSalary);




// Task 8 - Employees Earning More Than 40000

// let employees8 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// for (let i = 0; i < employees8.length; i++) {
//     if (employees8[i].salary > 40000) {
//         console.log(employees8[i].name);
//     }
// }




// Task 9 - Increase Salary

// let employees9 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// for (let i = 0; i < employees9.length; i++) {
//     employees9[i].salary += 5000;
//     console.log(employees9[i].name + " : " + employees9[i].salary);
// }




// Task 10 - Employee Report

// let employees10 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// for (let i = 0; i < employees10.length; i++) {
//     console.log(`
// Employee Name : ${employees10[i].name}
// Employee ID : ${employees10[i].id}
// Salary : ${employees10[i].salary}
// `);
// }




// Challenge Task

// let employees11 = [
//     { name: "Naveen", id: 101, salary: 30000 },
//     { name: "John", id: 102, salary: 60000 },
//     { name: "Arun", id: 103, salary: 45000 }
// ];

// console.log("Total Employees :", employees11.length);

// let highestSalary = employees11[0];
// let lowestSalary = employees11[0];
// let total = 0;

// for (let i = 0; i < employees11.length; i++) {

//     total += employees11[i].salary;

//     if (employees11[i].salary > highestSalary.salary) {
//         highestSalary = employees11[i];
//     }

//     if (employees11[i].salary < lowestSalary.salary) {
//         lowestSalary = employees11[i];
//     }
// }

// console.log("Highest Salary :", highestSalary.salary);
// console.log("Lowest Salary :", lowestSalary.salary);
// console.log("Total Salary :", total);

// console.log("Highest Salary Employee :", highestSalary.name);
// console.log("Lowest Salary Employee :", lowestSalary.name);

// console.log("Employees earning more than 40000");

// for (let i = 0; i < employees11.length; i++) {
//     if (employees11[i].salary > 40000) {
//         console.log(employees11[i].name);
//     }
// }

// let search = 102;
// let employeeFound = false;

// for (let i = 0; i < employees11.length; i++) {
//     if (employees11[i].id === search) {
//         console.log("Employee Found");
//         console.log("Name :", employees11[i].name);
//         console.log("Salary :", employees11[i].salary);
//         employeeFound = true;
//     }
// }

// if (!employeeFound) {
//     console.log("Employee Not Found");
// }

// console.log("Salary After Bonus");

// for (let i = 0; i < employees11.length; i++) {
//     console.log(employees11[i].name + " : " + (employees11[i].salary + 5000));
// }

// console.log("Employee Report");

// for (let i = 0; i < employees11.length; i++) {
//     console.log(`
// Employee Name : ${employees11[i].name}
// Employee ID : ${employees11[i].id}
// Salary : ${employees11[i].salary}
// `);
// }





//Task Day7


// Task 1: Student Management System

// let students = [
//     {
//         name: "Naveen",
//         id: 101,
//         mark: 85
//     },
//     {
//         name: "John",
//         id: 102,
//         mark: 45
//     },
//     {
//         name: "Arun",
//         id: 103,
//         mark: 25
//     }
// ];

// console.log("All Students");
// for (let student of students) {
//     console.log(student);
// }

// console.log("Student Names");
// for (let student of students) {
//     console.log(student.name);
// }

// console.log("Student ID 102");
// for (let student of students) {
//     if (student.id === 102) {
//         console.log(student);
//     }
// }

// console.log("Passed Students");
// for (let student of students) {
//     if (student.mark >= 35) {
//         console.log(student.name, "-", student.mark);
//     }
// }

// console.log("Total Students");
// console.log(students.length);




// Task 2: Employee Salary System

// let employees = [
//     {
//         name: "Naveen",
//         salary: 30000
//     },
//     {
//         name: "John",
//         salary: 45000
//     },
//     {
//         name: "Arun",
//         salary: 60000
//     }
// ];

// let highest = employees[0].salary;
// let lowest = employees[0].salary;
// let totalSalary = 0;

// for (let employee of employees) {

//     if (employee.salary > highest) {
//         highest = employee.salary;
//     }

//     if (employee.salary < lowest) {
//         lowest = employee.salary;
//     }

//     employee.salary = employee.salary + 5000;

//     totalSalary = totalSalary + employee.salary;
// }

// console.log("Highest Salary");
// console.log(highest);

// console.log("Lowest Salary");
// console.log(lowest);

// console.log("Employees After Bonus");
// console.log(employees);

// console.log("Total Salary");
// console.log(totalSalary);

// console.log("Employees Above 40000");

// for (let employee of employees) {
//     if (employee.salary > 40000) {
//         console.log(employee);
//     }
// }




// Task 3: Shopping Cart

// let products = [
//     {
//         name: "Laptop",
//         price: 50000
//     },
//     {
//         name: "Mouse",
//         price: 500
//     },
//     {
//         name: "Keyboard",
//         price: 1500
//     }
// ];

// console.log("Product Names");

// for (let product of products) {
//     console.log(product.name);
// }

// let totalBill = 0;

// for (let product of products) {
//     totalBill = totalBill + product.price;
// }

// console.log("Total Bill");
// console.log(totalBill);

// console.log("Search Product");

// for (let product of products) {
//     if (product.name === "Mouse") {
//         console.log(product);
//     }
// }

// let finalBill = 0;

// console.log("After 10% Discount");

// for (let product of products) {

//     let discountPrice = product.price - (product.price * 10 / 100);

//     console.log(product.name, discountPrice);

//     finalBill = finalBill + discountPrice;
// }

// console.log("Final Bill");
// console.log(finalBill);





// Task 4: Bank Account

// let account = {
//     name: "Naveen",
//     balance: 50000
// };

// account.balance = account.balance + 10000;

// account.balance = account.balance - 5000;

// console.log("Current Balance");
// console.log(account.balance);

// if (account.balance < 20000) {
//     console.log("Balance Below 20000");
// } else {
//     console.log("Balance is Sufficient");
// }

// console.log("Account Details");
// console.log(account);





// Task 5: Company Login

// let username = prompt("Enter Username");
// let password = prompt("Enter Password");

// if (username === "admin" && password === "1234") {
//     console.log("Welcome");
// } else {
//     console.log("Invalid Username or Password");
// }





// Task 6: Traffic Signal

// let signal = prompt("Enter Signal (Red, Yellow, Green)");

// switch (signal.toLowerCase()) {
//     case "red":
//         console.log("Stop");
//         break;

//     case "yellow":
//         console.log("Ready");
//         break;

//     case "green":
//         console.log("Go");
//         break;

//     default:
//         console.log("Invalid Signal");
// }




// Task 7: ATM Machine

// let balance = 50000;

// console.log("1. Balance");
// console.log("2. Deposit");
// console.log("3. Withdraw");
// console.log("4. Exit");

// let choice = Number(prompt("Enter Your Choice"));

// switch (choice) {

//     case 1:
//         console.log("Current Balance: ₹" + balance);
//         break;

//     case 2:
//         let deposit = Number(prompt("Enter Deposit Amount"));
//         balance = balance + deposit;
//         console.log("Amount Deposited Successfully");
//         console.log("Current Balance: ₹" + balance);
//         break;

//     case 3:
//         let withdraw = Number(prompt("Enter Withdraw Amount"));

//         if (withdraw <= balance) {
//             balance = balance - withdraw;
//             console.log("Amount Withdrawn Successfully");
//             console.log("Current Balance: ₹" + balance);
//         } else {
//             console.log("Insufficient Balance");
//         }
//         break;

//     case 4:
//         console.log("Thank You");
//         break;

//     default:
//         console.log("Invalid Choice");
// }




// Task 8: Cricket Score Analysis

// let score = [10, 25, 40, 60, 80, 100];

// let highest = score[0];
// let lowest = score[0];
// let total = 0;

// for (let i = 0; i < score.length; i++) {

//     if (score[i] > highest) {
//         highest = score[i];
//     }

//     if (score[i] < lowest) {
//         lowest = score[i];
//     }

//     total = total + score[i];
// }

// let average = total / score.length;

// console.log("Highest Score");
// console.log(highest);

// console.log("Lowest Score");
// console.log(lowest);

// console.log("Total Score");
// console.log(total);

// console.log("Average Score");
// console.log(average);



// Task 9: Movie Ticket Booking

// let age = Number(prompt("Enter your age"));
// let ticket = confirm("Do you want to book the ticket?");

// if (ticket) {
//     if (age >= 18) {
//         console.log("Movie Ticket Booked");
//     } else {
//         console.log("Not Allowed");
//     }
// } else {
//     console.log("Booking Cancelled");
// }


// Task 10: Hospital Appointment

// let token = Number(prompt("Enter Token Number"));

// switch (token) {
//     case 1:
//         console.log("Doctor A");
//         break;

//     case 2:
//         console.log("Doctor B");
//         break;

//     case 3:
//         console.log("Doctor C");
//         break;

//     default:
//         console.log("Invalid Token");
// }




// Task 11: Array Method Practice

// let fruits = ["Apple", "Orange", "Banana"];

// console.log("Original Array");
// console.log(fruits);

// fruits.push("Mango");
// console.log("After push()");
// console.log(fruits);

// fruits.pop();
// console.log("After pop()");
// console.log(fruits);

// fruits.shift();
// console.log("After shift()");
// console.log(fruits);

// fruits.unshift("Grapes");
// console.log("After unshift()");
// console.log(fruits);

// fruits.splice(1, 1, "Pineapple");
// console.log("After splice()");
// console.log(fruits);

// let newFruits = fruits.slice(0, 2);
// console.log("After slice()");
// console.log(newFruits);

// console.log("Original Array");
// console.log(fruits);





// Task 12: Higher Order Methods

// let employees = [
//     {
//         name: "A",
//         salary: 20000
//     },
//     {
//         name: "B",
//         salary: 35000
//     },
//     {
//         name: "C",
//         salary: 50000
//     },
//     {
//         name: "D",
//         salary: 70000
//     }
// ];

// let bonusSalary = employees.map(function(employee) {
//     return {
//         name: employee.name,
//         salary: employee.salary + 5000
//     };
// });

// console.log("Salary After Bonus");
// console.log(bonusSalary);

// let salaryAbove30000 = employees.filter(function(employee) {
//     return employee.salary > 30000;
// });

// console.log("Salary Greater Than 30000");
// console.log(salaryAbove30000);

// let salary50000 = employees.find(function(employee) {
//     return employee.salary === 50000;
// });

// console.log("Employee Salary 50000");
// console.log(salary50000);

// let totalSalary = employees.reduce(function(total, employee) {
//     return total + employee.salary;
// }, 0);

// console.log("Total Salary");
// console.log(totalSalary);

// let moreThan60000 = employees.some(function(employee) {
//     return employee.salary > 60000;
// });

// console.log("Any Employee Salary > 60000");
// console.log(moreThan60000);

// let greaterThan15000 = employees.every(function(employee) {
//     return employee.salary > 15000;
// });

// console.log("Every Employee Salary > 15000");
// console.log(greaterThan15000);



// Task 13: String Practice

// let company = " Stackly IT ";

// console.log("Original String");
// console.log(company);

// console.log("Uppercase");
// console.log(company.toUpperCase());

// console.log("Lowercase");
// console.log(company.toLowerCase());

// console.log("Trim Spaces");
// console.log(company.trim());

// console.log("Replace IT with Software");
// console.log(company.replace("IT", "Software"));

// console.log("Check Stackly Exists");
// console.log(company.includes("Stackly"));

// console.log("Split String");
// console.log(company.trim().split(" "));




// Task 14: Digital Clock

// let timer = setInterval(function () {

//     let now = new Date();

//     console.log(now.toLocaleTimeString());

// }, 1000);

// setTimeout(function () {

//     clearInterval(timer);

//     console.log("Clock Stopped");

// }, 10000);




// Task 15: Fake Store API

// fetch("https://fakestoreapi.com/products")
// .then(function (response) {
//     return response.json();
// })
// .then(function (products) {

//     console.log("All Product Titles");

//     products.forEach(function (product) {
//         console.log(product.title);
//     });

//     console.log("Only Prices");

//     products.forEach(function (product) {
//         console.log(product.price);
//     });

//     console.log("Products Price Greater Than 100");

//     products.forEach(function (product) {
//         if (product.price > 100) {
//             console.log(product.title, product.price);
//         }
//     });

//     console.log("Total Products");
//     console.log(products.length);

//     console.log("Category Names");

//     products.forEach(function (product) {
//         console.log(product.category);
//     });

// })
// .catch(function (error) {
//     console.log(error);
// });


//final challenge

// let employees = [
//   { id: 101, name: "Naveen", department: "HR", salary: 35000 },
//   { id: 102, name: "John", department: "IT", salary: 55000 },
//   { id: 103, name: "Arun", department: "Finance", salary: 45000 },
//   { id: 104, name: "Rahul", department: "Testing", salary: 60000 },
//   { id: 105, name: "Priya", department: "Sales", salary: 30000 }
// ];

// function viewEmployees() {
//   console.log("===== Employee List =====");
//   employees.forEach(emp => {
//     console.log(emp);
//   });
// }

// function searchEmployee(id) {
//   let emp = employees.find(e => e.id === id);

//   if (emp) {
//     console.log("Employee Found");
//     console.log(emp);
//   } else {
//     console.log("Employee Not Found");
//   }
// }

// function addBonus(amount) {
//   employees.forEach(emp => {
//     emp.bonus = amount;
//     emp.totalSalary = emp.salary + amount;
//   });

//   console.log("Bonus Added Successfully");
//   console.log(employees);
// }

// function highestSalary() {
//   let highest = employees.reduce((a, b) =>
//     a.salary > b.salary ? a : b
//   );

//   console.log("Highest Salary Employee");
//   console.log(highest);
// }

// function lowestSalary() {
//   let lowest = employees.reduce((a, b) =>
//     a.salary < b.salary ? a : b
//   );

//   console.log("Lowest Salary Employee");
//   console.log(lowest);
// }

// function totalSalary() {
//   let total = employees.reduce((sum, emp) => sum + emp.salary, 0);
//   console.log("Total Salary = ₹" + total);
// }

// function salaryAbove40000() {
//   let result = employees.filter(emp => emp.salary > 40000);
//   console.log("Employees Salary Above ₹40,000");
//   console.log(result);
// }

// function employeeReport() {
//   let report = employees.map(emp =>
//     `${emp.name} | ${emp.department} | ₹${emp.salary}`
//   );

//   console.log("===== Employee Report =====");
//   report.forEach(r => console.log(r));
// }

// function currentDateTime() {
//   let today = new Date();

//   console.log("Current Date :", today.toLocaleDateString());
//   console.log("Current Time :", today.toLocaleTimeString());
// }

// function fetchEmployees() {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(data => {
//       console.log("Employee Data From API");
//       console.log(data);
//     })
//     .catch(error => console.log(error));
// }

// function performTask(callback) {
//   callback();
// }

// let choice = Number(prompt(
// `===== Employee Payroll System =====

// 1. View Employees
// 2. Search Employee by ID
// 3. Add Bonus
// 4. Highest Salary
// 5. Lowest Salary
// 6. Total Salary
// 7. Salary Above ₹40,000
// 8. Employee Report
// 9. Current Date & Time
// 10. Fetch Employee Data(API)
// 11. Exit

// Enter Choice`
// ));

// switch (choice) {
//   case 1:
//     performTask(viewEmployees);
//     break;

//   case 2:
//     let id = Number(prompt("Enter Employee ID"));
//     performTask(function () {
//       searchEmployee(id);
//     });
//     break;

//   case 3:
//     let bonus = Number(prompt("Enter Bonus Amount"));
//     performTask(function () {
//       addBonus(bonus);
//     });
//     break;

//   case 4:
//     performTask(highestSalary);
//     break;

//   case 5:
//     performTask(lowestSalary);
//     break;

//   case 6:
//     performTask(totalSalary);
//     break;

//   case 7:
//     performTask(salaryAbove40000);
//     break;

//   case 8:
//     performTask(employeeReport);
//     break;

//   case 9:
//     performTask(currentDateTime);
//     break;

//   case 10:
//     performTask(fetchEmployees);
//     break;

//   case 11:
//     console.log("Thank You...");
//     break;

//   default:
//     console.log("Invalid Choice");
// }



const productsContainer = document.querySelector(".products");
const searchBox = document.querySelector("#searchBox");
const categoryFilter = document.querySelector("#categoryFilter");
const productCount = document.querySelector("#productCount");

let allProducts = [];

// Fetch Products
fetch("https://fakestoreapi.com/products")

.then(function(response){

    if(response.ok){
        return response.json();
    }
    else{
        throw new Error("Unable to Load Products");
    }

})

.then(function(products){

    allProducts = products;

    displayProducts(allProducts);

})

.catch(function(){

    productsContainer.innerHTML = `
        <div class="error">
            <h2> Unable to Load Products</h2>
            <p>Please try again later.</p>
        </div>
    `;

});


// Display Products
function displayProducts(products){

    productsContainer.innerHTML = "";

    productCount.textContent =
    `Total Products : ${products.length}`;

    products.forEach(function(product){

        productsContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p class="category">
                Category : ${product.category}
            </p>

            <p class="price">
                ₹${Math.round(product.price * 85)}
            </p>

            <p class="rating">
                ⭐ ${product.rating.rate}
            </p>

            <button class="buy-btn">
                Buy Now
            </button>

        </div>

        `;

    });

}
// Search Product
searchBox.addEventListener("keyup", function () {

    let searchValue = searchBox.value.toLowerCase();

    let filteredProducts = allProducts.filter(function (product) {

        return product.title.toLowerCase().includes(searchValue);

    });

    // category filter if selected
    let selectedCategory = categoryFilter.value;

    if (selectedCategory !== "all") {

        filteredProducts = filteredProducts.filter(function (product) {

            return product.category === selectedCategory;

        });

    }

    displayProducts(filteredProducts);

});


// Filter by Category
categoryFilter.addEventListener("change", function () {

    let selectedCategory = categoryFilter.value;

    let filteredProducts = allProducts;

    // Category Filter
    if (selectedCategory !== "all") {

        filteredProducts = filteredProducts.filter(function (product) {

            return product.category === selectedCategory;

        });

    }

    // Search Filter
    let searchValue = searchBox.value.toLowerCase();

    if (searchValue !== "") {

        filteredProducts = filteredProducts.filter(function (product) {

            return product.title.toLowerCase().includes(searchValue);

        });

    }

    displayProducts(filteredProducts);

});