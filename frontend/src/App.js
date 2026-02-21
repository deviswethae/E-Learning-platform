import { useSelector } from "react-redux";
import AllRoute from "./routes/AllRoute";
import Navbar from "./components/UserComponents/UserNavbar";

import { useState } from "react";

function App() {
  const userStore = useSelector((store) => store.UserReducer);
  const isAuthenticated = !!userStore?.role;
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="App">
      {(userStore?.role === "admin" || userStore?.role === "teacher") && <Navbar />}
      <AllRoute setShowChat={setShowChat} /> {/* ✅ Pass setShowChat to AllRoute */}
      
    </div>
  );
}

export default App;
