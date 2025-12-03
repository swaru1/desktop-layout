import { Maximize, Minimize, X } from "lucide-react";
import React, { useContext } from "react";
import { MyContext } from "../context/MyContext";

const Bin = () => {
  const { setBin } = useContext(MyContext);

  return (
    <div className="bg-zinc-400 h-90 w-120 absolute top-20 left-20 flex flex-col justify-center p-1">
      <div className=" flex gap-2 justify-between items-center mb-1 ">
        <img
          className="h-6 w-6"
          src="https://pngimg.com/uploads/recycle_bin/recycle_bin_PNG42.png"
          alt=""
        />
        <div className="bg-slate-200 flex gap-2 items-center p-1 *:hover:bg-gray-400 *:hover:text-white *:hover:scale-110 *:hover:font-bold">
          <Minimize onClick={null} size={20} strokeWidth={1} />
          <Maximize onClick={null} size={20} strokeWidth={1} />
          <X
            onClick={() => setBin((prev) => !prev)}
            size={20}
            strokeWidth={1}
          />
        </div>
      </div>
      <div className="h-[90%] w-full bg-zinc-200 flex justify-center items-center p-4">
        <h1 className="text-6xl text-zinc-400 text-center">Welcome to Bin</h1>
      </div>
    </div>
  );
};

export default Bin;
