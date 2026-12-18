import { useState, type SyntheticEvent } from "react";
import { categories, colors, clothesSizes } from "../categories";
//import { Product } from "../types";
import { API_URL } from "../config";



export function CreateProduct(){
    const [productName, setProductName] = useState("")
    const [productDescription, setProductDescription] = useState("")
    const [productPrice, setProductPrice] = useState("")
    const [selectedColors, setSelectedColors] = useState <string[]> ([])
    const [selectedClothesSizes, setSelectedClothesSizes] = useState <string []> ([])
    const [stock, setStock] = useState ("");
    const [productCategory, setProductCategory] = useState("")



    const [productNameError, setProductNameError] = useState("")
    const [productDescriptionError,setProductDescriptionError] = useState ("");
    const [productPriceError,setProductPriceError] = useState ("");
    const [selectedColorsError,setSelectedColorsError] = useState <string[]> ([])
    const [selectedClothesSizesError,setSelectedClothesSizesError] = useState <string []> ([])
    const [stockError, setStockError] = useState ("");
    const [productCategoryError, setProductCategoryError] = useState ("");
    const [productSubmitError, setProductSubmitError] = useState ("");
    const [productSuccessMessage, setProductSuccessMessage] = useState ("");


const handleOnSubmit = async (event: SyntheticEvent) => {
    event.preventDefault();
    setProductSubmitError("");
    setProductSuccessMessage(""); // fix: hide the old green message when submitting again
    setProductCategoryError("");
    setProductNameError("");
    setProductDescriptionError("");
    setProductPriceError("");
    setSelectedColorsError([]);
    setSelectedClothesSizesError([]);
    setStockError("");

    if(productName === ""){
        setProductNameError("Product Name is required");
        return;
    }
    if(productDescription === ""){
        setProductDescriptionError("Please write a Product Description");
        return;
    }
    if(productPrice === ""){
           setProductPriceError("Product Price is required");
            return;
    }
    if(Number(productPrice) <= 0){
            setProductPriceError("Product Price must be greater than 0")
            return;
    }
    // change: removed the "select at least one size" check, size is optional now
    if(selectedColors.length === 0){
        setSelectedColorsError(["Please select at least one color"]);
        return;
    }
    
    if(stock === ""){
        setStockError("Stock is required");
        return;
    }
    if(Number(stock) < 0){
        setStockError("Stock cannot be negative");
        return;

    }
    if(productCategory === ""){
        setProductCategoryError("Product Category is required");
        return;
    }
    const response = await fetch (`${API_URL}/products`, // fix: removed the stray space before /products

        {
            method : "POST",
            credentials: "include",
            headers :{"Content-Type": "application/json"},
            body: JSON.stringify({name: productName, description: productDescription, category: productCategory, price: productPrice, stock: stock, colors: selectedColors, sizes: selectedClothesSizes})
         }
    )
    if(!response.ok){
        const data = await response.json();
        setProductSubmitError(data.error)
        return;
  }
  setProductSuccessMessage("Product added successfully");
  // fix: the form is cleared only after the server accepted the product (was at the top, so it wiped input on errors)
  setProductName("");
  setProductDescription("");
  setProductPrice("");
  setSelectedColors([]);
  setSelectedClothesSizes([]);
  setStock("");
  setProductCategory("");
}


    return(
    <main className="page form-card form-card-wide">
            <h1>Add a product</h1>
            <p className="form-subtitle">Fill in the details buyers will see on your product page.</p>
            <form className="form" onSubmit={handleOnSubmit}>
            <div className="field">
            <label htmlFor="product-name-input">Product Name: </label>
            <input className="input" type="text" id="product-name-input" 
                    placeholder="Enter the Product Name here..."
                    maxLength={100} 
                    value={productName} 
                    onChange={(e) => setProductName(e.target.value)}/>
            {/* error message styled with .field-error */}
            {productNameError && <p className="field-error" role="alert">{productNameError}</p>}
            </div>

            <div className="field">
            <label htmlFor="product-description-input">Product Description: </label>
            <input className="input" type="text"
                   id="product-description-input" 
                   placeholder="Enter the Product Description here..." 
                   maxLength={400}
                   value={productDescription} 
                   onChange={(e) => setProductDescription(e.target.value)}/>
            {/* error message styled with .field-error */}
            {productDescriptionError && <p className="field-error" role="alert">{productDescriptionError}</p>}
            </div>

            <div className="field">
            <label htmlFor="product-price-input">Product Price: </label>
            {/* style: wrapper puts the € sign inside the input, on the right */}
            <div className="input-suffix">
            <input className="input" type="number" 
                   id="product-price-input" 
                   placeholder="Enter the Product Price here..."
                   value={productPrice} 
                   onChange={(e) => setProductPrice(e.target.value)}
                   />
            <span className="input-suffix-sign" aria-hidden="true">€</span>
            </div>
            {/* error message styled with .field-error */}
            {productPriceError && <p className="field-error" role="alert">{productPriceError}</p>}
            </div>

            <div className="field">
            <p className="field-title">Size (optional): {selectedClothesSizes.join(",")}</p> {/* change: label says size is optional */}
            <div className="chip-group">
             {clothesSizes.map((clothesSize) => (
                <label  className="chip" key={clothesSize}>
                    <input className="chip-input" type="checkbox" 
                    checked={selectedClothesSizes.includes(clothesSize)} // fix: controlled checkbox so the reset unchecks it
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
            {/* one .field-error message per entry in the array */}
            {selectedClothesSizesError.map((msg) => <p className="field-error" role="alert" key={msg}>{msg}</p>)}
            </div>

            <div className="field">
            <p className="field-title">Color: {selectedColors.join(",")}</p>
            <div className="chip-group">
            {colors.map((color) => (
                <label  className="chip" data-color={color} key={color}>
                    <input className="chip-input" type="checkbox" 
                    checked={selectedColors.includes(color)} // fix: controlled checkbox so the reset unchecks it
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
            {/* one .field-error message per entry in the array */}
            {selectedColorsError.map((msg) => <p className="field-error" role="alert" key={msg}>{msg}</p>)}
            </div>

            <div className="field">
            <label htmlFor="product-stock-input">Stock: </label>
            <input className="input" type="number"  id="product-stock-input" min={0} placeholder="How many do you have ?" value={stock} onChange={(e) => setStock(e.target.value)}/> 
            <p className="field-hint">{stock} left</p>
            {/* error message styled with .field-error */}
            {stockError && <p className="field-error" role="alert">{stockError}</p>}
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
            {/* error message styled with .field-error */}
            {productCategoryError && <p className="field-error" role="alert">{productCategoryError}</p>}
            </div>
        {/* server error shown above the button */}
        {productSubmitError && <p className="field-error" role="alert">{productSubmitError}</p>}
        {/* green success message, styled with .field-success */}
        {productSuccessMessage && <p className="field-success" role="status">{productSuccessMessage}</p>}
        {/* style: "button" class did not exist; now uses the same btn classes as the Create Shop button */}
        <button type="submit" className="btn btn-primary btn-block">Add product</button>
        </form>
    </main>    
    )
}