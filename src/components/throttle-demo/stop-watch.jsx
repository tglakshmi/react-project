import { use, useRef, useState } from "react"

export function StopWatch()
{
    const[hrs,setHours]=useState(0);
    const[sec,setSeconds]=useState(0);
    const[min,setMins]=useState(0);
    const[milsec,setMillsec]=useState(0);
    let thread=useRef(null);
    var ms=0;
    var s=0;
    var h=0;
    var m=0;
    function SetTimer()
    {
        ms++;
        setMillsec(ms);
        if(ms===999)
        {
            ms=0;
            s++;
            setSeconds(s);
            if(s===60)
            {
                s=0;
                m++;
                setMins(m);
                if(m===60)
                {
                    m=0;
                    h++;
                    setHours(h);
                }
            }
        }
    }
    function handleStartClick()
    {
       thread.current= setInterval(SetTimer,1);
    }
    function handleClearClick()
    {
        clearInterval(thread.current);
        setHours(0);
        setMillsec(0);
        setMins(0);
        setSeconds(0);
    }
    return(
        <div className="Container-fluid p-4">
            <div className="d-flex justify-content-center">
             <div className="w-50 fs-4">
                 <div className="row">
                 <div className="col border border-1 p-3">
                    <span>{hrs} h</span>
                 </div>
                 <div className="col border border-1 p-3">
                    <span>{min} m</span>
                 </div>
                 <div className="col border border-1 p-3">
                    <span>{sec} s</span>
                 </div>
                 <div className="col border border-1 p-3">
                    <span>{milsec} ms</span>
                 </div>
              </div>
              <div className="mt-3">
                <button onClick={handleStartClick} className="btn btn-primary">Start</button>
                <button onClick={handleClearClick} className="btn btn-secondary mx-2">Clear</button>
              </div>
             </div>
            </div>
        </div>
    )
}