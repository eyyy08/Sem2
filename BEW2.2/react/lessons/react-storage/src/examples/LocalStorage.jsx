const LocalStorageExample = () => {

  const fruitsArray = ["Apple", "Banana", "Coffee"]

  // Set item in local storage
  localStorage.setItem("username", "JohnDoe");
  localStorage.setItem("age", 55) // Number
  localStorage.setItem("isMalaysian", true) // Boolean
  localStorage.setItem('fruits', JSON.stringify(fruitsArray))

  // Try to get a non-existant item
  const nonExistentItem = localStorage.getItem("nonExistentKey");

  localStorage.removeItem('username') // Remove from local storage

  localStorage.clear()

  // Get item from local storage
  const username = localStorage.getItem("username"); // string
  console.log(username)

  const age = localStorage.getItem('age') // string
  const isMalaysian = localStorage.getItem('isMalaysian') // string
  const storedFruits = localStorage.getItem("fruits")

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

export default LocalStorageExample;
