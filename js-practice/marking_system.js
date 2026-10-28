let s1 = 80;
let s2 = 60;
let s3 = 35;
let s4 = 75;

let total = s1 + s2 + s3 + s4;
let percentage = (total / 400) * 100;

let status = false;

if (s1 < 35 || s2 < 35 || s3 < 35 || s4 < 35) {
    status = true;
}

console.info("Total Marks:", total);
console.info("Percentage:", percentage + "%");

if (status === true) {
    console.info("Result: Fail");
} else if (percentage >= 75) {
    console.info("Result: Distinction");
} else if (percentage >= 60) {
    console.info("Result: First Class");
} else if (percentage >= 40) {
    console.info("Result: Pass");
} else {
    console.info("Result: Fail");
}