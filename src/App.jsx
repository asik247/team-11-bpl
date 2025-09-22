import React, { Suspense, useState } from "react";
import Navbare from "./components/navbar/Navbare";
import Avaibales from "./components/avaibalepages/Avaibales";
import Sellecteds from "./components/sellectedpages/Sellecteds";

// player json data..
const playerPromise = async()=>{
  const res = await fetch('/players.json')
  return res.json()
}
const App = () => {
  const [toggle,setToggle] =useState(true)
  const playersJson = playerPromise();
  return (
    <div>
    <Navbare></Navbare>
    {/* Available player.. */}
   <div className=" max-w-[950px] mx-auto md:flex justify-between items-center md:text-0 text-center">
    <h1 className="font-bold text-2xl md:my-0 my-2">Available players</h1>
     <div className="">
    <button onClick={()=>setToggle(true)} className={`py-3 px-4 btn border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle===true?"bg-[#E7FE29]":""}`}>Avaiable</button>
    <button onClick={()=>setToggle(false)} className={`py-3 px-4 btn border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle===false?"bg-[#E7FE29]":""}`}>Sellected <span>(0)</span></button>
   </div>
   </div>
    
    
    {
      toggle ===true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
       <Avaibales playersJson={playersJson}></Avaibales>
    </Suspense>:<Sellecteds></Sellecteds>
    }
    </div>
  );
};

export default App;
