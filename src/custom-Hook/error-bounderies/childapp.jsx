import ErrorBoundary from "./error";
import Student from "./child";

function CApp() {

    return (
        <>
            <h1>My Application</h1>

            <ErrorBoundary>
                <Student />
            </ErrorBoundary>

            <h2>Welcome to React</h2>
        </>
    );
}
export default CApp;