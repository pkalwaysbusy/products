function ProductItem({
    product,
    deleteProduct,
    editProduct
}) {

    return (
        <div style={{ marginBottom: "10px" }}>
            <strong>{product.name}</strong>
            {" "}₹{product.price}
            {" "}
            <button
                onClick={() => editProduct(product)}
            >
                Edit
            </button>
            {" "}
            <button
                onClick={() => deleteProduct(product._id)}
            >
                Delete
            </button>
        </div>
    );
}
export default ProductItem;