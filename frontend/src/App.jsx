import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

const BASE_URL = import.meta.env.VITE_API_URL;


function App() {

    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);

    async function fetchProducts() {
        const response = await fetch(`${BASE_URL}/products`);
        const data = await response.json();
        setProducts(data);
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    async function addProduct(product) {
        await fetch(`${BASE_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });
        fetchProducts();
    }

    async function deleteProduct(id) {
        await fetch(`${BASE_URL}/products/${id}`, {
            method: "DELETE"
        });
        fetchProducts();
    }

    function editProduct(product) {
        setEditingProduct(product);

    }

    async function updateProduct(product) {
        await fetch(`${BASE_URL}/products/${product._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });
        setEditingProduct(null);
        fetchProducts();
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Product Manager</h1>
            <ProductForm
                addProduct={addProduct}
                updateProduct={updateProduct}
                editingProduct={editingProduct}
            />
            <hr />
            <ProductList
                products={products}
                deleteProduct={deleteProduct}
                editProduct={editProduct}
            />
        </div>
    );
}
export default App;