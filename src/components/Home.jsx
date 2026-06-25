import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen bg-[#0B0F1A] overflow-hidden"
    >
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px]" />
      <div className="relative z-10 flex mt-25 px-45">
        {/* left side */}
        <div className=" lg:flex w-3/5 flex-col gap-8 justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hi, I'm Santhosh
          </h1>
          <h1 className="text-2xl md:text-4xl font-bold font-sora bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
            Full Stack Developer (MERN)
          </h1>
          <h1 className="text-shadow-xl-amber-600 text-xl md:text-2xl max-w-160 font-sora text-gray-400">
            I build responsive and scalable web applications using React,
            Next.js, Node.js, Express, and MongoDB.
          </h1>
          <div className="flex flex-wrap gap-8 *:shadow-lg *:hover:text-amber-300 *:hover:bg-blue-400 *:rounded-4xl *:text-center *:text-amber-50 *:bg-blue-500 *:py-3.5 *:px-5 *:cursor-pointer *:font-semibold">
            <motion.a
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              href="#projects"
              className=""
            >
              View Projects
            </motion.a>
            <motion.a
              initial={{ opacity: 1, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              href="/Santhosh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </motion.a>
          </div>
        </div>
        {/* right side */}
      <div className="flex justify-center h-100 w-100">
        <img src="/santhosh.png" alt="Santhosh" className="w-full h-full object-cover rounded-full border-4 border-amber-400" />
      </div>
      </div>
    </motion.div>

  );
};
export default Home;
