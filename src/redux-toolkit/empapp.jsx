import { useSelector,useDispatch } from "react-redux";
import { addemp,delemp,updateemp } from "./empslicer";
function EApp(){
    const emp=useSelector(
        state=>state.employee.employes
    )
    const dispatch=useDispatch()
    function add() {
        dispatch(addemp({
            id: 3,
            name: "Kamal",
            salary: 35000
        }));
    }

    function update() {
        dispatch(updateemp({
            id: 1,
            name: "John Updated",
            salary: 40000
        }));
    }

    return (
        <>
            <h2>Employee Management</h2>
            <button onClick={add}>Add Employee</button>
            <button onClick={update}>Update Employee</button>
            {emp.map(emp => (
                <div key={emp.id}>
                    <h3>{emp.name}</h3>
                    <p>Salary: {emp.salary}</p>
                    <button
                        onClick={() =>
                            dispatch(delemp(emp.id))
                        }
                    >
                        Delete
                    </button>
                </div>
            ))}
        </>
    )
}
export default EApp