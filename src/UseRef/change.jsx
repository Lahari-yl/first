import { useRef,useState } from "react";
function Change() {
    const count = useRef(0);
    const[counter,setcounter]=useState(0)

    function change() {
        count.current++;
        console.log(count.current);
        setcounter(counter+1)
    }
    return (
        <>
            <h2>{count.current}</h2>
            <h4>count:{counter}</h4>
            <button onClick={change}>INC</button>
        </>
    );
}

export default Change;