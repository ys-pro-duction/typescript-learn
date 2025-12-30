class Account {
    public name: string;
    private balance: number;
    protected accountNumber: number;

    constructor(name: string, balance: number) {
        this.name = name;
        this.balance = balance;
        this.accountNumber = parseInt((100000000 + (Math.random() * 100000000)).toFixed(0));
    }

    getBalance() {
        return this.balance;
    }
    protected deposit(amount: number) {
        this.balance += amount;
    }
}

class MyBankAccount extends Account{

    constructor(name: string) {
        super(name,0)
    }
    getBalance(): number {
        return super.getBalance();
    }

    deposit(amount: number) {
        super.deposit(amount);
    }
    getAccountNumber(): number {
        return this.accountNumber;
    }
}

let myBankAccount = new MyBankAccount("Yogesh")
console.log(myBankAccount.name,myBankAccount.getAccountNumber(),myBankAccount.getBalance())
myBankAccount.deposit(500)
console.log(myBankAccount.name,myBankAccount.getAccountNumber(),myBankAccount.getBalance())


// gatter setter
class Email{
    private _email: string = "";
    get email() {
        return this._email;
    }
    set email(email: string) {
        if (!email.includes("@")) throw Error("invalid email")
        const emailDomain = email.split("@")[1]
        if (emailDomain == undefined || emailDomain.split(".").length < 2) throw Error("invalid email")
        this._email = email.toLowerCase();
    }

}
const email = new Email()
email.email = "yogesh@gmail.com"
console.log(email.email)

// Static
class MathUtils{
    static PI: number = 3.14
    static getCircumference(radius: number): number {
        return 2 * MathUtils.PI * radius
    }
}
console.log(MathUtils.getCircumference(5))

// Function interface
interface MathOperation {
    (a: number, b: number): number;
}

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

// More complex example
interface SearchFunction {
    (query: string, limit?: number): string[];
}

interface Counter{
    (start: number): number;
    interval: number;
    reset(): void;
    getCount(): number;
}

function getCounter(){
    let count = 0
    const counter = function(start: number){
        count += start
    } as Counter
    counter.interval = 5
    counter.reset = function(){
        count = 0
    }
    counter.getCount = function(){
        return count
    }
    return counter
}
const counter = getCounter()
counter(10)
console.log(counter.getCount())
counter(10)
console.log(counter.getCount())
counter.reset()
console.log(counter.getCount())




