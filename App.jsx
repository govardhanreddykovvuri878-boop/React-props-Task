import React from "react";
import Child from "./Child";
import "./App.css"
function App() {
  return(
    <div>
      <h1>Employee List</h1>
      <Child name ="Govardhan Reddy"email = "gov@gmail.com"role = "Developer"/>
      <Child name ="Ganesh"email = "ganesh@gmail.com"role = "Tester"/>
      <Child name ="Raju Reddy"email = "raj@gmail.com"role = "HR"/>
      <Child name ="Aparna"email = "aparna12@gmail.com"role = "Manager"/>
      <Child name ="Harini Reddy"email = "harini34@gmail.com"role = "Designer"/>
      
          </div>
  );
}
export default App;