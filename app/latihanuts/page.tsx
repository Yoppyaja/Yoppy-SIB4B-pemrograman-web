import Buttonss from "./components/button";

export default function latihanuts () {
    return (
        <div className="bg-gray-600 h-screen flex-gap justify-center items-center">
            <div className="bg-white h-150 w-50 flex gap-7 flex-col p-4 text-black">
                <div className="flex gap-4">
                    <div className="flex-gap-4">
                        <img src="/doraemon.jpg" className="justify-center h-11 w-10 rounded-full" />
                    </div>

                    <div className="flex flex-bettween items-center flex-gap gap-3">
                        <h1 className="text-xl font-bold">CodingLab</h1>
                    </div>
                </div>
                <div className="flex-col flex gap-3">
                    <div>
                        <h1 className="text-sm font-bold text-black">Main Menu</h1>
                    </div>
                    <div className="flex flex-between flex-col flex-gap gap-5">
                        <Buttonss imgSrc="star.svg" title="Dashboard" />
                        <Buttonss imgSrc="star.svg" title="Dashboard" />
                        <Buttonss imgSrc="star.svg" title="Dashboard" />
                    </div>
                </div>
                        <div className="flex-col flex gap-3">
                    <div>
                        <h1 className="text-sm font-bold text-black">General</h1>
                    </div>
                    <div className="flex flex-between flex-col flex-gap gap-5">
                        <button className="flex gap-4 flex-between">
                            <img src="/star.svg" className="w-5 h-5" />
                            <p className="text-sm text-black">Project</p>
                    </button>
                        <button className="flex gap-4 flex-between">
                            <img src="/star.svg" className="w-5 h-5" />
                            <p className="text-sm text-black">Groups</p>
                    </button>
                        <button className="flex gap-4 flex-between">
                            <img src="/star.svg" className="w-5 h-5" />
                            <p className="text-sm text-black">Reports</p>
                    </button>
                    </div>
            </div>
                <div className="flex-col flex gap-3">
                    <div>
                        <h1 className="text-sm font-bold text-black">Account</h1>
                    </div>
                    <div className="flex flex-between flex-col flex-gap gap-5">
                        <button className="flex gap-4 flex-between">
                            <img src="/star.svg" className="w-5 h-5" />
                            <p className="text-sm text-black">Profil</p>
                    </button>
                        <button className="flex gap-4 flex-between">
                            <img src="/star.svg" className="w-5 h-5" />
                            <p className="text-sm text-black">Settings</p>
                    </button>
                    </div>
                </div>
            </div>
        </div>
    )
}