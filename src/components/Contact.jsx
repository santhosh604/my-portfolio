import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import Form from "./Form";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <motion.div initial={{opacity: 0, x: 100}} whileInView={{opacity: 1, x: 0}} viewport={{once: true, amount: 0.3}} transition={{duration: 0.8}} className="h-dvh w-full mt-25 flex flex-col text-center items-center p-5" >
            <h1 className=" text-4xl font-semibold font-sora text-blue-400">Get In Touch</h1>
            <h2 className="text-xl md:text-2xl font-semibold font-sora text-blue-200 max-w-200 mt-8 p-2">I'm currently open to full stack, frontend, and backend opportunities.
                Feel free to reach out if you'd like to collaborate or discuss potential roles.
            </h2>
           <Form />
        </motion.div>
    )
}