var readLineSync = require('readline-sync');

var employees = [];

for (var i = 0; i < 3; i++) {
    console.log("Employee " + (i + 1));
    
    var name = readLineSync.question("What is the employee's name? ");
    
    var wage = readLineSync.questionFloat("What is their hourly wage? ");
    while (wage <= 0) {
        console.log("Wage must be positive. ");
        wage = readLineSync.questionFloat("What is their hourly wage? ");
    }
    
    var hours = readLineSync.questionFloat("How many hours did they work? ");
    while (hours < 0 || hours > 80) {
        console.log("Hours must be between 0 and 80. ");
        hours = readLineSync.questionFloat("How many hours did they work? ");
    }
    
    employees.push({name: name, wage: wage, hours: hours});
}

console.log("\n--- Payroll Report ---");

var highestPaid = employees[0];

for (var i = 0; i < employees.length; i++) {
    var emp = employees[i];
    
    var regularHours = emp.hours <= 40 ? emp.hours : 40;
    var overtimeHours = emp.hours > 40 ? emp.hours - 40 : 0;
    
    var regularPay = regularHours * emp.wage;
    var overtimePay = overtimeHours * emp.wage * 1.5;
    var totalPay = regularPay + overtimePay;
    
    emp.totalPay = totalPay;
    
    console.log("\nEmployee: " + emp.name);
    console.log("Total hours: " + emp.hours);
    console.log("Regular pay: $" + regularPay.toFixed(2));
    console.log("Overtime pay: $" + overtimePay.toFixed(2));
    console.log("Total pay: $" + totalPay.toFixed(2));
    
    if (totalPay > highestPaid.totalPay) {
        highestPaid = emp;
    }
}

console.log("\n--- Highest Paid Employee ---");
console.log(highestPaid.name + " with $" + highestPaid.totalPay.toFixed(2));