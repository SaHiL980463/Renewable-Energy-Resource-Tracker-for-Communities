import { Outlet, Link, useLocation } from 'react-router-dom';
import { Zap, LayoutDashboard, FolderKanban, LogOut } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="nav-brand animate-fade-in">
            <Zap className="icon" size={28} />
            EcoTracker
          </Link>
          <div className="nav-links animate-fade-in delay-100">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              <LayoutDashboard size={20} style={{marginRight: '6px', verticalAlign: 'middle'}}/>
              Dashboard
            </Link>
            <Link to="/projects" className={`nav-link ${isActive('/projects')}`}>
              <FolderKanban size={20} style={{marginRight: '6px', verticalAlign: 'middle'}}/>
              Projects
            </Link>
            <Link to="/auth" className="btn btn-secondary" style={{padding: '8px 16px', fontSize: '0.9rem'}}>
              <LogOut size={16} /> Sign Out
            </Link>
          </div>
        </div>
      </nav>
      <main className="page-wrapper">
        <Outlet />
      </main>
    </>
  );
}
