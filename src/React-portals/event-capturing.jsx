function Capture(){
    return(
        <div onClickCapture={()=>alert("parent clicked")}>
            <h3>parent</h3>
            <div onClickCapture={()=>alert("child clicked")}>
                <h3>child</h3>
                <button onClickCapture={()=>alert("button clicked")}>click me</button>
            </div>
        </div>
    )
}
export default Capture;