export default function Buttonss ({imgSrc, title} : {imgSrc : string; title : String;}) {
    return (
                        <button className="flex gap-4 flex-between">
                            <img src={imgSrc} className="w-5 h-5" />
                            <p className="text-sm text-black">{title}</p>
                    </button>
    )
}