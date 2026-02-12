import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const profiles = [
    {
      id: 1,
      name: "Chaitra",
      role: "Frontend Developer",
      description: "Passionate about building UI with React."
    },
    {
      id: 2,
      name: "Prajwal",
      role: "Backend Developer",
      description: "Loves working with Node.js and APIs."
    },
    {
      id: 3,
      name: "Deekshith",
      role: "Full Stack Developer",
      description: "Enjoys solving real-world problems."
    }
  ];

  return (
    <div className="app">
      <h1>Profile Card System</h1>

      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;
