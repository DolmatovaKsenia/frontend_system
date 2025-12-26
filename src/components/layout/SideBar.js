import NavLink from '../common/NavLink';
import './SideBar.css'

function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h3>Configuration System</h3>
      </div>
      <ul className="sidebar-nav">
        <li className='nav-item'>
          <NavLink to="/">
            Main page
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/processes">
            Flink Processes
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/config">
            Configuration creation
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;