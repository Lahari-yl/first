import { useRef ,useState} from "react";
function Counter(){
    const[count,setcount]=useState(0)
    const mynum=useRef(0)
    function click(){
        mynum.current=mynum.current+1
        console.log(mynum.current)
        setcount(mynum.current)
    }
    return(
        <>
        <h3>count:{count}</h3>
        <button onClick={click}>INC</button>
        </>
    )
}
export default Counter