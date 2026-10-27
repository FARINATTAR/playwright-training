// Using for loop
let num = 15;
let prime = num >= 2;

for (let i = 2; i < num; i++) {
    if (num % i === 0) {
        prime = false;
        break;
    }
}

if (prime)
    console.info("Prime Number");
else
    console.info("Not Prime Number");


// // Using while loop
// let num = 7;
// let i = 2;
// let prime = num >= 2;

// while (i < num) {
//     if (num % i === 0) {
//         prime = false;
//         break;
//     }
//     i++;
// }

// if (prime)
//     console.info("Prime Number");
// else
//     console.info("Not Prime Number");


// // Using do-while loop
// let num = 7;
// let i = 2;
// let prime = num >= 2;

// if (num >= 2) {
//     do {
//         if (num % i === 0) {
//             prime = false;
//             break;
//         }
//         i++;
//     } while (i < num);
// }

// if (prime)
//     console.info("Prime Number");
// else
//     console.info("Not Prime Number");