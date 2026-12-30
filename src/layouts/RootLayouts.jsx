import { Link, Outlet } from 'react-router-dom';
import './RootLayouts.css';
export default function RootLayouts() {
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo">
          Market
        </Link>

        <nav className="nav">
          <Link to="/">Каталог</Link>
          <Link to="/favorites">Избранное</Link>
          <Link to="/products/create">Добавить товар</Link>
          <Link to="/cart">Корзина</Link>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Market</p>
      </footer>
    </div>
  );
}
