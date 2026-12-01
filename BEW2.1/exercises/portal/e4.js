async function run() {
  try {
    const a = await step1()
    const b = await step2(a)
    const c = await step3(b)
    return c
  } catch (error) {
    console.log("Error:", error.message)
  }
}

run().then((result) => {
  console.log(result)
})