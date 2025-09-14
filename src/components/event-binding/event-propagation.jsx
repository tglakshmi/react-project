import {useState} from "react";
export function EventPropaga()
{
    const[uname,setUname]=useState('');
    const[msg,setMsg]=useState('null');
    function NavClick()
    {
        alert("Nav Clicked");
    }
    function SearchClick(e)
    {
        e.stopPropagation();
        alert("Search Clicked");
    }
    function SubmitClick(e)
    {
        e.preventDefault();
        alert('Form Submitted');
    }
    function handleNameChange(e)
    {
        setUname(e.target.value);
    }
    function verifyName(e)
    {
       if(e.target.value==='Geetha')
       {
        setMsg("Name already taken-Try Another");
       }
       else
        setMsg("Name Available");
    }
    function handleBlur(e)
    {
        setMsg('');
    }
    return(
        <div className="container-fluid">
            <nav onClick={NavClick} className="p-2 border border-2 border-dark m-4">
                <h2>Amazon</h2>
                <button onClick={SearchClick} className="btn bi bi-search btn-warning"></button>
            </nav>
            <section className="m-4">
                <form onSubmit={SubmitClick}>
                    <h3>Username</h3>
                    <input type='text' name='user' onBlur={handleBlur} onKeyUp={verifyName} value={uname} onChange={handleNameChange}></input>
                    <span>{msg}</span>
                    <button type='submit'>Submit</button>
                    <h2>Hello ! {uname}</h2>
                                    </form>
                           </section>
                            
        </div>
    )
}