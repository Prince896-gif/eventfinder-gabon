import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import DashboardAdmin from './pages/DashboardAdmin.jsx';
import DashboardOrganizer from './pages/DashboardOrganizer.jsx';
import DashboardUser from './pages/DashboardUser.jsx';
import EventDetails from './pages/EventDetails.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/admin" element={
          <ProtectedRoute roles={['admin']}><DashboardAdmin /></ProtectedRoute>
        } />
        <Route path="/organizer" element={
          <ProtectedRoute roles={['organizer']}><DashboardOrganizer /></ProtectedRoute>
        } />
        <Route path="/user" element={
          <ProtectedRoute roles={['user']}><DashboardUser /></ProtectedRoute>
        } />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;