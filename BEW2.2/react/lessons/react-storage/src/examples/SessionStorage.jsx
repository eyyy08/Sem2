const sessionStorageExample = () => {

  const fruitsArray = ["Apple", "Banana", "Coffee"]

  // Set item in local storage
  sessionStorage.setItem("username", "JohnDoe");
  sessionStorage.setItem("age", 55) // Number
  sessionStorage.setItem("isMalaysian", true) // Boolean
  sessionStorage.setItem('fruits', JSON.stringify(fruitsArray))

  // Try to get a non-existant item
  const nonExistentItem = sessionStorage.getItem("nonExistentKey");

  sessionStorage.removeItem('username') // Remove from local storage

  sessionStorage.clear()

  // Get item from local storage
  const username = sessionStorage.getItem("username"); // string
  console.log(username)

  const age = sessionStorage.getItem('age') // string
  const isMalaysian = sessionStorage.getItem('isMalaysian') // string
  const storedFruits = sessionStorage.getItem("fruits")

  const convertedIntoArrayFruits = JSON.parse(storedFruits)
  console.log(storedFruits)
  console.log(convertedIntoArrayFruits)

  if(username == null){
    // Logic goes here if user is not logged in
  }

  console.log(age + 30)
  console.log(typeof(isMalaysian))

  return (
    // <div>
    //   <p>Username: {username}</p>
    //   <p>Age: {age}</p>
    //   <p>isMalaysian: {isMalaysian}</p>
    //   <p>Non Existent Item: {nonExistentItem}</p>
    // </div>

    <div>
        <ul>
            {convertedIntoArrayFruits.map((fruit, index) => (
                <li key={index}> {fruit}</li>
            ))}
        </ul>
    </div>
    // make it become array
  );
};

export default sessionStorageExample;
