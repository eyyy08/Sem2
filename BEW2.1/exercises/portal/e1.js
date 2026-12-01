function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("done")
    }, ms)
  })
}

delay(2000).then((value) => {
  console.log(value)
});