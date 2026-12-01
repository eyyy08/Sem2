function step1() {
  return Promise.resolve(1)
}

function step2(value) {
  return Promise.resolve(value + 2)
}

function step3(value) {
  return Promise.resolve(value * 3)
}

step1()
  .then(step2)
  .then(step3)
  .then((result) => {
    console.log(result)
  })