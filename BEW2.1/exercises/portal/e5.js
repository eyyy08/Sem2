function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("done"), ms)
  })
}

function randomMs() {
  return Math.floor(Math.random() * 1000) + 500
}

async function fetchA() {
  await delay(randomMs())
  return "A"
}

async function fetchB() {
  await delay(randomMs())
  return "B"
}

async function fetchC() {
  await delay(randomMs())
  return "C"
}

async function runSequential() {
  const a = await fetchA()
  const b = await fetchB()
  const c = await fetchC()
  return a + b + c
}

async function runParallel() {
  const [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()])
  return a + b + c
}

async function compare() {
  let start = Date.now()
  const seqResult = await runSequential()
  console.log("Sequential:", seqResult, Date.now() - start, "ms")

  start = Date.now()
  const parResult = await runParallel()
  console.log("Parallel:", parResult, Date.now() - start, "ms")
}

compare()