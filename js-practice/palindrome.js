// Using for loop
let num = 121;
let temp = num;
let reverse = 0;

for (; temp > 0; temp = Math.floor(temp / 10)) {
    let digit = temp % 10;
    reverse = reverse * 10 + digit;
}

if (reverse === num)
    console.info("Palindrome Number");
else
    console.info("Not Palindrome Number");


// // Using while loop
// let num = 121;
// let temp = num;
// let reverse = 0;

// while (temp > 0) {
//     let digit = temp % 10;
//     reverse = reverse * 10 + digit;
//     temp = Math.floor(temp / 10);
// }

// if (reverse === num)
//     console.info("Palindrome Number");
// else
//     console.info("Not Palindrome Number");


// // Using do-while loop
// let num = 121;
// let temp = num;
// let reverse = 0;

// do {
//     let digit = temp % 10;
//     reverse = reverse * 10 + digit;
//     temp = Math.floor(temp / 10);
// } while (temp > 0);

// if (reverse === num)
//     console.info("Palindrome Number");
// else
//     console.info("Not Palindrome Number");