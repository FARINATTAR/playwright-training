// Question 5: Functions at file level outside class

function calculateAnnualTuition(monthlyFee) {
    return monthlyFee * 12
}

function calculateFinalBill(amount, gst, deliveryCharge) {
    return amount + gst + deliveryCharge
}

function displayStudentSummary(name, course, grade) {
    return name + " enrolled in " + course + " secured grade " + grade
}

console.log("Annual Tuition:", calculateAnnualTuition(2500))
console.log("Final Bill:", calculateFinalBill(1500, 270, 50))
console.log("Summary:", displayStudentSummary("Farin", "Data Science", "A"))
