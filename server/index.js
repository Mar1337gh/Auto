const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./models/User');
const Booking = require('./models/Booking');

const app = express();

const PORT = 9001;
const URLDB='mongodb://127.0.0.1:27017/';

app.use(cors({
    origin: 'http://localhost:3000'
}));

app.use(express.json());

// Регистрация
app.post('/registration', async (req, res) => {   

    try {

        const {
            login,
            password,
            fullName,
            phone,
            email
        } = req.body;

        if (!login || !password || !fullName || !phone || !email) {
            return res.status(400).json({
                message: 'Заполните все поля!'
            });
        }

        if (!/^[a-zA-Z0-9]{6,}$/.test(login)) {
            return res.status(400).json({
                message: 'Логин должен содержать минимум 6 латинских букв или цифр!'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Пароль должен содержать минимум 8 символов!'
            });
        }

        const candidate = await User.findOne({ login });

        if (candidate) {
            return res.status(400).json({
                message: 'Такой логин уже существует!'
            });
        }

        const existingEmail = await User.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({
                message: 'Такая электронная почта уже зарегистрирована!'
            });
        }

        const user = new User({
            login,
            password: hashPassword,
            fullName,
            phone,
            email
        });

        await user.save();

        res.json({
            message: 'Вы успешно зарегистрировались!'
        });

    } catch (e) {

        res.status(500).json({
            message: 'Ошибка регистрации!'
        });

    }

});

// Авторизация
app.post('/login', async (req, res) => {
    try {

        const { login, password } = req.body;

        const user = await User.findOne({ login });

        if (!user) {
            return res.status(400).json({
                message: 'Пользователь не найден!'
            });
        }

        if (user.password !== password) {
            return res.status(400).json({
                message: 'Неверный логин или пароль!'
            });
        }

        res.json({
            message: 'Вы успешно авторизованы!',
            token,
            user: {                                  
                id: user._id,    // Объект user сам по себе не выполняет авторизацию. Он передаёт React информацию о пользователе после успешной проверки логина и пароля.
                login: user.login,
                fullName: user.fullName,
                phone: user.phone,
                email: user.email
            }  
        });

    } catch (e) {

        res.status(500).json({
            message: 'Ошибка авторизации!'
        });

    }

});

// Заявка
app.post('/booking', async (req, res) => {
  try {
    const { car, date, payment, typeDeliver } = req.body;

    if (!car || !date || !payment || !typeDeliver) {
      return res.status(400).json({
        message: 'Заполните все поля!'
      });
    }

    const cars = [
      'Опель',
      'Тойота',
      'Рено',
      'Киа'
    ];

    const payments = [
      'Наличными',
      'Банковской картой',
      'Безналичный расчет'
    ];

    if (!cars.includes(car)) {
      return res.status(400).json({
        message: 'Выберите корректное помещение!'
      });
    }

    if (!payments.includes(payment)) {
      return res.status(400).json({
        message: 'Выберите корректный способ оплаты!'
      });
    }

    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(date)) { // Метод test() проверяет, соответствует ли переменная date этому шаблону.
      return res.status(400).json({
        message: 'Введите дату в формате ДД.ММ.ГГГГ!'
      });
    }

    const booking = new Booking({
      car,
      date,
      payment,
      typeDeliver
    });

    await booking.save();

    res.status(201).json({
      message: 'Заявка успешно отправлена!',
      data: booking // Означает: «Создай свойство data и положи в него значение переменной booking».
    });

  } catch (error) {
    res.status(500).json({
      message: 'Ошибка при создании заявки!'
    });
  }
}); 
// Получение всех заявок для администратора
app.get('/admin/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }); 

    res.json({
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      message: 'Ошибка получения заявок'
    });
  }
});
// Запуск сервера
const start = async () => {

    try {

        await mongoose.connect(URLDB);

        console.log('Подключение к MongoDB успешно!');

        app.listen(PORT, () => {console.log(`Сервер запущен на порте ${PORT}`);
        });

    } catch (e) {

        console.log('Ошибка запуска сервера:', e);

    }

};
start();

