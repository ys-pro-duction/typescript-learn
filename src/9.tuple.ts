let rgb: [number, number, number];
rgb = [10,20,36]
console.log(rgb)

let user: [string, number?] = ["Yogesh"]

type StringNumberBooleans = [string, number, ...boolean[]];
let example: StringNumberBooleans = ["hello", 42, true, false, true];