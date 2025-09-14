import { useState } from "react"
import './mouse-animations.css';
export function MouseAnimation()
{
    const[styleObj,setstyleObj]=useState({animationName:'Spin',animationDuration:'5s',animationIterationCount:'infinite',animationTimimgFunction:'linear'});
    function handleMouseDown()
    {
      setstyleObj({animationName:'Spin',animationDuration:'1s',animationIterationCount:'infinite',animationTimimgFunction:'linear'})
    }
    function handleMouseUp()
    {
      setstyleObj({animationName:'Spin',animationDuration:'5s',animationIterationCount:'infinite',animationTimimgFunction:'linear'})
    }
    return(
        <div className="d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
            <div>
                <img style={styleObj} onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} src="react.svg" width="200" height="200"/>
            </div>
        </div>
    )
}