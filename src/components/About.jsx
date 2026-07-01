import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="min-h-dvh text-center flex flex-col items-center mt-10"
    >
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px]" />
      <h1 className="text-shadow-xl-amber-600 text-4xl font-semibold max-w-300 font-sora text-blue-400">
        About Me
      </h1>
      <div className="shadow-xl mt-15 md:mx-15 lg:mx-0 max-w-260 p-4">
        <h1 className="text-lg md:text-xl lg:text-3xl font-sora text-gray-300">
          I am a Full Stack Developer specializing in the MERN stack, with
          hands-on experience in building responsive and scalable web
          applications. I enjoy transforming ideas into functional products and
          have worked on projects involving authentication systems, RESTful
          APIs, database integration, and modern frontend development using
          React. I am passionate about continuous learning, writing clean and
          maintainable code, and solving real-world problems through technology.
          Currently, I am seeking opportunities to contribute to innovative
          teams while further developing my technical expertise as a software
          engineer.
        </h1>
      </div>
    </motion.div>
  );
}
