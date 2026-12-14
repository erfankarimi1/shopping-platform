import { useState, type SyntheticEvent} from "react"
// import { Shop } from "../types"
import { API_URL } from "../config";

export default function CreateShop(){
    const [shopName, setShopName] = useState ("");
    const [shopDescription, setShopDescription] = useState("");
    const [shopCategory, setShopCategory] = useState("");
    const [nameError, setNameError] = useState("");
    const [categoryError, setCategoryError] = useState("");
    const [descriptionError, setDescriptionError] = useState("");
    const [submitError, setSubmitError] = useState ("");
    const [successMessage, setSuccessMessage] = useState("");
  const handleOnSubmit = async (event: SyntheticEvent) => {
        event.preventDefault();
        setNameError("")
        setCategoryError("")
        setDescriptionError("")
        setSubmitError("")
        setSuccessMessage("");
        if(shopName === ""){
            setNameError("Please enter a Shop name")
            return;
        }
        if(shopName.length > 50){
            setNameError("Shop name must be 50 characters or fewer !")
            return;
        }
        if(shopCategory === "")
        {
            setCategoryError("Please choose a Category")
            return;
        }
        if(shopDescription.length > 300){
            setDescriptionError("Shop Description must be up to 300 characters or fewer !")
            return;
        }
        console.log(shopName,shopDescription,shopCategory)
        const response = await fetch(`${API_URL}/shops`, 
            {method:"POST",
            credentials: "include",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify({name: shopName, description:shopDescription, category:shopCategory})
        }
            )
        if(!response.ok){
            const data = await response.json();
            setSubmitError(data.error)
            return;
        }
        setSuccessMessage("Your Shop was Created")
    }
    return (
        <div className="page form-card">
            <h1>Create your shop</h1>
            <p className="form-subtitle">Tell buyers who you are. You can add products once your shop is set up.</p>
            <form className="form" onSubmit={handleOnSubmit}>
            <div className="field">
            <label htmlFor="shop-name-input">Name</label>
            <input  className="input" type="text" placeholder="Enter your shop name Here" 
                   id="shop-name-input"
                   value={shopName}
                   onChange={(e) => setShopName(e.target.value)}
                   maxLength={50}
                   />
            <p className="field-hint">{50 - shopName.length} Characters left</p>
            {nameError && <p className="field-error" role="alert">{nameError}</p>}
            </div>
            <div className="field">
            <label htmlFor="shop-description-input">Description</label>
            <input type="text" className="input shop-description" placeholder="Describe your Shop here"
                   id="shop-description-input"
                   value={shopDescription} 
                   onChange={(e) => setShopDescription(e.target.value)}
                   maxLength={300}
                   />
            <p className="field-hint">{300 - shopDescription.length} Characters left</p>
            {descriptionError && <p className="field-error" role="alert">{descriptionError}</p>}
            </div>
            <div className="field">
            <label htmlFor="shop-category">Category</label>
            <select className="input" id="shop-category" value={shopCategory} onChange={(e) => setShopCategory(e.target.value)}>
                <option value="">Choose a Category</option>
                <option value="Home & Kitchen">Home & Kitchen</option>
                <option value="Beauty & Skincare">Beauty & Skincare</option>
                <option value="Jewelry & Accessories">Jewelry & Accessories</option>
                <option value="Electronics">Electronics</option>
                <option value="Women Bags & Shoes">Women Bags & Shoes</option>
                <option value="Baby & Motherhood">Baby & Motherhood</option>
                <option value="Phone & Accessories">Phone & Accessories</option>
                <option value="Men's Underware & Sleepwear">Men's Underware & Sleepwear</option>
                <option value="Men's Clothing">Men's Clothing</option>
                <option value="Women Clothing">Women Clothing</option>
                <option value="Men's Bags & Shoes">Men's Bags & Shoes</option>
            </select>
            {categoryError && <p className="field-error" role="alert">{categoryError}</p>}
            </div>
            <button className="btn btn-primary btn-block" type="submit">Create Shop</button>
            {submitError && <p className="field-error" role="alert">{submitError}</p>}
            {successMessage && <p className="field-success" role="status">{successMessage}</p>}
            </form>
        </div>
    )

}