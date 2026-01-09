import Nav from './component/nav';
import { Route, Routes } from 'react-router-dom';
import Home from './component/Home';
import ContactUs from './component/ContactUs';
import Footer from './component/Footer';
import Payment from './component/Payment';
import About from './About';
import Cart from './component/cart';
import Auth from './component/Auth';
import Database from './component/Database';
                                      
const App = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
            <Route path='/ContactUs' element={<ContactUs/>} />
            <Route path='/payment' element={<Payment />} />
             <Route path='/About' element={<About/>} />
              <Route path="/database" element={<Database />} />
               <Route path="/auth" element={<Auth />} />
      </Routes>
      
      <Footer/>
    </>
  );
};

export default App;
