// Question 3: Finite parameterization using multiple variables

class StudentCourse {
    constructor(studentName, baseFee) {
        this.studentName = studentName
        this.baseFee = baseFee
    }

    addCharges(labFee, sportsFee) {
        return this.baseFee + labFee + sportsFee
    }

    updateFee(newFee) {
        this.baseFee = newFee
        return this.baseFee
    }

    displayDetails(courseName, university, semester) {
        return this.studentName + " " + courseName + " " + university + " Sem-" + semester
    }

    getName() {
        return this.studentName
    }
}

let sc = new StudentCourse("Farin", 40000)

console.log("Total Fee:", sc.addCharges(3000, 1500))
console.log("Updated Fee:", sc.updateFee(45000))
console.log("Details:", sc.displayDetails("CS", "Mumbai University", 4))
console.log("Student Name:", sc.getName())
