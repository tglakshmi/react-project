import { useState } from "react";

export function FormDemo()
{
    const[userdetails,setUserDetails]=useState({UserName:null,Mobile:null,City:null}); 
    function handleSubmit(e)
    {
      e.preventDefault();
      alert("Form Submitted");
      console.log(userdetails);
    }
    function handleNameChange(e)
    {
        setUserDetails({
            UserName:e.target.value,
            Mobile:userdetails.Mobile,
            City:userdetails.City
        })
    }
    function handleMobileChange(e)
    {
        setUserDetails({
            UserName:userdetails.UserName,
            Mobile:e.target.value,
            City:userdetails.City
        })
    }
    function handleCityChange(e)
    {
        setUserDetails({
            UserName:userdetails.UserName,
            Mobile:userdetails.Mobile,
            City:e.target.value
        })
    }
    return(
        <div className="container-fluid">
          <h2> Register User</h2>
          <form onSubmit={handleSubmit}>
            <dl>
                <dt>UserName </dt>
                <dd><input type='text' name="UserName" onChange={handleNameChange}/></dd>
                <dt>Mobile</dt>
                <dd><input type='text' name="Mobile" onChange={handleMobileChange}/></dd>
                <dt>City</dt>
                <dd><select name="City" onChange={handleCityChange}>
                    <option>Select City</option>
                    <option>Hyderabad</option>
                    <option>Delhi</option>
                    </select>
                </dd>
            </dl>
            <button type='submit'>Register</button>
          </form>
        </div>
    )
}