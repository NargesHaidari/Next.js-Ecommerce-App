export default function Product({product}){
    return(
        <div className="bg-green-100">
            <p>{product.name}</p>
            <p>${product.price}</p>
            <p>{product.category}</p>
            <p>stock: {product.stock}</p>
            <p>{product.description}</p>
        </div>
    )
}