export default function learnpage () {
    return (
        <div className="bg-gray-600 h-screen flex gap-4 justify-center items-center">
            <div className="bg-white h-90 w-80 flex gap-3 flex-col rounded-3xl p-4 text-black">

                <div className="flex justify-between">
                    <p className="text-1 font-bold">Client details</p>
                    <img src="/x.svg" className="h-4 w-10" />
                </div>

                <div className="flex gap-4">
                    <div className="flex-gap-4">
                        <img src="/doraemon.jpg" className="h-11 w-10 rounded-full" />
                    </div>

                    <div className="flex flex-col">
                        <h1 className="text-2xl">Nobita</h1>
                        <div className="bg-green-100 h-4 w-20 flex justify-center gap-3 rounded-full">
                            <img src="/verif.svg" className="h-4 w-4" />
                            <p className="text-xs">Verified</p>
                        </div>
                    </div>
                </div>

                <div className="bg-pink-200 h-25 w-70 rounded-2xl flex flex-col">
                    <div className="flex flex-col p-3 gap-3">
                        <h1 className="text-xs font-bold">Projects</h1>

                        <div className="flex gap-25">

                            <div>
                                <div className="flex gap-1">
                                    <img src="/code.svg" className="h-4 w-3" />
                                    <p className="text-xs">Ongoing</p>
                                </div>

                                <div className="flex">
                                    <p className="font-bold">2</p>
                                    <p>($3.8k)</p>
                            </div>
                        </div>

                            <div>
                                <div className="flex gap-1">
                                    <img src="/star.svg" className="h-4 w-3" />
                                    <p className="text-xs">Complete</p>
                                </div>

                                <div className="flex">
                                    <p className="font-bold">25</p>
                                    <p>($54k)</p>

                                </div>

                        </div>

                        </div>

                        

                    </div>

                </div>

                <div className="flex justify-between">
                    <p className="text-xs font-bold">Client details</p>
                    <p className="text-gray-400 text-xs">United States, New York</p>
                </div>

                <div className="flex justify-between">
                    <p className="text-xs font-bold">With Us</p>
                    <p className="text-gray-400 text-xs">6 Jan 2024</p>
                </div>

                <div className="flex justify-between">
                    <div className="bg-white h-7 w-7 rounded-full">

                    </div>
                </div>

                        <div className="flex justify-between">
                            <div className="bg-gray-400 h-8 w-8 flex justify-center gap-10 rounded-full">
                            <img src="/dots-vertical.svg" className="h-7 w-7" />
                        </div>

                        <div className="bg-blue-400 h-8 w-63 flex justify-center gap-3 rounded-full">
                            <img src="/verif.svg" className="h-5 w-5" />
                            <p className="text-1xl">Message</p>
                        </div>
                        </div>

            </div>


        </div>
    )
}