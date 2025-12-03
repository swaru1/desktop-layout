import { Maximize, Minimize, X } from "lucide-react";
import React, { useContext } from "react";
import { MyContext } from "../context/MyContext";

const Chrome = () => {
  const { setChrome } = useContext(MyContext);

  return (
    <div className="bg-gray-600 h-90 w-120 absolute top-[28%] left-[34%] flex flex-col justify-center p-1">
      <div className="flex gap-2 justify-between items-center mb-1">
        <img
          className="h-6 w-6"
          src="https://www.shareicon.net/data/512x512/2016/09/23/833703_browser_512x512.png"
          alt=""
        />
        <div className="bg-slate-200 flex gap-2 items-center p-1 *:hover:bg-gray-400 *:hover:text-white *:hover:scale-110 *:hover:font-bold">
          <Minimize onClick={null} size={20} strokeWidth={1} />
          <Maximize onClick={null} size={20} strokeWidth={1} />
          <X
            onClick={() => setChrome((prev) => !prev)}
            size={20}
            strokeWidth={1}
          />
        </div>
      </div>
      <div className="h-[90%] w-full bg-gray-300 flex justify-center items-center p-4">
        <h1 className="text-7xl text-gray-500 text-center">
          Welcome to Chrome
        </h1>
      </div>
    </div>
  );
};

export default Chrome;
