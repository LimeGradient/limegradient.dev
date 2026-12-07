interface ProjectCardProps {
    name: string,
    description: string,
    githubLink: string
}

export default function ProjectCard(props: ProjectCardProps) {
    const {name, description, githubLink} = props

    return (
        <div className={`bg-gray-300/50 text-white shadow-md w-100 h-65 p-2 flex flex-col items-center justify-center gap-2 rounded-lg text-center`}>
            <h3 className="text-md md:text-xl font-bold tracking-tight drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                {name}
            </h3>
            <hr className="w-full border-t-2 border-slate-300" />
            <p className="text-md md:text-md font-bold tracking-tight drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                {description}
            </p>
            <br />
            <br />
            <a href={githubLink} target="_blank" rel="noopener noreferrer">
                <img src="/icons/github.svg" width={35} />
            </a>
        </div>
    )
}