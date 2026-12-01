function maybeFail(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error("failed"))
    } else {
      resolve("ok")
    }
  })
}

maybeFail(true)
  .then((value) => {
    console.log(value)
  })
  .catch((error) => {
    console.log(error.message)
  })