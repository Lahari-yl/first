
import usecounter from './usecounter';
function Counter() {
    const { count, increment, decrement, reset } = usecounter();
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}
export default Counter;