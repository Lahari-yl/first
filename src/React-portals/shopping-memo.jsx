
import { useState, useMemo, useCallback } from "react";
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Tablet", price: 15000 }
];
function SApp() {
    const [cart, setCart] = useState([]);

    const addToCart = useCallback((product) => {
        setCart(prev => [...prev, product]);
    }, []);
    const total = useMemo(() => {
        return cart.reduce(
            (sum, product) => sum + product.price,
            0
        );
    }, [cart]);
    return (
        <>
            <h1>Shopping Application</h1>
            <h2>Products</h2>
            {products.map(product => (
                <div key={product.id}>
                    <p>{product.name}</p>
                    <p>Price: ₹{product.price}</p>
                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            ))}
            <h2>Cart Items: {cart.length}</h2>
            <h2>Total Price: ₹{total}</h2>
        </>
    );
}

export default SApp;
