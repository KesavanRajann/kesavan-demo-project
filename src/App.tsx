import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AcPage from './pages/AcPage/AcPage';
import Dashboard from './pages/Dashboard/Dashboard';
import FansPage from './pages/FansPage/FansPage';
import MixersPage from './pages/MixersPage/MixersPage';
import WashingMachinesPage from './pages/WashingMachinesPage/WashingMachinesPage';
import MainLayout from './layouts/Mainlayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* MainLayout wraps all sub-routes */}
        <Route path="/" element={<MainLayout />}>

          <Route index element={<Dashboard />} />
          <Route path="fans" element={<FansPage />} />
          <Route path="ac" element={<AcPage />} />
          <Route path="mixers" element={<MixersPage />} />
          <Route path="washing-machines" element={<WashingMachinesPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;