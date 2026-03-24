import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
import Navbar from "./components/Section1/Navbar";

const App = () => {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color:'red',
      tag: "Busy",
    },
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww",
      intro: "",
       color:'blue',
      tag: "Unsatisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1544168190-79c17527004f?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
       color:'green',
      tag: "Working",
    },
    {
      img: "https://images.unsplash.com/photo-1741675121621-df90e3195f9d?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
       color:'yellow',
      tag: "Not-Working",
    },
  ];

  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  );
};

export default App;
