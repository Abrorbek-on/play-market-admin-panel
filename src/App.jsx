import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";

import TopGames from "./pages/Game/TopGames";
import LastGames from "./pages/Game/LastGames";
import AppGames from "./pages/Game/AppGames";
import TopApps from "./pages/Apps/TopApps";
import NewApps from "./pages/Apps/NewApps";
import LastApps from "./pages/Apps/LastApps";


function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 bg-gray-100 p-6">
          <Routes>
            <Route path="/games/top" element={<TopGames />} />
            <Route path="/games/new" element={<AppGames />} />
            <Route path="/games/last" element={<LastGames />} />



            <Route path="/apps/top" element={<TopApps />} />
            <Route path="/apps/new" element={<NewApps />} />
            <Route path="/apps/last" element={<LastApps />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
