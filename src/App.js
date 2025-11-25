import React, { useState, useEffect } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  useEffect(() => {
    if (password.length === 0) {
      setStrength("");
    } else if (password.length < 4) {
      setStrength("Weak");
    } else if (password.length < 8) {
      setStrength("Medium");
    } else {
      setStrength("Strong");
    }
  }, [password]);
  return (
    <div
      style={{
      
        textAlign: "center",
        marginTop: "100px",
        fontSize: "40px"
      }}
    >
      <h1>Password Checker</h1>

      <input
        type="password"
        placeholder="Enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />

     <h5> <p>Your password strength is: {strength}</p></h5>
    </div>
  );
}

export default App;

/*import React from "react";

function App() {
  return(
    <div style ={{ textAlign: "center",marginTop:"100px",fontSize:"40px"}}>
      <h1> Live Clock</h1>
      <p>{new Date ().toDateString()}</p>
      <button onclick ={() => alert("Live Clock App")} class ="h">About</button>
      
    </div>
  );
}
export default App;*/

/*import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontSize: "40px" }}>
      <h1> Live Clock</h1>
      <p>{time.toLocaleTimeString()}</p>
      <button onClick={() => alert("Live Clock App")} class="h">About</button>
       
      
    </div>
  );
}

export default App;*/