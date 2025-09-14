import { useState } from "react";
import {useFormik} from "formik";
export function FormikDemo()
{
   
    function ValidateUser(user)
    {
       var  errors={UserName:'',Mobile:'',City:''};
        if(user.UserName.length===0)
        {
            errors.UserName='UserName is required';
        }
        if(user.Mobile.length===0)
        {
            errors.Mobile='Mobile is required';
        }
        else
        {
            if(errors.Mobile.match(/\+91\d{10}/))
            {
                errors.Mobile='';                                                                                                                              
            }
            else
                errors.Mobile='Invalid Mobile';
        }
        if(user.City==='-1')
        {
            errors.City='Please select the city';
        }
        return errors;
    }
    const formik=useFormik({
        initialValues:{
            UserName:'',
            Mobile:'',
            City:''
        },
        validate:ValidateUser,
        onSubmit:(user)=>{
            console.log(user);
        }
    }) 
   
    return(
        <div className="container-fluid">
          <h2> Register User</h2>
          <form onSubmit={formik.handleSubmit} >
            <dl>
                <dt>UserName </dt>
                <dd><input type='text' name="UserName" onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.UserName}</dd>
                <dt>Mobile</dt>
                <dd><input type='text' name="Mobile" onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.Mobile}</dd>
                <dt>City</dt>
                <dd><select name="City" onChange={formik.handleChange}>
                    <option value="-1">Select City</option>
                    <option>Hyderabad</option>
                    <option>Delhi</option>
                    </select>
                </dd>
                <dd className="text-danger">{formik.errors.City}</dd>
            </dl>
            <button type='submit'>Register</button>
          </form>
        </div>
    )
}