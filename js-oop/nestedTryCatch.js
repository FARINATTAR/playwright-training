console.log("=== Program Start ===");

try {
    console.log("1. Outer try block started");

    try {
        console.log("2. Inner try block started");

        // Error: 'c' is not defined
        let result = 10 + c; 

    } catch (innerError) {
        console.info("3. Error caught in inner catch:", innerError.message);
    }

    console.log("4. Outer try continued smoothly...");

} catch (outerError) {
    console.info("5. Error caught in outer catch:", outerError.message);
}

console.log("=== Program Completed Successfully ===");
