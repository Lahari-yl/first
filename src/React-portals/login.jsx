import {useState} from "react";
import{createPortal} from "react-dom";
function Login({close}){
    return createPortal(
        <div className="login">
            <h1>Login</h1>
            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />
            <button>Login</button>
            <button onClick={close}>Close</button>
        </div>,
        document.getElementById("portal-root")
    );
}
function LApp(){
    const [showLogin, setShowLogin] = useState(false);
    return(
        <div className="App">
            <h1>Welcome to My App</h1>
            <button onClick={()=>setShowLogin(true)}>Open Login</button>
            {showLogin && <Login close={() => setShowLogin(false)} />}
        </div>
    );
}
export default LApp;