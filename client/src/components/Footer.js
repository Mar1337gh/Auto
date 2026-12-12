function Footer({ setPage }) {
    return (
        <footer className="Footer">
           <p>© 2026 АвтоЗаказ</p>
            <p>
             Заказ автомобилией
            </p>
            <button onClick={() => setPage('Main')}>
                Главная
            </button>
        </footer>
    );
}    
export default Footer;
