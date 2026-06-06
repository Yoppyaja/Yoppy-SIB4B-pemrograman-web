export default function navbarr () {
    return (
        <div className="bg-gray-700 h-screen flex justify-center flex-between items-center">
            <div className="bg-white h-110 w-50">

                <div className="flex gap-2 p-3 flex-col">
                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Dashboard</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Messages</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Tasks</p>
                </button>
                
                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Notes</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Emails</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Reports</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Automations</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Workflows</p>
                </button>
            </div>

                <div className="flex gap-2 p-3 flex-col">
                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-gray-500">Favorite</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Key Accounts</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Strategic Initiatives</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Focus Areas</p>
                </button>

                    <button className="flex flex-row gap-2 items-center">
                        <img src="/star.svg" className="justify-center h-4 w-4" />
                        <p className="text-x text-black">Starred Items</p>
                </button>
            </div>
        </div>
    </div>
    )
}