import React, { useState } from 'react';
import './Booking.css';

function Booking() {

    const [message, setMessage] = useState('');

    async function CreateBooking(e) {

        e.preventDefault();
        setMessage('');

        const room = document.getElementById('car').value;
        const date = document.getElementById('date').value;
        const payment = document.getElementById('payment').value;
        const typeDeliver = document.getElementById('typeDeliver').value;
   
        // Проверка формата даты
        if (!/^\d{2}\.\d{2}\.\d{4}$/.test(date)) {
            setMessage('Введите дату в формате ДД.ММ.ГГГГ!');
            return;
        }

        try {

            const response = await fetch('http://localhost:9001/booking', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    room: room,
                    date: date,
                    payment: payment,
                    typeDeliver: typeDeliver
                })
            });

            const result = await response.json();

            setMessage(result.message);
            }

         catch (error) {

            setMessage(error.message);

        }
    }

    return (
        <div className="booking-container">

            <form className="booking-form" onSubmit={CreateBooking}>

                <h2>Бронирование автомобиля</h2>

                <p>Выберите автомобиль</p>

                <label>Тип автомобиля</label> 
                <select id="car" required> 
                    <option value="">Выберите автомобиль</option> 
                    <option value="Опель">Опель</option> 
                    <option value="Тойота">Тойота</option>
                    <option value="Рено">Рено</option>
                    <option value="Киа">Киа</option>
                </select>

                <label>Дата заказа</label>

                <input
                    id="date"
                    type="text"
                    placeholder="ДД.ММ.ГГГГ"
                    maxLength="10"
                    required
                />

                <label>Способ оплаты</label>

                <select id="payment" required>
                    <option value="">Выберите способ оплаты</option>
                    <option value="Наличными">Наличными</option>
                    <option value="Банковской картой">Банковской картой</option>
                    <option value="Безналичный расчет">Безналичный расчет</option>
                </select>

                <button type="submit">
                    Отправить заявку
                </button>

            </form>

        </div>
    );
}

export default Booking;
