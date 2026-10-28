// Question 6: Constructor inside function

function createCustomer() {
    function Customer(customerName, accountType) {
        this.customerName = customerName
        this.accountType = accountType
    }

    return Customer
}

let CustomerConstructor = createCustomer()
let cust = new CustomerConstructor("Farin", "Savings")

console.log("Customer Name:", cust.customerName)
console.log("Account Type:", cust.accountType)
