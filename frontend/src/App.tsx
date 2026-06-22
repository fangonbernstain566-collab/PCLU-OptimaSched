import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/Layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Schedules } from './pages/Schedules';
import { RoomMatrix } from './pages/Matrix/RoomMatrix';

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/schedules" element={<Schedules />} />
        {/* We will add the Matrix and MDM routes here later */}
      </Routes>
    </MainLayout>
  );
}

export default App;