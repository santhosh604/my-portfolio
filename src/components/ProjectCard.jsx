import { motion } from "framer-motion";

const projects = [
    {id: 1,
     title: "Authentication System",
     description: "I built a production ready secure authentication system featuring user registration, login, JWT-based authentication, OTP email verification, password hashing with bcrypt, and password reset functionality using REST APIs.",
     stack: "ReactJS | Tailwind CSS | NodeJS | ExpressJS | MongoDB",
     live: "https://mern-auth-system-hazel.vercel.app/",
     github: "https://github.com/santhosh604/mern-auth-system"
    }, 
    {id: 2,
     title: "Grocery App",
     description: "I built a responsive grocery delivery platform that enables users to explore products, manage their cart, and experience an intuitive shopping flow designed for fast and convenient online purchases.",
     stack: "NextJS | Tailwind CSS | PostgreSQL | Prisma",
     live: "https://mern-auth-system-hazel.vercel.app/",
     github: "https://github.com/santhosh604/Aha-Mart"
    },
    {id: 3,
     title: "Portfolio",
     description: "I designed and developed a responsive developer portfolio to showcase projects, technical skills, and professional experience through a modern and interactive user interface.",
     stack: "ReactJS | Tailwind CSS",
     live: "https://mern-auth-system-hazel.vercel.app/",
     github: "https://github.com/santhosh604/my-portfolio"
    },
]

export default function ProjectCard() {
    return (
        <div className="flex flex-row flex-wrap lg:flex-nowrap gap-10">
          {projects.map((each) => {
            return (
                <motion.div initial={{opacity: 0, y: 100}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: 0.3}} transition={{duration: 0.8}} 
                  className="p-4 flex flex-col gap-4 border-2 backdrop-blur-xl hover:border-blue-400/50 hover:-translate-y-2 translate-all duration-300 border-white/10 shadow-2xl hover:shadow-4xl rounded-2xl bg-white/4" key={each.id}>
                  <h1 className="text-2xl font-semibold font-sora text-blue-200">{each.title}</h1> <hr className="text-blue-200 "/>
                  <h2 className="text-lg font-semibold font-sora text-gray-400">{each.description}</h2>
                  <h2 className="text-xl font-semibold font-sora text-gray-300">{each.stack}</h2>
                  <div className="flex gap-2 justify-center items-center *:hover:cursor-pointer">
                     <a href={each.live} className="shadow-xl m-3 relative px-6 py-3 rounded-xl border border-cyan-400 text-white hover:bg-slate-700">View Live</a>
                     <a href={each.github} className="shadow-xl m-3 relative px-6 py-3 rounded-xl border border-cyan-400 text-white hover:bg-slate-700">GitHub</a>
                  </div>
                </motion.div>
            )
          })}
        </div>
    )
}