// name of the function you exported
import { sayHello } from "./greetings.js"; // remember to add '.js'
// left : auto type
// right : name of the file you exist in
import { add, subtract } from "./mathOperation.js";
import onlyOneFunction from "./defaultExporter.js"

sayHello()
console.log(add(5,7))
console.log(subtract(55,3))
onlyOneFunction()