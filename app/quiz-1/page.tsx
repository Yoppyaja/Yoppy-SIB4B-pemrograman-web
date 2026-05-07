export default function learnpage () {
    return (
        <div className="bg-gray-400 h-screen flex gap-4 justify-center items-center">
            <div className="bg-white h-100 w-60 flex gap-3 flex-col rounded-4xl p-4 text-black">

                <div className="flex justify-center">
                    <img src="/tree.jpg" className="h-50 w-80 justify-center rounded-4xl" />
                </div>

                <div className="flex flex-col">
                    <p className="font-bold text-2xl">San Francisco</p>
                    <p className="text-gray-300">Premiun economy</p>
                </div>

                <div className="flex justify-between">
                    <div className="flex">
                        <img src="/tag.svg" className="h-5 w-5" />
                        <p className="font-s gap-4">from</p>
                        <p className="font-bold">$240</p>
                    </div>
                    <div className="flex">
                        <img src="/plane-tilt.svg" className="h-5 w-5" />
                        <p className="font-bold gap-5 ">SFO</p>
                    </div>

                </div>

                <div className="flex justify-between flex-center">
                    <button className="bg-blue-300 w-40 h-10 rounded-4xl text-s text-center">
                        Search flight
                    </button>
                    <div className="bg-blue-300 h-10 w-10 rounded-full justify-center gap-10">
                        <img src="/heart.svg" className="h-8 w-8 justify-center gap-5" />

                    </div>

                </div>

            </div>

        </div>
    )
}