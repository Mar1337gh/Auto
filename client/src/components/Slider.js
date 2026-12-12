import './Slider.css';


function Slider({setPage}) {
      const images = [
 '/images/36ce055df3550b8f0681fddd76db9eefe42c8d4d.jpg',  '/images/36ce055df3550b8f0681fddd76db9eefe42c8d4d.jpg', '/images/9120oors9glohlbfwd3gcryy78j6fcvn.jpg', '/images/19586img1.jpg',
  ]; 
const [index, setIndex] = useState(0);

  useEffect(() => { 
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval); 

  }, []); 

  function next() {
    setIndex((index + 1) % images.length);
  }

  function prev() {
    setIndex((index - 1 + images.length) % images.length); 
  }

  return (
    <div className="Slider">

      <img src={images[index]} alt="Банкетный зал" /> // images[index] — берёт изображение из массива по указанному номеру. Важно: в src указываем путь от папки public, а не public/images. '/images/hall1.jpg'

      <button className="prev" onClick={prev}>
        Предыдущее
      </button>

      <button className="next" onClick={next}>
        Следущее
      </button>

      </div>

  );
}
export default Slider;
