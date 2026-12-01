
import React from "react";
function Student({ average, handleClick }) {
    console.log("Student Rendered");
    return (
        <>
            <h2>Student Details</h2>
            <h3>Average Marks: {average}</h3>
            <button onClick={handleClick}>
                Student Click
            </button>
        </>
    );
}
export default React.memo(Student);
