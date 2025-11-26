import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './main.css';
import Home from './Home';
import Navbar from './components/Navigation/Navbar';
import ProjectsFinal from './projectFinal';
import projects from './projects.json';
import Resume from './resume';
import Contact from './Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home items={projects.slice(0, 0)} />} />
        <Route path='/projects' element={<ProjectsFinal />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/resume' element={<Resume />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;
