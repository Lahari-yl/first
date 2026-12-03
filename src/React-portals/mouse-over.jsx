import { useState } from "react";
import { createPortal } from "react-dom";

function Tooltip() {
    const [show, setShow] = useState(false);

    return (
        <>
            <button
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
            >
                Hover for information
            </button>

            {show &&
                createPortal(
                    <div className="tooltip">
                        Enter your employee ID here.
                    </div>,
                    document.getElementById("tooltip-root")
                )
            }
        </>
    );
}
export default Tooltip;