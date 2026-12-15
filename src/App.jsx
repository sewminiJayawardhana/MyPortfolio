import "./App.css";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/header/Header';
import Home from './components/home/Home';
import Skills from './components/skills/Skills';
import Services from './components/servicess/Services';
import Work from './components/work/Work';
import Qualification from './components/qualification/Qualification';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import AnimCursor from './components/animCursor/AnimCursor';
import BackgroundDroplets from './components/background/BackgroundDroplets';

const App = () => {

    return (
        <>
            <BackgroundDroplets/>
            <AnimCursor/>
            <Header/>
            <main className='main'>
                
                <Home/>
                <Qualification/>
                <Skills/>
                <Services/>
                <Work/>
                <Contact/>
                <Footer/>
            </main>
            <ToastContainer position="top-right" theme="colored" autoClose={3000} closeOnClick pauseOnHover/>
        </>
    )
}

export default App