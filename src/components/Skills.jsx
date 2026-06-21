import SkillsCard from "./SkillsCard"

export default function Skills() {
    return (
        <div className="min-h-dvh text-center w-full pb-20 md:px-10 " >
            <h1 className=" text-4xl font-semibold font-sora text-blue-400">Skills</h1>
            <div className="mt-10 w-full">
                <div className="flex flex-row flex-wrap gap-4 lg:gap-16 justify-center">
                    <SkillsCard type={"Frontend"}/>
                    <SkillsCard type={"Backend"}/>
                    <SkillsCard type={"Databases"}/>
                    <SkillsCard type={"Tools"}/>
                </div>
            </div>
        </div>
    )
}