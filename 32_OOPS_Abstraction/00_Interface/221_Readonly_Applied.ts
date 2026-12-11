// Read only

interface Point {
    readonly x: Number;
    readonly y: Number;
}

const point: Point = {
    x: 10,
    y: 20,
}
console.log(point)

//point.x = 15
console.log(point)

