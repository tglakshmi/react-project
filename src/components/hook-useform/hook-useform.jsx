import { useForm } from "react-hook-form";

export function HookUseform()
{ 
    const{register,handleSubmit,formState:{errors}}=useForm();
     const onSubmit = (data) => console.log(data);
    return(<div className="container-fluid">
       
        <form onSubmit={handleSubmit(onSubmit)}>
            <dl>
                <dt>UserName</dt>
                <dd><input type='text' name='UserName' {...register('UserName',{required:true,minLength:4,pattern:/[A-Z]{4,10}/})}></input>
               {errors.UserName?.type === "required" && (
              <span className="text-danger">UserName is required</span>
            )}
            {errors.UserName?.type === "minLength" && (
              <span className="text-danger">Minimum 4 characters</span>
            )}
            {errors.UserName?.type === "pattern" && (
              <span className="text-danger">
                Must be 4–10 uppercase letters (A–Z)
              </span>
            )}
                </dd>
                <dt>Mobile</dt>
                <dd><input type='text' name='Mobile' {...register('Mobile',{required:true,pattern:/\+91\d{10}/})}></input>
                {errors.Mobile?.type === "required" && (
              <span className="text-danger">Mobile is required</span>
            )}
            {errors.Mobile?.type === "pattern" && (
              <span className="text-danger">
                Must match +91 followed by 10 digits
              </span>
            )}
                </dd>
                <dt>Age</dt>
                <dd><input type='number' name='Age' {...register('Age',{required:true,min: 18, max: 99 })}/>
                {errors.Age?.type === "required" && (
              <span className="text-danger">Age is required</span>
            )}
            {errors.Age?.type === "min" && (
              <span className="text-danger">Minimum age is 18</span>
            )}
            {errors.Age?.type === "max" && (
              <span className="text-danger">Maximum age is 99</span>
            )}</dd>
                <dt>City</dt>
                <dd>
                     <select {...register("City", { required: true })} defaultValue="">
              <option value="">-- Select City --</option>
              <option value="Houston">Houston</option>
              <option value="Dallas">Dallas</option>
              <option value="New Jersey">New Jersey</option>
              <option value="California">California</option>
            </select>
            {errors.City && (
              <span className="text-danger">City is required</span>
            )}
                </dd>
            </dl>
            <button type="submit" className="btn btn-success">Submit</button>
        </form>

    </div>);

}