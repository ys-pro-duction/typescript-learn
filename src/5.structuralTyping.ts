interface Ball { diameter: number }
interface Sphere { diameter: number }

let ball: Ball = { diameter: 10 };
let sphere: Sphere = { diameter: 20 };

// This is allowed because they have the exact same structure (shape)
ball = sphere;