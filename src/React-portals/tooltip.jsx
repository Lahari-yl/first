import {useState} from "react";
function Tooltip() {
    const [show, setShow] = useState(false);
    return (
        <>
        <h3>tool tip</h3>
            <button onMouseOver={()=>setShow(true)} onMouseOut={()=>setShow(false)}>Hover for information</button>
            {show && <p>this is tooltip</p>}
            </>
    )
}
export default Tooltip;