import ProductItem from "./ProductItem";

function ProductList({
    products,
    deleteProduct,
    editProduct
}) {
    return (
        <div>
            {
                products.map(product =>
                    <ProductItem
                        key={product._id}
                        product={product}
                        deleteProduct={deleteProduct}
                        editProduct={editProduct}
                    />
                )
            }
        </div>
    );
}
export default ProductList;