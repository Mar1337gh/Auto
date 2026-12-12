import React, { useState } from 'react';

function Login({ setPage, setUser }) {

    const [message, setMessage] = useState('');

    async function Auth(e) {

        e.preventDefault();

        setMessage('');

        // Получаем значения полей
        const login = document.getElementById('login').value;
        const password = document.getElementById('password').value;

        try {

            const response = await fetch(
                'http://localhost:9001/login',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({
                        login,
                        password
                    })
                }
            );

            const result = await response.json();

            localStorage.setItem('user', JSON.stringify(result.user));

            setUser(result.user);

            setMessage('Вы успешно авторизованы!');

            setTimeout(() => {
                setPage('PersonalAccount');
            }, 700);

        } catch (error) {

            setMessage(error.message);
        }
    }
    return (

        <div className="auth-container">

            <form className="auth-form" onSubmit={Auth}>

                <h2>Вход в аккаунт</h2>

                <p>Рады видеть вас на АвтоЗаказ!</p>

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


                <button type="submit">
                    Войти
                </button>

                <p>
                    Ещё не зарегистрированы?
                    <span onClick={() => setPage('Registration')}>
                        {' '}Регистрация
                    </span>
                </p>

            </form>

        </div>
    );
}
export default Login;
