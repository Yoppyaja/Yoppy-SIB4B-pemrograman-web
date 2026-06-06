import Buttonsss from "./Components/button";

export default function navbar() {
  return (
    <div className="bg-gray-600 h-screen flex-between flex-gap justify-center items-center">
      <div className="bg-white h-200 w-60 flex gap-3 flex-col p-4 text-black">
        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-4">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
            <Buttonsss title="Dashboard" />
        </div>
        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
            <Buttonsss title="Messages" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
            <Buttonsss title="Tasks" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Notes" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Emails" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Reports" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Automations" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Workflows" />
        </div>

        <div className="flex flex-between gap-4">
          <img
            src="/star.svg"
            className="justify-center items-center h-4 w-4"
          />
          <Buttonsss title="Favorites" />
        </div>
        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Key Accounts" />
        </div>
        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Strategic Initiatives" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Focus Areas" />
        </div>

        <div className="items-center flex gap-3">
          <div className="items-center flex-gap-3">
            <img src="/star.svg" className="justify-center h-5 w-5" />
          </div>
          <Buttonsss title="Strarred Items" />
        </div>
      </div>
    </div>
  );
}
