// 1. Write the import statement and create the express app
// 2. Use the router imported at root path ('/')
// 3. Declare the port as a variable -> 3001
// 4. Start the app -> .listen (?)

const express = require('express')      // import express package
const route = require('./routes/route') // import route from route.js
const app = express()                   // create the express app

app.use('/', route)

const port = 3001

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})