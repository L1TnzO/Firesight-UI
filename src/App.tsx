import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import MapPage from './pages/MapPage';
import TablePage from './pages/TablePage';
import AnalyticsPage from './pages/AnalyticsPage';
import IncidentFormPage from './pages/IncidentFormPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/map" />} />
        <Route path="map" element={<MapPage />} />
        <Route path="table" element={<TablePage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="create-incident" element={<IncidentFormPage />} />
      </Route>
    </Routes>
  );
}

export default App;
