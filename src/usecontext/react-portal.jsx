import { createPortal } from "react-dom";

function PApp() {
    return createPortal(
        <h1>Hello Portal</h1>,
        document.getElementById("portal-root")
    );
}

export default PApp;