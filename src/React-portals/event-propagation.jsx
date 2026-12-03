function EApp() {
    function parentClick() {
        alert("Parent Clicked");
    }
    function childClick() {
        alert("Child Clicked");
    }
    function buttonClick(event) {
        event.stopPropagation
        alert("Button Clicked");
    }
    return (
        <div onClick={parentClick}>
            <h1>Parent</h1>
            <div onClick={childClick}>
                <h2>Child</h2>
                <button onClick={buttonClick}>
                    Click Me
                </button>
            </div>
        </div>
    );
}
export default EApp;