let age = "age";

if (age > 18 && age < 110) {
    console.info("Positive Criteria: Eligible");

}

else if (age < 16 || age > 110 || age < 0) {
    console.info("Negative Criteria: Not Eligible");

}

else if (typeof age !== "number") {
    console.info("Invalid Input");

}

else {
    console.info("Age falls in the boundary range");
}