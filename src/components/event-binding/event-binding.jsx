import { useState } from "react";

export function EventBinding()
{
    const[msg,setmsg]=useState(null);
    function handleclickInsert(e,...product)
    {
       // alert("Inserted");
      // setmsg('Inserted successfully');
       let[id,name,stock,cities,rating]=product;
       console.log(`Id=${id}\nName=${name}\nStock=${stock}\nCities=${cities}\nRating=${rating.Rate}`);
    }
    return(
        <div className="container-fluid">
            <div>
                <nav className="p-2 border border-2 border-dark m-4">
                    <h2>Amazon</h2>
                    <button className="btn bi-bi-search btn-warning"></button>
                </nav>
            </div>
            <button value="insert" id="btnInsert" onClick={(event)=>handleclickInsert(event,1,'TV',true,['Delhi','Hyd'],{Rate:1.2})}>Insert</button>
        <p>{msg}</p>
        </div>
    )
}