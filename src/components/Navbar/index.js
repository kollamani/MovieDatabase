import {Link} from 'react-router-dom'

import './index.css'

const Navbar = () => (
  <div className="nav-bar-card">
    <h1>movieDB</h1>

    <ul className="nav-category-items">
      <button type="button">
        <Link to="/">
          <li>Popular</li>
        </Link>
      </button>

      <button type="button">
        <Link to="/top-rated">
          <li>Top Rated</li>
        </Link>
      </button>
      <button type="button">
        <Link to="/upcoming">
          <li>Upcoming</li>
        </Link>
      </button>
    </ul>

    <div>
      <input type="serch" />
      <button type="button">Search</button>
    </div>
  </div>
)

export default Navbar
