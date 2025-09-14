export function ButtonDemo()
{
    function handleDoubleclick()
    {
        window.open('m1.png','Mobile','width:400 height:400');
    }
    function handleContextMenu()
    {
        document.oncontextmenu=function()
        {
            alert("Right Click is not allowed");
            return false;
        }
    }
    return(
        <div onContextMenu={handleContextMenu} className="container-fluid">
           <h2>Button Events</h2>
           <img onDoubleClick={handleDoubleclick} src="m1.png" width='150' height='150'/>
           <p>Double click to view Large</p>
        </div>
    )
}