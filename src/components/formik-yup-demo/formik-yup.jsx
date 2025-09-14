import { useState } from "react";
import {useFormik} from "formik";
import * as yup from "yup";
export function FormikYup()
{
   
       const formik=useFormik({
        initialValues:{
            UserName:'',
            Mobile:'',
            City:''
        },
        validationSchema:yup.object({
            UserName:yup.string().required('UserName is required').min(4,'Name too short').max(8),
            Mobile:yup.string().required('Mobile is required').matches(/\+91\d{10}/,'Invalid Mobile'),
        
        }),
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
                <dd><input type='text' name="UserName" {...formik.getFieldProps("UserName")}/></dd>
                <dd className="text-danger">{formik.errors.UserName}</dd>
                <dt>Mobile</dt>
                <dd><input type='text' name="Mobile" {...formik.getFieldProps("Mobile")}/></dd>
                <dd className="text-danger">{formik.errors.Mobile}</dd>
                <dt>City</dt>
                <dd><select name="City" {...formik.getFieldProps("City")}>
                    <option value="-1">Select City</option>
                    <option>Hyderabad</option>
                    <option>Delhi</option>
                    </select>
                </dd>
                <dd className="text-danger">{formik.errors.City}</dd>
            </dl>
            <button disabled={(formik.isValid)?false:true} type='submit'>Register</button>
            <button className={(formik.dirty)?'d-inline':'d-none'} disabled={(formik.dirty)?false:true} type='submit'>Save</button>
          </form>
        </div>
    )
}