interface User{
    name: string;
    age: number;
}

interface User{
    email: string;
}

const userOne: User = {
    name: "Yogesh",
    age: 20,
    email: "yogesh@gmail.com"
}

declare global{
    interface Array<T>{
        myCustomMethod(): T[]
    }
}

Array.prototype.myCustomMethod = function(){
    return this.reverse()
}
let arr = [1,2,3,4,5]
console.log(arr.myCustomMethod())