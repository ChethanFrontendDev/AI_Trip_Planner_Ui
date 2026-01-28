import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import Homepage from "./pages/Homepage";
import LeftSidebar from "./components/LeftSidebar";
import Searchpage from "./pages/SearchPage";
import History from "./pages/History";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LeftSidebar />}>
          <Route index element={<Homepage />} />
          <Route path="search" element={<Searchpage />} />
          <Route path="history" element={<History />} />
        </Route>
      </Routes> 
    </Router>
  );
}

export default App;
