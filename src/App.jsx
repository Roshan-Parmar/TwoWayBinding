import nanoId from "nano-id";
import { useState } from "react";

const App = () => {
  const [book, setbook] = useState({
    id: 1,
    title: "A nine day wondor",
    iscompleted: false,
  });
  
  const [check, setcheck] = useState(true);
  const [title, settitle] = useState("");
  const [gender, setgender] = useState("male");
  const [city, setcity] = useState("ujjain");

  return (
    <>
      <input
        type="text"
        value={title}
        onChange={(e) => {
          settitle(e.target.value);
        }}
      />

      <input
        type="checkbox"
        checked={check}
        onChange={(e) => {
          setcheck(e.target.checked);
        }}
      />

      <input
        type="radio"
        value="male"
        onChange={(e) => setgender(e.target.value)}
        checked = {gender == "male" && true}
      />male

      <input
        type="radio"
        value="female"
        onChange={(e) => setgender(e.target.value)}
        checked = {gender == "female" && true}
      />female
      
      <select value={city} onChange={(e)=> setcity(e.target.value)}>
        <option value="indore">Indore</option>
        <option value="bhopal">Bhopal</option>
        <option value="ujjain">Ujjain</option>
        <option value="jabalpur">Jabalpur</option> 
      </select>
    </>
  );
};

export default App;