import {useState} from "react";
function DropDown() {
    const [show, setshow] = useState(false);
    return (
        <>
        <h2>Drop down list</h2>
        <button onMouseOver={()=>setshow(!show)}>put your mouse here \/</button>
        {show && <ul>
            <li>Option 1</li>
            <li>Option 2</li>
            <li>Option 3</li>
        </ul>}  
        </>
    )
}
export default DropDown;