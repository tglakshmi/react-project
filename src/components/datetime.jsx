import { useEffect, useState } from "react"
import moment from "moment";
export function Datebinding()
{
    const[departure,setDeparture]=useState();
    /*useEffect(()=>{
var dept=Date("2025-07-29 15-25-35");one way binding *****
setDeparture(dept);
    },[]);*/
    const[mobile,setMobile]=useState('');
    useEffect(()=>{
        var dept=Date();
        setDeparture(dept);
        setMobile('+919845454544');
    })

    return(
            <div className="container-fluid">
                <h2>Data Binding</h2>
{moment(departure).format()}<br></br>
<h3>Date Binding</h3>
{moment(departure).format(',dddd D,MMMM,YYYY,MM,MMM')}<br></br>
<h4>verifying Phone number</h4>
{(mobile.match(/\+91\d{10}/))?'Verified':'Invalid mobile'}
    </div>)

}