import React from 'react';
import './PersonalAccount.css';

function PersonalAccount({ user, setUser, setPage }) {

  const handleLogout = () => {

    localStorage.removeItem('user');

    setUser(null);
    setPage('Main');
  };

  return (
    <div className="account-container">
      <h2>Личный кабинет</h2>

      <div className="account-info">
        <h3>Мои данные</h3>

        <p>
          <strong>ФИО:</strong> {user?.fullName || 'Не указано'}
        </p>
        <p>
          <strong>Логин:</strong> {user?.login || 'Не указан'}
        </p>
        <p>
          <strong>Email:</strong> {user?.email || 'Не указан'}
        </p>
        <p>
          <strong>Телефон:</strong> {user?.phone || 'Не указан'}
        </p>
      </div>

      <div className="account-bookings">
        <h3>История бронирований</h3>

        <p>Здесь будут отображаться ваши бронирования.</p>

        <button onClick={() => setPage('Booking')}>
          Забронировать автомобиль
        </button>
      </div>

      <button className="logout-button" onClick={handleLogout}> Выйти из аккаунта</button>
</div> );  }  export default PersonalAccount;
