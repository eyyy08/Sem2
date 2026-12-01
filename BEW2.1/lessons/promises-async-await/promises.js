const promise = new Promise((resolve, reject) => {
  // Simulating asynchronous operation using setTimeout
  setTimeout(() => {
    resolve("Promise is resolved!");
  }, 2000);
});

console.log(promise); // Promise {<pending>}

// You need to use soemthing called Then and Catch
promise
  .then((value) => console.log(value)) // 'Promise is resolved!'
  .catch((error) => console.log("Error:", error));

// if reject?
const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Promise is rejected!");
  }, 2000);
});

promise2
  .then((value) => console.log(value))
  .catch((error) => console.log("Error:", error)) // 'Error: Promise is rejected!'
  .finally(() => console.log("Promise settled!"));
// can put an argument in .finally, the value will always be undefined

const promise3 = new Promise((resolve, reject) => {
  // Simulating asynchronous operation using setTimeout
  setTimeout(() => {
    let age = 15;
    if (age < 21) {
      reject("You may not enter the bar");
    } else {
      resolve("You may enter the bar");
    }
  }, 2000);
});

promise3
  .then((value) => console.log(value)) // You may enter the bar
  .catch((error) => console.log("Error:", error)); // Error: You may not enter the bar

// Promise Chaining
const promise4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1)
    // reject("I just want to simulate an error with Promise Chaining");
  }, 1000);
});

promise4
  .then((value) => {
    console.log(value); // 1
    return value + 1; // Pass the updated value to the next then
  })
  .then((value) => {
    console.log(value); // 2
    // Error Propagation - to spread, multiply, or transit something
    // meaning you are transmitting an error mid-way
    throw new Error("Error in the second promise") // use throw to directly jump into .catch
    return value + 1;
  })
  .then((value) => {
    console.log(value); // 3
  })
  .catch((error) => console.log("Error:", error)) // if reject() is called, it will jump here
  .finally(() => console.log("Clean-UP actions")); // whether you have error or not, .finally always run




// Promise API (Promise.all)
const promise11 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Promise 1 completed');
    }, 2000);
});

const promise22 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Promise 2 completed');
        // reject('Promise 2 failed');
    }, 1000);
});

Promise.all([promise11, promise22])
    .then(values => console.log(values)) // ['Promise 1 completed', 'Promise 2 completed']
    .catch(error => console.log('Error:', error)); // // 'Error: Promise 2 failed'
    // anyone of Promise failed, will directly jump to catch
    // all Promise successful baru run .then