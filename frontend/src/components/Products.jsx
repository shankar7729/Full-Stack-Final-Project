
import axios from "axios";
import { useEffect, useState } from "react";

export default function Products(){
  const [products,setProducts]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/products")
    .then(res=>setProducts(res.data));
  },[]);

  return (
    <div>
      <h2>Products</h2>
      {products.map(p=>(
        <div key={p._id}>{p.name} - ₹{p.price}</div>
      ))}
    </div>
  );
}
