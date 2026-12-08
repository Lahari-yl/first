function Child(){
    const stu={
        name:"john",
        age:20,
        address:"hyd"
    }
    return(
        <>
        <h3>Student details:</h3>
        <button onClick={()=>senddata(stu)}>send data</button>
        </>
    )
}
export default Child;