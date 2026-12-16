class BankAccount {
    constructor(balance) {
        if (!this.valueValidation(balance)) {
            console.log("Incorrect balance input! Please, try again.");
            return this.balance = 0;
        }
        else {
            this.balance = balance;
        }        
    }

    valueValidation(val) {
        return Number.isFinite(val) && val >= 0;
    }

    accountTopUp(sum) {
        if (!this.valueValidation(sum)) {
            console.log("Incorrect sum input! Please, try again.");
            return;
        }        
        return this.balance += sum;
    }

    accountWithdrawal(sum) {
        if (!this.valueValidation(sum)) {
            console.log("Incorrect sum input! Please, try again.");
            return;
        }
        if (sum > this.balance) {
            console.log("Withdrawal amount exceeds the current balance!");
            return;
        }
        return this.balance -= sum;
    }

    getBalance() {
        console.log(`Your current balance: ${this.balance} NIS`);
        return this.balance;
    }
}

const acc1 = new BankAccount(15000);
acc1.getBalance();
acc1.accountWithdrawal(5000);
acc1.getBalance();
acc1.accountTopUp(7000);
acc1.getBalance();

const acc2 = new BankAccount(-5000);
acc2.getBalance(); // 0 NIS
const acc3 = new BankAccount([]);
const acc4 = new BankAccount("5000");
const acc5 = new BankAccount(NaN);
const acc6 = new BankAccount(Infinity);