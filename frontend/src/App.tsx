import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CustomerList from './pages/CustomerList';
import PetList from './pages/PetList';
import AppointmentList from './pages/AppointmentList';
import CouponList from './pages/CouponList';
import NotificationList from './pages/NotificationList';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/pets" element={<PetList />} />
            <Route path="/appointments" element={<AppointmentList />} />
            <Route path="/coupons" element={<CouponList />} />
            <Route path="/notifications" element={<NotificationList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
