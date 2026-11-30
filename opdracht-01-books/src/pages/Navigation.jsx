import { Outlet, Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/about">Over ons</Link></li>
          </ul>
        </nav>
      </header>

      <Outlet />
    </>
  );
};

export default Navigation;