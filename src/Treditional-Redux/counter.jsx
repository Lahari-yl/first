import { useSelector, useDispatch } from "react-redux";
import { Inc, Dec, Res } from "./action-type";

function Counter() {

    const count = useSelector(state => state.count);
    const dispatch = useDispatch();

    return (
        <>
            <h2>Count: {count}</h2>

            <button onClick={() => dispatch({ type: Inc })}>
                Inc
            </button>

            <button onClick={() => dispatch({ type: Dec })}>
                Dec
            </button>

            <button onClick={() => dispatch({ type: Res })}>
                Reset
            </button>
        </>
    );
}

export default Counter;