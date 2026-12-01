import { createPortal } from "react-dom"
function EApp() {
    return (
        <div onClick={() => console.log("Parent Clicked")}>
            <h1>Parent Component</h1>
            {createPortal(
                <button onClick={() => console.log("Button Clicked")}>
                    Portal Button
                </button>,
                document.getElementById("portal")
            )}
        </div>
    )
}
export default EApp;