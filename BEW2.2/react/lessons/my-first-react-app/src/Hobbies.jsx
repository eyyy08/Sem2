const Hobbies = () => {
    const hobbies = ['Volleyball', 'Rock Climbling', 'Basketball', 'Hacking']
    //make it a list
    const hobbiesXML = (
        <ul>
            {
                hobbies.map((hobby, index) => <li key={index}>{hobby}</li>)
            }
        </ul>
        // use array.map can update automatically, remember to add 'key={index}' in <li>
    )
    return hobbiesXML
}

// noobway
// <ul>
//     <li>{hobbies[0]}</li>
//     <li>{hobbies[1]}</li>
//     <li>{hobbies[2]}</li>
// </ul>

export default Hobbies