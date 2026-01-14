
// Import useState hook from React
// useState is used to store data that can change

import { useState, useEffect } from "react";
import "./App.css";

// App is a React component
// A component is just a JavaScript function that returns UI

function App() {

  // State variable for Name
  // name = current value
  // setName = function to update name

  const [name, setName] = useState("");

   // State variable for Email
  const [email, setEmail] = useState("");

  // State variable for Course
  const [course, setCourse] = useState("");

  // useEffect #1
  // Runs ONLY ONCE when the component loads
  useEffect(() => {
    console.log("Page loaded");
  }, []);

  // useEffect #2
  // Runs whenever name changes
  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  // useEffect #3
  // Runs whenever email changes
  useEffect(() => {
    console.log("Email changed:", email);
  }, [email]);

  // useEffect #4
  // Runs whenever course changes
  useEffect(() => {
    console.log("Course changed:", course);
  }, [course]);


  // This function runs when Submit button is clicked
  const handleSubmit = () => {
    alert(
      "Name: " + name +
      "\nEmail: " + email +
      "\nCourse: " + course
    );
  };

  // JSX returned by this component
  // JSX looks like HTML but is actually JavaScript
  
  return (
    <div className="App">
      
      <h2>Student Registration</h2>

      <label>Name</label>

      {/* 
        Controlled input:
        value comes from state (name)
        onChange updates the state when user types
      */}

      <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      />

     <label>Email</label>
     <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      />
     <label>Course</label>
      <input
      type="text"
      value={course}
      onChange={(e) => setCourse(e.target.value)}
      />
    <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
export default App;

// import UseStateCounter from "./UseStateCounter";
// import UseEffectCounter from "./UseEffectCounter";

// function App() {
//   return (
//     <div>
//       <h2>Counter Comparison</h2>

//        <UseStateCounter />  

//       <hr />

//       {  <UseEffectCounter />  }
//     </div>
//   );
// }

// export default App;
