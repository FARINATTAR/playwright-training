// Question 1: Variables using let, var, const and this in class constructor

city = "Mumbai"

class Student {
    constructor() {
        let tuitionFee = 35000
        var examFee = 2500
        const libraryFee = 1500
        this.name = "Farin"

        let age = 21
        this.age = age

        var stream = "Science"
        this.stream = stream

        const college = "Wilson"
        this.college = college

        this.tuitionFee = tuitionFee
        this.examFee = examFee
        this.libraryFee = libraryFee
    }

    display() {
        return this.name + " pays " +
            (this.tuitionFee + this.examFee + this.libraryFee)
    }
}

let std = new Student()

console.log(std.name)
console.log(std.age)
console.log(std.stream)
console.log(std.college)
console.log("Total Fee:", std.tuitionFee + std.examFee + std.libraryFee)
console.log(std.display())
console.log("City:", city)
