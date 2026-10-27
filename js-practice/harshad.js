let num = 18;
let sum = 0;

for (let i = num; i > 0;) {
    sum = sum + (i % 10);
    i = (i - i % 10) / 10;
}

if (num % sum === 0) {
    console.info("Harshad Number");
} else {
    console.info("Not a Harshad Number");
}