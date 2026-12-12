import React, { useState } from 'react';

function Registration({ setPage }) {

    const [message, setMessage] = useState('');

    async function Reg(e) {

        e.preventDefault();

        setMessage('');

        // Получаем значения полей
        const fullName = document.getElementById('fullName').value;
        const login = document.getElementById('login').value;
        const password = document.getElementById('password').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;

        // Проверка логина
        if (!/^{6,}$/.test(login)) {
            setMessage('Логин должен содержать минимум 6 букв или цифр!');
            return;
        }

        // Проверка пароля
        if (password.length < 8) {
            setMessage('Пароль должен содержать минимум 8 символов!');
            return;
        }

        // Создаём объект с данными
        const form = {
            fullName,
            login,
            password,
            phone,
            email
        };

        try {

            const response = await fetch(
                'http://localhost:9001/registration',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(form)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setMessage('Регистрация прошла успешно!');

            setTimeout(() => {
                setPage('Login');
            }, 1000);

        } catch (error) {

            setMessage(error.message);

        }

    }

    return (

        <div className="auth-container">

            <form className="auth-form" onSubmit={Reg}>

                <h2>Регистрация</h2>

                <p>Создайте аккаунт на АвтоЗаказ</p>

                <input
                    id="fullName"
                    placeholder="ФИО"
                    required
                />

                <input
                    id="login"
                    placeholder="Логин"
                    required
                />

                <input
                    id="password"
                    type="password"
                    placeholder="Пароль"
                    required
                />

                <input
                    id="phone"
                    type="tel"
                    placeholder="Номер телефона"
                    required
                />

                <input
                    id="email"
                    type="email"
                    placeholder="Электронная почта"
                    required
                />

                {message && (
                    <p className="auth-message">
                        {message}
                    </p>
                )}

                <button type="submit">
                    Зарегистрироваться
                </button>

                <p>
                    Уже зарегистрированы?
                    <span onClick={() => setPage('Login')}>
                    Войти
                    </span>
                </p>

            </form>

        </div>

    );

}

export default Registration;
