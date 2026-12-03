import useAPI from "./useAPI";
function Api(){
    const user=useAPI();
    return(
        <>
            <h1>API</h1>
            {
                user.map((item)=>(
                    <div key={item.id}>
                        <h2>{item.name}</h2>
                        <p>{item.email}</p>
                    </div>
                ))
            }
        </>
    );
}
export default Api;