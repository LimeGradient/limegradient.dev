import { extractColors } from "extract-colors"
import { useState } from "react"
import { useIsMobile } from "../hooks/useIsMobile"

interface TechStackCardProps {
    imgURL: string,
    name: string
}

export default function TechStackCard(props: TechStackCardProps) {
    const {imgURL, name} = props
    const [dominantColor, setDominantColor] = useState("")
    const isMobile = useIsMobile();

    extractColors(imgURL).then((c) => setDominantColor(c[0].hex))

    if (dominantColor !== "") {
        if (!isMobile) {
            return (
                <div className={`text-white shadow-md w-45 h-30 p-4 flex flex-col items-center justify-center gap-2 rounded-lg text-center`} style={{
                    backgroundColor: `${dominantColor}8C`,
                    
                }}>
                    <div />
                    <img src={imgURL} width={50} />
                    <h3 className="text-lg md:text-xl font-bold tracking-tight drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                        {name}
                    </h3>
                </div>
            )
        } else {
            return (
                <div className={`text-white shadow-md w-25 h-20 p-4 flex flex-col items-center justify-center gap-2 rounded-lg text-center`} style={{
                    backgroundColor: `${dominantColor}8C`,
                    
                }}>
                    <div />
                    <img src={imgURL} width={25} />
                    <h3 className="text-md md:text-xl font-bold tracking-tight drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                        {name}
                    </h3>
                </div>
            )
        }
    }
}