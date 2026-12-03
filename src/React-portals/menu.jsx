import { useState } from "react";
import { createPortal } from "react-dom";
function Drawer({ close }) {
    return createPortal(
        <div className="drawer">
            <button onClick={close}>Close</button>
            <h3>Dashboard Menu</h3>
            <p>Home</p>
            <p>Employees</p>
            <p>Settings</p>
        </div>,
        document.getElementById("drawer-root")
    );
}
function DApp() {
    const [show, setShow] = useState(false);
    return (
        <>
            <h1>Admin Dashboard</h1>
            <button onClick={() => setShow(true)}>
                Open Menu
            </button>
            {show && <Drawer close={() => setShow(false)} />}
        </>
    );
}
export default DApp;