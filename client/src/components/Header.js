import './Header.css';

function Header({setPage, user}) {
  return (
    <div className="Header">
         <nav>
        <button onClick={() => setPage('Main')}>Главная</button>
        <button onClick={() => setPage('Booking')}>Бронирование</button>
        <button onClick={() => setPage('PersonalAccount')}>Личный кабинет</button>
        <button onClick={() => setPage('Login')}>
          {user ? 'Профиль' : 'Войти'}
        </button>
      </nav>

    </div>
  );
}

export default Header;
