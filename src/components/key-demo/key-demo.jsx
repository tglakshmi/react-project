import { useEffect,useState } from "react";
import axios from "axios"
export function KeyDemo()
{
    const[users,setUsers]=useState([{user_id:null}]);
    const[msg,setmsg]=useState(null);
    const[validationClass,setValidationClass]=useState(null);
    useEffect(()=>{
        axios.get('users.json').then(
            response=>{
             setUsers(response.data);
            }
        )
    },[]);
    function verifyUser(e)
    {
        for(var user of users)
        {
            if(user.user_id===e.target.value)
            {
                setmsg("User Id already taken-Try Again");
                setValidationClass('text-danger');
                break;
            }
            else
            {
                setmsg("User ID is available");
                setValidationClass('text-success');
            }
                

        }
    }
    return(
        <div className="container-fluid">
            <h2>Register User</h2>
            <dl>
                <dt>User ID</dt>
                <dd><input type='text' onKeyUp={verifyUser}></input></dd>
                <dd className={validationClass}>{msg}</dd>
            </dl>
        </div>
    )
}