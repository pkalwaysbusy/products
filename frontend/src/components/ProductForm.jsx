import { useState, useEffect } from "react";

function ProductForm({
    addProduct,
    updateProduct,
    editingProduct
}) {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        if (editingProduct) {
            setName(editingProduct.name);
            setPrice(editingProduct.price);
        } else {
            setName("");
            setPrice("");
        }
    }, [editingProduct]);

    function handleSubmit(e) {
        e.preventDefault();
        if (name.trim() === "" || price.trim() === "") {
            alert("Enter Name and Price");
            return;
        }
        if (editingProduct) {
            // UPDATE
            updateProduct({
                _id: editingProduct._id,
                name,
                price: Number(price)
            });
        } else {
            // ADD
            addProduct({
                name,
                price: Number(price)
            });
        }
        setName("");
        setPrice("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br /><br />
            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <br /><br />
            <button type="submit">
                {editingProduct ? "Update" : "Add"}
            </button>
        </form>
    );
}
export default ProductForm;