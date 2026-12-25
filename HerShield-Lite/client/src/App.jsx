import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import CheckIn from './pages/CheckIn';
import History from './pages/History';

const links = [['/', '🏠 Dashboard'], ['/contacts', '👥 Contacts'], ['/check-in', '⏱️ Check-in'], ['/history', '📋 History']];

function Layout() {
  if (!localStorage.getItem('token')) return <Navigate to="/login" replace />;
  const logout = () => { localStorage.removeItem('token'); window.location.assign('/login'); };
  return (
    <div className="shell">
      <aside>
        <h2>🛡️ HerShield Lite</h2>
        <nav>{links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}</nav>
        <button className="ghost" onClick={logout}>Log out</button>
      </aside>
      <main>
        <Outlet />
        <p className="notice">HerShield Lite is a safety-assistance prototype, not an emergency service. SOS tries to email your contacts, but delivery is not guaranteed. In danger, call your local emergency number (112 in India).</p>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth key="login" />} />
      <Route path="/register" element={<Auth key="register" register />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/check-in" element={<CheckIn />} />
        <Route path="/history" element={<History />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}