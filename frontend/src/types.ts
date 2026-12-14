export type Role = "buyer" | "seller";


export interface User  {
    name: string;
    email: string;
    photo?: string;
    role?: Role
}
export interface Shop{
    name: string;
    description?: string;
    category: string;
    owner: string;
    photo?: string;
    _id: string;
}
export interface Product{
    name: string;
    price: number;
    description: string;
    color? : string;
    size? : string;
    category: string;
    _id: string;
    shop: string;
    stock: number;
}
