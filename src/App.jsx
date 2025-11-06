import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Menu from "./components/Menu";
import { BrowserRouter, Routes, Route } from "react-router";
import User from "./pages/User";
import Sleep from "./pages/Sleep";
import Heart_Rate from "./pages/HeartRate";
import Activity from "./pages/Activity";
import Activity_Type from "./pages/ActivityType";

function App() {
  return (
    <div className="App-content">
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/User" element={<User />} />
          <Route path="/Sleep" element={<Sleep />} />
          <Route path="/Heart_Rate" element={<Heart_Rate />} />
          <Route path="/Activity" element={<Activity />} />
          <Route path="/Activity_Type" element={<Activity_Type />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
