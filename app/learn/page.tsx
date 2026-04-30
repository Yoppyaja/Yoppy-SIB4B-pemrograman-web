export default function leanrnpage() {
    return (
        <div className="bg-white h-screen flex gap-4 justify-center">
            <div className="bg-purple-200 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                <div className="bg-purple-200 flex gap-4">
                    <img src="/palette.svg"/>
                    <p>Design</p>
                </div>
                <div className="bg-purple-200">
                        <h1 className="text-4xl font-bold">Figma</h1>
                    <p className="text-lg">8 Hours Ago</p>
                </div>
            </div>
             <div className="bg-orange-300 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                <div className="bg--200 flex gap-4">
                    <img src="/palette.svg"/>
                    <p>Design</p>
                </div>
                <div className="bg-orange-300">
                        <h1 className="text-4xl font-bold">Python</h1>
                    <p className="text-lg">2 days Ago</p>
                </div>
            </div>
             <div className="bg-pink-200 h-72 w-94 flex flex-col justify-between p-8 rounded-4xl text-black">
                <div className="bg-pink-200 flex gap-4">
                    <img src="/palette.svg"/>
                    <p>Design</p>
                </div>
                <div className="bg-pink-200">
                        <h1 className="text-4xl font-bold">Sketch</h1>
                    <p className="text-lg">4 days Ago</p>
                </div>
            </div>
        </div>
        
    )
}