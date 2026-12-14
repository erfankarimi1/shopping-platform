import { useState } from "react";
import { categories, colors, clothesSizes } from "../categories";
//import { Product } from "../types";

export function CreateProduct(){
    const [productName, setProductName] = useState("")
    const [productDescription, setProductDescription] = useState("")
    const [productPrice, setProductPrice] = useState("")
    const [selectedColors, setSelectedColors] = useState <string[]> ([])
    const [selectedClothesSizes, setSelectedClothesSizes] = useState <string []> ([])
    const [stock, setStock] = useState ("");
    const [productCategory, setProductCategory] = useState("")

    return(
    <main className="page form-card form-card-wide">
            <h1>Add a product</h1>
            <p className="form-subtitle">Fill in the details buyers will see on your product page.</p>
            <form className="form">
            <div className="field">
            <label htmlFor="product-name-input">Product Name: </label>
            <input className="input" type="text" id="product-name-input" 
                    placeholder="Enter the Product Name here..."
                    maxLength={100} 
                    value={productName} 
                    onChange={(e) => setProductName(e.target.value)}/>
            </div>

            <div className="field">
            <label htmlFor="product-description-input">Product Description: </label>
            <input className="input" type="text"
                   id="product-description-input" 
                   placeholder="Enter the Product Description here..." 
                   maxLength={400}
                   value={productDescription} 
                   onChange={(e) => setProductDescription(e.target.value)}/>
            </div>

            <div className="field">
            <label htmlFor="product-price-input">Product Price: </label>
            <input className="input" type="number" 
                   id="product-price-input" 
                   placeholder="Enter the Product Price here..."
                   value={productPrice} 
                   onChange={(e) => setProductPrice(e.target.value)}
                   />
            </div>

            <div className="field">
            <p className="field-title">Size: {selectedClothesSizes.join(",")}</p>
            <div className="chip-group">
             {clothesSizes.map((clothesSize) => (
                <label  className="chip" key={clothesSize}>
                    <input className="chip-input" type="checkbox" 
                    onChange={ (e)=> {
                        if(e.target.checked){
                        setSelectedClothesSizes([...selectedClothesSizes, clothesSize])
                        }
                        else{
                            const withoutClotheSize  =  selectedClothesSizes.filter((cs) => cs !== clothesSize )
                            setSelectedClothesSizes(withoutClotheSize)
                        }
                    }}  
                />
                    <span className="chip-text">{clothesSize}</span>
                </label>
            ))}
            </div>
            </div>

            <div className="field">
            <p className="field-title">Color: {selectedColors.join(",")}</p>
            <div className="chip-group">
            {colors.map((color) => (
                <label  className="chip" data-color={color} key={color}>
                    <input className="chip-input" type="checkbox" 
                    onChange={ (e)=> {
                        if(e.target.checked){
                        setSelectedColors([...selectedColors, color])
                        }
                        else{
                            const withoutColor  =  selectedColors.filter((c) => c !== color )
                            setSelectedColors(withoutColor)
                        }
                    }}  
                />
                    <span className="chip-swatch" aria-hidden="true"></span>
                    <span className="chip-text">{color}</span>
                </label>
            ))}
            </div>
            </div>

            <div className="field">
            <label htmlFor="product-stock-input">Stock: </label>
            <input className="input" type="number"  id="product-stock-input" min={0} placeholder="How many do you have ?" value={stock} onChange={(e) => setStock(e.target.value)}/> 
            <p className="field-hint">{stock} left</p>
            </div>

            <div className="field">
            <label htmlFor="product-category">Category</label>
            <select  className="input" id="product-category" 
            value={productCategory} 
            onChange={(e) => setProductCategory(e.target.value)}>
                <option value="">Choose a Category</option>
                {categories.map((categorie) => (
                    <option key={categorie} 
                     value={categorie} 
                    > 
                    {categorie}</option>
                ))}
            </select>
            </div>
        
        </form>
    </main>    
    )
}