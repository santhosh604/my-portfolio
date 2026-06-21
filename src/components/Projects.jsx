import ProjectCard from "./ProjectCard";

export default function Projects() {
    return (
        <div className="min-h-dvh w-full text-center" >
            <h1 className="text-4xl font-semibold font-sora text-blue-400">Projects</h1>
            <div className="mt-15 flex self-center flex-wrap mx-5 md:mx-20">
                <ProjectCard />
            </div>
        </div>
    )
}