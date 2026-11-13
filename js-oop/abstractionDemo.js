// can work as both method and class
function employee(name, desgination, baseSalary){
    this.name = name
    this.desgination = desgination
    this.baseSalary = baseSalary
    var bonus = 20000
    var calculateFinalSalary = function(){
        var finalSalary = baseSalary + bonus

        return finalSalary


    }
    this.getEmployeeDetails = function(){
        var totalSalary = calculateFinalSalary()
        console.info(`Name is ${this.name} and designation is ${this.desgination}`)
        console.info(("Final Salary: " + totalSalary))
    }


}

let emp1 = new employee("Farin", "Developer", 80000)
emp1.getEmployeeDetails()