import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';
import Login from './components/Login';
import Registration from './views/Header';
import PersonalAccount from './views/PersonalAccount';
import AdminPanel from './views/AdminPanel';
import Booking from './views/Booking';


function App() {

const [page, setPage] = useState('Main')
const [user, setUser] = useState(null)

const pages = {
  Main: <Main setPage={setPage}/>,
  Booking: <Booking setPage={setPage}/>,
  AdminPanel: <AdminPanel />,
  PersonalAccount: <PersonalAccount setPage={setPage}/>,
  Registration: <Registration setPage={setPage}/>,
  Login: <Login setPage={setPage} />
}

  return (
    <div className="App">
    <Header setPage={setPage} user={user}/>
    <Main> {pages[page]} </Main>
    <Footer setPage={setPage}/>
    </div>
  );
}

export default App;
