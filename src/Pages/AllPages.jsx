import Home from '../components/Home.jsx';
import Navbar from '../components/Navbar.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';

const AllPages = () => (
    <main > 
      <section id="home" className='scroll-mt-25'><Home /></section>
      <section id="about" className='scroll-mt-25'><About /></section>
      <section id="skills" className='scroll-mt-25'><Skills /></section>
      <section id="projects" className='scroll-mt-25'><Projects /></section>
      <section id="contact" className='scroll-mt-25'><Contact /></section>
    </main>
)
export default AllPages