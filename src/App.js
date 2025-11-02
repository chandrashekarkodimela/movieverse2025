import React from "react";
import Student from "./components/Student";
import FormDemo2 from "./components/FormDemo2";
import Manage from "./components/State-lifting(To-Do list)/Manage";
import A from "./components/Context-Demo/A";
import MoviePlatform from "./movie/MoviePlatform";
function App() {

  const emp = [
    { id: 101, name: 'Alice Johnson', position: 'Software Engineer' },
    { id: 102, name: 'Bob Williams', position: 'Product Manager' },
    { id: 103, name: 'Charlie Davis', position: 'UI/UX Designer' },
    { id: 104, name: 'Dana Evans', position: 'Marketing Specialist' },
  ];

  // function test(){
  //   alert("Button clicked!");
  // }


  return (
      <MoviePlatform />
  );
}

export default App;
