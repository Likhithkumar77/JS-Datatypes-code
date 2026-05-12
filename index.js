let employeeId = 1234
let salary = 25000
let bonusPercentage = 10

let employeeName = "Rio" 
let Department = "Frontend Development"

let isPermanentEmployee = true

let projectAssigned 

let resignationDate = null

let companyRevenue = 983737364523421n

let employeeUniqueCode = Symbol("EMP101");

let employee = {
    id: employeeId,
    name: employeeName,
    department: Department,
    salary: salary
};

let skills = ["HTML", "CSS", "JavaScript", "React"];
console.log("Employee Skills:");

function calculateBonus(salary, percentage) {
    return (salary * percentage) / 100;
}


let bonusAmount = calculateBonus(salary, bonusPercentage);
let totalSalary = salary + bonusAmount;

for (let i = 0; i < skills.length; i++) {
    console.log((i + 1) + ". " + skills[i]);
}

if (salary > 40000 && isPermanentEmployee) {
    console.log(employeeName + " is eligible for promotion.");
} else {
    console.log(employeeName + " is not eligible for promotion.");
}

console.log("Employee ID:", employeeId);
console.log("Employee Name:", employeeName);
console.log("Department:", Department);
console.log("Salary:", salary);
console.log("Bonus Amount:", bonusAmount);
console.log("Total Salary:", totalSalary);
console.log("Project Assigned:", projectAssigned);
console.log("Resignation Date:", resignationDate);
console.log("Company Revenue:", companyRevenue);
console.log("Unique Employee Code:", employeeUniqueCode);
console.log("Employee Object:", employee);

console.log("Type of employeeId:", typeof employeeId);
console.log("Type of employeeName:", typeof employeeName);
console.log("Type of isPermanentEmployee:", typeof isPermanentEmployee);
console.log("Type of projectAssigned:", typeof projectAssigned);
console.log("Type of resignationDate:", typeof resignationDate);
console.log("Type of companyRevenue:", typeof companyRevenue);
console.log("Type of employeeUniqueCode:", typeof employeeUniqueCode);
console.log("Type of employee:", typeof employee);
console.log("Type of skills:", typeof skills);
console.log("Type of calculateBonus:", typeof calculateBonus);
