import {motion} from "framer-motion"
import { useState, useEffect } from "react";
import { FiMenu } from "react-icons/fi";
import { BsLinkedin } from "react-icons/bs";
import { IoLogoGithub } from "react-icons/io5";

const Navbar= () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav initial={{opacity: 0, y: -20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: 0.3}} transition={{duration: 0.8}} 
        className="hidden md:flex fixed top-4 md:left-10 md:right-19 lg:left-25 lg:right-25 w-auto z-50 border border-gray-500 rounded-4xl shadow-xl h-16 bg-slate-900/20 backdrop-blur-sm items-center justify-between md:px-10 lg:px-20">
        <a href="/home" className="hover:text-amber-300 cursor-pointer hover:scale-95 text-gray-100 font-medium font-sans md:text-xl lg:text-2xl text-shadow-lg/20 px-4 py-1 rounded-4xl " >Santhu.dev</a>
        <div className=' *:hover:text-amber-300 *:text-shadow-lg/30 text-stone-50 flex md:gap-5 lg:gap-10'>
            <a href="#home" className={active === "home" ? "text-amber-500" : ""}>Home</a>
            <a href="#about" className={active === "about" ? "text-amber-500" : ""}>About</a>
            <a href="#skills" className={active === "skills" ? "text-amber-500" : ""}>Skills</a>
            <a href="#projects" className={active === "projects" ? "text-amber-500" : ""}>Projects</a>
            <a href="#contact" className={active === "contact" ? "text-amber-500" : ""}>Contact</a>
        </div>
        <div className="flex flex-row gap-3 items-center">
          <a href="https://www.linkedin.com/in/santhosh-chinnolla-3ab75223b/" className="hover:text-amber-300 text-shadow-lg/30 text-stone-50"><BsLinkedin /></a>
          <a href="https://github.com/santhosh604/" className="hover:text-amber-300 text-shadow-lg/30 text-stone-50"><IoLogoGithub size={22}/></a>
        </div>
      </motion.nav>
      <div className="fixed top-4 left-0 right-0 z-50 px-4 md:hidden">
  <div className="relative border border-gray-500 rounded-4xl h-16 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between px-6">
    
    <a href="#home" className="text-xl text-amber-50">
      Santhu.dev
    </a>

    <button onClick={() => setOpen(!open)}>
      <FiMenu size={28} className="text-amber-50" />
    </button>

    {open && (
    <div
      className="
        absolute
        right-10
        top-20
        w-48
        rounded-2xl
        bg-slate-900/90
        backdrop-blur-xl
        border border-white/10
        p-4
        flex flex-col
        gap-4
        text-white
      "
    >
      <a href="#home" onClick={() => setOpen(false)} className={active === "home" ? "text-amber-500" : ""}>Home</a>
      <a href="#about" onClick={() => setOpen(false)} className={active === "about" ? "text-amber-500" : ""}>About</a>
      <a href="#skills" onClick={() => setOpen(false)} className={active === "skills" ? "text-amber-500" : ""}>Skills</a>
      <a href="#projects" onClick={() => setOpen(false)} className={active === "projects" ? "text-amber-500" : ""}>Projects</a>
      <a href="#contact" onClick={() => setOpen(false)} className={active === "contact" ? "text-amber-500" : ""}>Contact</a>
    </div>
  )}
  </div>
</div>
    </>
  )
}

export default Navbar;
