//Task 1: Student Details
let name = "Kushal";
let age = 22;
let department = "CSE";
let cgpa = 8.2;

// Normal concatenation
console.log("Name: " + name);
console.log("Age: " + age);
console.log("Department: " + department);
console.log("CGPA: " + cgpa);

// Template literals
console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Department: ${department}`);
console.log(`CGPA: ${cgpa}`);

//Task 2
let a = 20;
let b = 10;

console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));
console.log("Modulus: " + (a % b));
console.log("Power: " + (a ** b));
//ans : Addition: 30
// Subtraction: 10
//Multiplication: 200
//Division: 2
//Modulus: 0
//Power: 1024000000

//Task 3
let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}

//Task 4
let marks = Number(prompt("Enter your marks:"));

if (marks >= 90 && marks <= 100) {
    console.log("A");
} else if (marks >= 80 && marks <= 89) {
    console.log("B");
} else if (marks >= 70 && marks <= 79) {
    console.log("C");
} else if (marks >= 60 && marks <= 69) {
    console.log("D");
} else if (marks < 60) {
    console.log("Fail");
} else {
    console.log("Invalid marks");
}

//Task 5
let correctUsername = "admin";
let correctPassword = "1234";

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === correctUsername && password === correctPassword) {
    console.log("Login successful");
} else if (username !== correctUsername && password !== correctPassword) {
    console.log("Invalid credentials");
} else if (username !== correctUsername) {
    console.log("Invalid username");
} else {
    console.log("Invalid password");
}

//Task 6
let balance = 10000;

let amount = Number(prompt("Enter withdrawal amount:"));

if (amount <= 0) {
    console.log("Amount must be greater than 0");
} else if (amount > balance) {
    console.log("Insufficient balance");
} else if (amount % 100 !== 0) {
    console.log("Amount must be a multiple of 100");
} else {
    balance = balance - amount;

    console.log("Withdrawal successful");
    console.log("Remaining balance: " + balance);
}

//Task 7
let number = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}
//ans : 7 x 1 = 7
//7 x 2 = 14
//7 x 3 = 21
...
//7 x 10 = 70

//Task 8
let number = Number(prompt("Enter a number:"));

let reverse = 0;

while (number > 0) {
    let digit = number % 10;
    reverse = reverse * 10 + digit;
    number = Math.floor(number / 10);
}

console.log("Reverse: " + reverse);
//Reverse: 54321

//Task 9
let correctOTP = 1234;
let attempts = 0;
let verified = false;

while (attempts < 3) {

    let otp = Number(prompt("Enter OTP:"));

    if (otp === correctOTP) {
        console.log("OTP verified");
        verified = true;
        break;
    } else {
        attempts++;
        console.log("Wrong OTP. Try again");
    }
}

if (verified === false) {
    console.log("Account blocked");
}

//Task 10
function calculateSalary(basicSalary, bonus) {
    return basicSalary + bonus;
}

let salary = calculateSalary(30000, 5000);

console.log("Total salary: " + salary);
//Total salary: 35000

//Task 11
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

console.log("Addition: " + add(20, 10));
console.log("Subtraction: " + subtract(20, 10));
console.log("Multiplication: " + multiply(20, 10));
console.log("Division: " + divide(20, 10));

//Task 12
function checkEligibility(age, height, weight) {

    if (age >= 21 && height >= 170 && weight >= 70) {
        return "Eligible";
    } else {
        return "Not eligible";
    }
}

console.log(checkEligibility(22, 175, 75));
console.log(checkEligibility(20, 175, 75));

//Task 13
let cart = ["Laptop", "Mouse", "Keyboard"];

// Add Monitor
cart.push("Monitor");

// Remove Mouse
cart.splice(1, 1);

// Add Headset at beginning
cart.unshift("Headset");

// Remove last item
cart.pop();

console.log(cart);
//["Headset", "Laptop", "Keyboard"]

//Task 14
let numbers = [10, 45, 23, 89, 12, 67];

let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

console.log("Largest number: " + largest);
//89

//Task 15
let numbers = [1, 2, 3, 2, 4, 1, 5];

let uniqueNumbers = [];

numbers.forEach(function(number) {

    if (!uniqueNumbers.includes(number)) {
        uniqueNumbers.push(number);
    }

});

console.log(uniqueNumbers);
//[1, 2, 3, 4, 5]

//Task 16
let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 50000 },
    { name: "Kumar", salary: 25000 },
    { name: "Ravi", salary: 70000 }
];

let highSalaryEmployees = employees.filter(function(employee) {
    return employee.salary >= 40000;
});

console.log(highSalaryEmployees);
//Bala - 50000   Ravi - 70000

//Task 17
let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 50000 },
    { name: "Kumar", salary: 25000 },
    { name: "Ravi", salary: 70000 }
];

let updatedEmployees = employees.map(function(employee) {

    if (employee.salary < 40000) {
        return {
            name: employee.name,
            salary: employee.salary + 5000
        };
    } else {
        return {
            name: employee.name,
            salary: employee.salary + 10000
        };
    }

});

console.log(updatedEmployees);
//Arun  → 35000 Bala  → 60000 Kumar → 30000 Ravi  → 80000

//Task 18
let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 50000 },
    { name: "Kumar", salary: 25000 },
    { name: "Ravi", salary: 70000 }
];

let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);

console.log("Total salary: " + totalSalary);
//Total salary: 175000

//Task 19
let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 50000 },
    { name: "Kumar", salary: 25000 },
    { name: "Ravi", salary: 70000 }
];

let highEarner = employees.some(function(employee) {
    return employee.salary > 100000;
});

let allAboveMinimum = employees.every(function(employee) {
    return employee.salary >= 20000;
});

console.log("Anyone earning above 100000: " + highEarner);
console.log("Everyone earning at least 20000: " + allAboveMinimum);
//false true

//20
let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 35000
    },
    {
        id: 102,
        name: "Bala",
        department: "HR",
        salary: 45000
    },
    {
        id: 103,
        name: "Kumar",
        department: "IT",
        salary: 60000
    }
];


// 1. Print all employee names using forEach()

console.log("Employee Names:");

employees.forEach(function(employee) {
    console.log(employee.name);
});


// 2. Get only IT employees using filter()

let itEmployees = employees.filter(function(employee) {
    return employee.department === "IT";
});

console.log("IT Employees:");
console.log(itEmployees);


// 3. Increase every salary by 10% using map()

let increasedSalaryEmployees = employees.map(function(employee) {

    return {
        ...employee,
        salary: employee.salary + (employee.salary * 10 / 100)
    };

});

console.log("Employees after 10% salary increase:");
console.log(increasedSalaryEmployees);


// 4. Find employee with salary 45000

let employee45000 = employees.find(function(employee) {
    return employee.salary === 45000;
});

console.log("Employee with salary 45000:");
console.log(employee45000);


// 5. Calculate total salary using reduce()

let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);

console.log("Total salary: " + totalSalary);


// 6. Check whether anyone earns above 50000

let earnsAbove50000 = employees.some(function(employee) {
    return employee.salary > 50000;
});

console.log("Anyone earning above 50000: " + earnsAbove50000);


// 7. Check whether everyone earns above 20000

let everyoneAbove20000 = employees.every(function(employee) {
    return employee.salary > 20000;
});

console.log("Everyone earning above 20000: " + everyoneAbove20000);


// 8. Sort employees by salary from highest to lowest

let sortedEmployees = [...employees];

sortedEmployees.sort(function(a, b) {
    return b.salary - a.salary;
});

console.log("Employees sorted by salary:");
console.log(sortedEmployees);


// 9. Destructure each employee's name and salary

employees.forEach(function(employee) {

    let { name, salary } = employee;

    console.log("Name: " + name + ", Salary: " + salary);

});


// 10. Use spread operator to create a new employee list

let newEmployeeList = [...employees];

console.log("New employee list:");
console.log(newEmployeeList);
//name: arun bala kumar
//arun kumar
//arun:38500 , bala:49500, kumar:66000
//bala
//140000
//true
//true
//kumar:60000 , bala:45000, arun:35000
