import Parent from "./parent";
import Mycontext from "./mycontext";
import Stu from "./student";
function CApp(){
    const emp={
        name:"john",
        age:32
    }
    const stu={
        name:"chinnu",
        branch:"cse"
    }
    return(
        <>
        <Mycontext.Provider value={(emp,stu)}>
            <Parent />
            <Stu/>
        </Mycontext.Provider>

        </>
    )
}
export default CApp