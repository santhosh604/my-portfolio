import { scale } from "framer-motion";
import { motion } from "framer-motion";

const AllSkills = [
    {skill: "HTML5", type: "Frontend"},
    {skill: "CSS3", type: "Frontend"},
    {skill: "Bootstrap", type: "Frontend"},
    {skill: "Tailwind CSS", type: "Frontend"},
    {skill: "Javascript", type: "Frontend"},
    {skill: "Typescript", type: "Frontend"},
    {skill: "React.JS", type: "Frontend"},
    {skill: "Next.JS", type: "Frontend"},
    {skill: "Node.js", type: "Backend"},
    {skill: "Express.js", type: "Backend"},
    {skill: "REST APIs", type: "Backend"},
    {skill: "JWT Authentication", type: "Backend"},
    {skill: "Rate Limiting", type: "Backend"},
    {skill: "Python", type: "Backend"},
    {skill: "MVC Architecture", type: "Backend"},
    {skill: "MongoDB", type: "Databases"},
    {skill: "PostgreSQL", type: "Databases"},
    {skill: "MySQL", type: "Databases"},
    {skill: "SQLite", type: "Databases"},
    {skill: "Prisma", type: "Databases"},
    {skill: "SQL", type: "Databases"},
    {skill: "Mongoose", type: "Databases"},
    {skill: "Git", type: "Tools"},
    {skill: "GitHub", type: "Tools"},
    {skill: "Postman", type: "Tools"},
    {skill: "VS Code", type: "Tools"},
    {skill: "Vercel", type: "Tools"},
    {skill: "AWS(S3)", type: "Tools"},
    {skill: "Render", type: "Tools"},
    {skill: "NPM", type: "Tools"},

];

export default function SkillsCard({type}) {
    const skills = AllSkills.filter((skill) => skill.type === type);
    return (
        <>
          <motion.div initial={{opacity: 0, y: 100}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: 0.3}} transition={{duration: 0.8}}>        
            <h1 className="text-2xl font-semibold font-sora text-blue-200">{type}</h1>
            <hr className="text-blue-400 mt-2 mb-3"/>
            {skills.map((each) => {
                return <motion.h1 whileOver={{scale: 2}} className="shadow-xl m-3 relative px-6 py-3 rounded-xl border border-cyan-400 text-white" key={each.skill}>{each.skill}</motion.h1>
            })}
          </motion.div>
        </>
    )
}