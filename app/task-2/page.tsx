export default function leanrnpage () {
    return (
        <div className="bg-white h-screen flex gap-4 justify-center items-center flex-col">
            <div className="flex gap-4 justify-center">
                <div className="bg-blue-200 h-80 w-130 flex flex-col justify-between p-8 rounded-4xl text-black">
                    <div className="flex gap-3">
                        <img src="/palette.svg"/>
                        <p>Design</p>
                </div>
                    <div>
                        <h1 className="text-2xl font-bold">Adobe Photoshop</h1>
                        <br/>
                    <div className="flex justify-between">
                        <p className="text-lg">in 3 days</p>
                        <div className="flex -space-x-3 items-center">
                                <img src="/doraemon.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
                                <img src="/rabbit.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
                                <img src="/tom.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
                            <div className="w-8 h-8 rounded-full bg-white p-1.5 text-s">
                                +9
                        </div>
                    </div>
                </div>
            </div>
        </div>

            <div className="bg-green-200 h-80 w-130 flex flex-col justify-between p-8 rounded-4xl text-black">
                <div className="flex justify-between items-center">
                    <div className= "flex gap-4">
                        <img src="/terminal-2.svg"/>
                        <p>AI</p>
                    </div>
                        <img src="/star.svg" />
                </div>
                    
                    <div>
                        <h1 className="text-2xl font-bold">DALL·E 2, MIDJOURNEY, STABLE DIFFUSION</h1>
                        <br/>
                        <div className="flex justify-between">
                            <p className="text-lg">In 5 days</p>
                            <div className="flex -space-x-3 items-center">
                                <img src="/Icon3.svg" className="w-8 h-8 rounded-full border-2 border-white" />
                                <img src="/Icon1.png" className="w-8 h-8 rounded-full border-2 border-white" />
                                <img src="/baby.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
                                    <div className="w-8 h-8 rounded-full bg-white p-1.5 text-s">
                                    +3
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div className="flex gap-5 justify-center">
                <div className="bg-purple-200 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                    <div className="flex gap-3">
                        <img src="/palette.svg"/>
                        <p>Design</p>
                </div>
                    <div>
                        <h1 className="text-4xl font-bold">Figma</h1>
                        <p className="text-lg">8 Hours Ago</p>
                    </div>
                </div>
                    <div className="bg-orange-300 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                        <div className="flex gap-3">
                            <img src="/code.svg"/>
                            <p>Codding</p>
                        </div>
                            <div>
                            <h1 className="text-4xl font-bold">Python</h1>
                            <p className="text-lg">2 days Ago</p>
                        </div>
                    </div>

                            <div className="bg-pink-200 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                            <div className="flex gap-3">
                                <img src="/palette.svg"/>
                                <p>Design</p>
                        </div>
                    <div>
                        <h1 className="text-4xl font-bold">Sketch</h1>
                        <p className="text-lg">4 days Ago</p>
                    </div>
                </div>
            </div>
        </div>

    )
}