// Question 4: Create a method outside the class at file level

class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder
        this.balance = balance
    }

    getHolderName() {
        return this.accountHolder
    }
}

BankAccount.prototype.calculateAnnualInterest = function (interestRate) {
    return (this.balance * interestRate) / 100
}

let acc = new BankAccount("Farin", 50000)

console.log("Account Holder:", acc.getHolderName())
console.log("Annual Interest:", acc.calculateAnnualInterest(7))
