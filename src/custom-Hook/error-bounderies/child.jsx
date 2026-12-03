function Student() {
    const student = {name:"john"};
    return (
        <>
            <h1>Student Details</h1>
            <h2>{student.age}</h2>
            <h2>{student.name}</h2>
        </>
    );
}

export default Student;