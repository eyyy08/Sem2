// What is Async/Await?
// Syntactic sugar over Promises -> Basically it makes Promises easier
// No new functionality, just simpler usages.

async function asyncFunction() {
  let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise resolved");
    }, 2000);
  });

  // The "await" keyword waits for the promise to be resolved
  let result = await promise; // Essentially acts like a .then()
  console.log(result); // 'Promise resolved'
}

asyncFunction();

// Error Handling with Async/Await
async function asyncFunction2() {
  try {
    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        reject("Promise rejected");
      }, 2000);
    });

    // The "await" keyword waits for the promise to be resolved
    let result = await promise;
    console.log(result);
  } catch (error) {
    // If the promise is rejected, the error can be caught and handled here
    console.log("Error: " + error); // 'Error: Promise rejected'
  }
}

asyncFunction2();

async function asyncFunction22() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
    }, 2000);
  });

  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
    }, 1000);
  });

  // The "await" keyword can be used multiple times in an async function
  try {
    let result2 = await promise2;
    console.log(result2); // 'Promise 2 resolved'

    let result1 = await promise1;
    console.log(result1); // 'Promise 1 resolved'

    let combinedPromise = await Promise.all([promise1, promise2])
    console.log(combinedPromise) // [ 'Promise 1 resolved', 'Promise 2 resolved' ]

  } catch (error) {
    console.log("Error:", error);
  }
}

asyncFunction22();
// where you put your console.log() , it matters




//--------------------------------------------------------------------------------------
// Handling Multiple Async Operations
async function asyncFunction3() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
    }, 2000);
  });

  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
    }, 1000);
  });

  // The "await" keyword can be used multiple times in an async function
  let result11 = await promise1;
  let result22 = await promise2;

  console.log(result11); // 'Promise 1 resolved'
  console.log(result22); // 'Promise 2 resolved'
}

asyncFunction3();

// Async/Await with Promise.all
async function asyncFunction4() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved");
    }, 2000);
  });

  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved");
    }, 1000);
  });

  // Promise.all can be used with async/await to wait for multiple promises
  let results = await Promise.all([promise1, promise2]);

  console.log(results); // ['Promise 1 resolved', 'Promise 2 resolved']
}

asyncFunction4();
