import { Link, useLocation } from 'react-router-dom';

function NavLink({ to, children, onClick }) {
  const isActive = useLocation().pathname === to;

  return (
    <Link 
      to={to} 
      className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export default NavLink;