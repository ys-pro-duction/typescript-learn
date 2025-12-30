function Pair<A,B>(first: A, second:B) :[A,B] {
    return [first,second]
}

const pair = Pair("YOgesh",10)

// More complex example
function merge<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const merged = merge(
    { name: "Alice" },
    { age: 30, email: "alice@example.com" }
);

console.log(merged) //{ name: 'Alice', age: 30, email: 'alice@example.com' }