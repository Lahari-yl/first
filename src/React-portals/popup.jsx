import { createPortal } from "react-dom";
function Popup() {

    return createPortal(
        <button onClick={(e) => e.stopPropagation()}>
            Click Popup
        </button>,
        document.getElementById("portal-root")
    );
}
function PApp() {
    function parentClick() {
        alert("Parent Clicked");
    }
    return (
        <div onClick={parentClick}>

            <h1>React Portal</h1>

            <Popup />

        </div>
    );
}
export default PApp;