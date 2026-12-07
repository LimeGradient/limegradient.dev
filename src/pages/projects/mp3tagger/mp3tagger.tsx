type MP3Type = "ID3V1" | "ID3V2" | "NONE"

interface MP3Info {
    title: string,
    artist: string,
    album: string,
    year: string,
    genre: string,
}

async function detectType(file: Blob): Promise<MP3Type> {
    const header = new TextDecoder().decode(await file.slice(0, 3).arrayBuffer())
    if (header === "ID3") return "ID3V2"

    if (file.size >= 128) {
        const footer = new TextDecoder().decode(await file.slice(file.size - 128, file.size - 125).arrayBuffer())
        if (footer === "TAG") return "ID3V1"
    }
    
    return "NONE"
} 



export default function MP3Tagger() {
    return (
        <div className="w-screen h-screen">

        </div>
    )
}