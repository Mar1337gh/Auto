import './Main.css';
import '../components/Slider';

function Main({setPage}) {

    const cars = [

       {classCar: 'эконом',
        typeCarcase: 'седан'},

        {classCar: 'комфорт',
        typeCarcase: 'хэтчбек'},

        {classCar: 'бизнес',
        typeCarcase: 'кроссовер'},

        {classCar: 'бизнес',
        typeCarcase: 'минивэн'}
    ]

  return (
   <div className="Main">

      <Slider />

      <section className="welcome">

        <h2>
        Выбор автомобиля
        </h2>

        <button onClick={() => setPage('Booking')}>
          Выбрать автомобиль
        </button>

      </section>


      <div className="cars">

        {cars.map((car, index) => (

          <div className="car" key={index}>

            <h3>{car.classCar}</h3>

            <p>{car.typeCarcase}</p>

            <button onClick={() => setPage('Booking')}>
              Преобрести автомобиль
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Main;
