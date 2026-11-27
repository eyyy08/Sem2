// only want to export one function
export default function onlyOneFunction(){
    console.log("This is a default exported function")
    console.log("You don't need to use curly brackets to import it")
    console.log("Cannot use arrow function")
    console.log("You can import it with 'import onlyOneFunction from defaultExporter.js'")
}

