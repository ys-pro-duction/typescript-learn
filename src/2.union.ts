let user: string | undefined;

user = "Name"
user = undefined

let status: "Pending" | "Success" | "Rejected";
status = "Success"
status = "Rejected"

let name: string | unknown;
name = "Yogesh"


interface Circle {
    kind: "circle"
    radius: number
}
interface Square {
    kind: "square"
    side: number
}
interface Rectangle{
    kind: "rectangle",
    length: number,
    width: number
}

type Shape = Circle | Square | Rectangle

function calculateArea(shape: Shape): number {
    switch (shape.kind){
        case "circle":
            return Math.PI*shape.radius*shape.radius
        case "square":
            return shape.side*shape.side
        default:
            return  shape.length*shape.width
    }

}

let coin: Shape = {kind: "circle", radius: 10}
console.log(`radius = ${coin.radius} so area = ${calculateArea(coin)}`)