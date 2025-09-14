import { useRef } from "react";
import { useState } from "react";
export function DebounceDemo()
{
    const[msg,setMsg]=useState(null);
    let thread=useRef(null);
    function v1()
    {
        setMsg("volume increased by 20%");
    }
    function v2()
    {
        setMsg("volume incresed by 60%");
    }
    function v3()
    {
        setMsg("volume is full");
    }
    function handlebuttonclick()
    {
        setTimeout(v1,4000);
        thread.current=setTimeout(v2,8000);
        setTimeout(v3,10000);
    }
    function handleCancelClick()
    {
        clearTimeout(thread.current);

    }
    return(
        <div className="conatiner-fluid">
           <div className="mt-3">
            <button onClick={handlebuttonclick} className="bi bi-volume-up btn btn-success"></button>
            <button onClick={handleCancelClick} className="btn btn-warning">Cancel</button>
           </div>
           <h2>{msg}</h2>
        </div>
    )
}