import "./App.css";
import Page from "./Page";
import Profile from "./Profile";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Page />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;
