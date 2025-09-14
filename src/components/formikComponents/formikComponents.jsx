import { Button } from 'bootstrap';
import {Formik,Form,Field,ErrorMessage} from  'formik'
import * as yup from 'yup'
export function FormikComponents()
{
    return(
        <div className="container-fluid">
            <h2>Register User</h2>
          <Formik initialValues={{UserName:'',Mobile:''}} validationSchema={yup.object({UserName:yup.string().required('UserName is required').min(4,'Name too short'),Mobile:yup.string().required('Mobile is required').matches(/\+91\d{10}/,'Invalid Mobile')})} onSubmit={(values)=>console.log(values)}>
          {
               form=>
               <Form>
                 <dl>
                    <dt >UserName</dt>
                    <dd><input type='text' name='UserName'></input></dd>
                    <dd className='text-danger'><ErrorMessage  name='UserName'></ErrorMessage></dd>
                    <dt>Mobile</dt>
                    <dd><input type='text' name='Mobile'></input></dd>
                    <dd className='text-danger'> <ErrorMessage name='Mobile'></ErrorMessage></dd>
                 </dl>
                 <button disabled={(form.isValid)?false:true} type='submit'>Submit</button>
                 <div className='mt-4 text-danger' style={{display:(form.isValid)?'none':'block'}}>
                    <h4>Please check the following errors</h4>
                    <ul>
                        {
                            object.keys(form.errors).map(key=>
                                <li key={key} >{form.errors[key]}</li>
                            )
                        }
                    </ul>
                 </div>
               </Form>
         }
            </Formik>
        </div>
    );
}