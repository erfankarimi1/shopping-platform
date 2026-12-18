import {useEffect, useState} from "react";
import {API_URL} from "../config.js";
export default function Home(){

    const [products, setProducts] = useState<any[]>([]); // change: typed the state (it was inferred as never[], which broke the build)

useEffect(() => {
    const fetchProducts = async () => {
        const response = await fetch (`${API_URL}/products`);
        const data = await response.json();
        setProducts(data);
    }
    fetchProducts();
}, []);
    return(
        <main className="page">
            <div className="home-header">
                <h2>Welcome to the Home Page</h2>
                {/* style: the ul becomes a responsive card grid (see .product-grid in index.css) */}
                <div>
                    <ul className="product-grid">
                        {products.map((product) => (<li className="product-card" key={product._id}>
                               {/* style: name and price share the top row, category is a small badge */}
                               <div className="product-card-top">
                                   <h3 className="product-name">{product.name}</h3>
                                   <p className="product-price">{product.price} €</p>
                               </div>
                               <p className="product-category">{product.category}</p>
                               <p className="product-description">{product.description}</p>
                               {/* style: small labels so sizes and colors read as details */}
                               <p className="product-meta"><span className="product-meta-label">Sizes</span> {product.sizes.join(",")}</p>
                               <p className="product-meta"><span className="product-meta-label">Colors</span> {product.colors.join(",")}</p>
                               <p className="product-meta"><span className="product-meta-label">Stock</span> {product.stock}</p>
                        </li>))}
                    </ul>
                </div>
            </div>
        </main>
    )
}