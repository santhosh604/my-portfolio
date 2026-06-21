import {motion} from "framer-motion"

const Home = () => {
    return (
        <motion.div initial={{opacity: 0, y: -20}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}} className="h-dvh flex flex-col gap-10 pt-20 w-full text-center items-center" >
            <h1 className="p-2 text-2xl md:text-4xl shadow-sm font-bold font-sora bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Hi, I'm Santhosh</h1>
            <h1 className="text-2xl md:text-4xl font-bold font-sora bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">Full Stack Developer (MERN)</h1>
            <h1 className="text-shadow-xl-amber-600 text-xl md:text-2xl max-w-200 font-sora text-gray-400">I build responsive and scalable web applications using React, Next.js, Node.js, Express, and MongoDB.</h1>
            <motion.div initial={{opacity: 1, y: 60}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}} className="flex flex-wrap justify-center gap-8 *:shadow-lg *:hover:text-amber-300 *:hover:bg-blue-400 *:rounded-4xl *:text-center *:text-amber-50 *:bg-blue-500 *:py-3.5 *:px-5 *:cursor-pointer *:font-semibold">
                <a href="#projects" className="">View Projects</a>
                <a href="/SANTHOSH RESUME.pdf" target="_blank" rel="noopener noreferrer">View Resume</a>
                <a href="/SANTHOSH RESUME.pdf" download>Download Resume</a>
            </motion.div>
        </motion.div>
    )
}
export default Home