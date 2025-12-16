import { useState } from "react";
import Login from "./components/Login";
import Chat from "./components/Chat";
import "./App.css";


function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app-container">
      {user ? <Chat user={user} /> : <Login setUser={setUser} />}
    </div>
  );
}


export default App;
