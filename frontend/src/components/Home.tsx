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
   void fetchProducts();
}, []);

    // style: 3D tilt. The pointer position inside the card is turned into two small rotation angles
    // (--rx, --ry) and a glare position (--mx, --my). CSS reads these variables, so this handler only sets numbers.
    const handleCardMove = (e: React.PointerEvent<HTMLLIElement>) => {
        if (e.pointerType !== "mouse") return;            // touch screens skip the tilt
        const card = e.currentTarget;
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;     // 0 (left edge) to 1 (right edge)
        const y = (e.clientY - box.top) / box.height;     // 0 (top edge) to 1 (bottom edge)
        card.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);    // left/right turn, max 7 degrees each way
        card.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);    // up/down turn
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
    };
    // style: when the pointer leaves, the card eases back to flat
    const handleCardLeave = (e: React.PointerEvent<HTMLLIElement>) => {
        const card = e.currentTarget;
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
    };
    return(
        <main className="page">
            <div className="home-header">
                {/* style: hero with soft animated glow orbs behind it */}
                <section className="home-hero">
                    <div className="home-orbs" aria-hidden="true"><span></span><span></span><span></span></div>
                    <p className="home-eyebrow">New arrivals</p>
                    <h2 className="home-title">Welcome to the Home Page</h2>
                    <p className="home-lead">Fresh products from independent shops, picked for you.</p>
                </section>
                {/* style: the ul becomes a responsive card grid (see .product-grid in index.css) */}
                <div>
                    <ul className="product-grid">
                        {products.map((product, index) => (<li className="product-card" key={product._id} style={{ "--i": index } as React.CSSProperties} onPointerMove={handleCardMove} onPointerLeave={handleCardLeave}>
                               {/* style: cursor glare layer, follows the pointer (see .product-glare) */}
                               <span className="product-glare" aria-hidden="true"></span>
                               {/* style: image area, a gradient placeholder until the photo story is done, with the stock badge on top */}
                               <div className="product-media">
                                   <span className={product.stock === 0 ? "product-stock product-stock-out" : product.stock <= 5 ? "product-stock product-stock-low" : "product-stock"}>
                                       {product.stock === 0 ? "Sold out" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
                                   </span>
                                   <span className="product-media-letter" aria-hidden="true">{product.name.charAt(0)}</span>
                               </div>
                               <div className="product-body">
                                   {/* style: small uppercase category label above the name */}
                                   <p className="product-category">{product.category}</p>
                                   <h3 className="product-name">{product.name}</h3>
                                   <p className="product-description">{product.description}</p>
                                   {/* style: colors as round swatches (same color table as the form chips), sizes as small pills */}
                                   <div className="product-options">
                                       {product.colors.length > 0 && (
                                           <div className="product-swatches">
                                               {product.colors.map((color: string) => (
                                                   <span className="swatch" data-color={color} title={color} key={color}></span>
                                               ))}
                                           </div>
                                       )}
                                       {product.sizes.length > 0 && (
                                           <div className="product-sizes">
                                               {product.sizes.map((size: string) => (
                                                   <span className="size-pill" key={size}>{size}</span>
                                               ))}
                                           </div>
                                       )}
                                   </div>
                                   {/* style: price pinned to the bottom of the card */}
                                   <p className="product-price">{product.price} <span className="product-price-currency">€</span></p>
                               </div>
                        </li>))}
                    </ul>
                </div>
            </div>
        </main>
    )
}