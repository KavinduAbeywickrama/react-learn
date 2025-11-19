import { useLocation } from "react-router-dom";

export default function Profile() {
 const location = useLocation();
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f0f4f8",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0,1)",
        margin: "20px",
      }}
    >
        <h2 style={{color: "#2c3e50" }}>Profile Page</h2>
        <p style={{color:"#34495e"}}>Current Path: {location.pathname} </p>
        <p style={{color:"#34495e"}}>Welcome to the Profile Page !</p>
    </div>
  );
}
