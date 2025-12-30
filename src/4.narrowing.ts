function print(name: string | number) {
    // console.log(name.toLowerCase()) // Not work
    if (typeof name === "string"){
        return name.toUpperCase()
    }
    return name.toPrecision(10)
}

console.log(print("Yogesh"))
console.log(print(20.2))