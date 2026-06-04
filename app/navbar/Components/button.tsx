export default function Buttonsss ({imgSrc, title} : {imgSrc : String; title : String;}) {
    return (
        <button className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src={imgSrc} />
          </div>
          <div className="flex flex-between items-center flex-gap gap-3">
            <p className="text-x">{title}</p>
          </div>
        </button>
    )
}