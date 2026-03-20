import { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {Atom} from 'react-loading-indicators';
import useFetch from "./useFetch";







function ProductList() {

    // let [products,setProducts]=useState([]);

    // let [err,setErr]=useState("");

    // let [isLoading,setIsLoading]=useState(true);

    // useEffect(()=>{
    //     fetch("https://fakestoreapi.com/products",{method: "GET"}).then((response)=> {return response.json()})
    //     .then((data)=> setProducts(data))
    //     .catch((error)=>
    //     {
    //       setErr(error.message)
    //     }
    //      )
    //      .finally(()=>
    //      {
    //       setIsLoading(false);
    //      }
    //      )

    // },[])

    let { products,err,isLoading }=useFetch("https://fakestoreapi.com/products");


    return(
        <>
        <h1>Product List</h1>

       { (isLoading)
         ? <center><Atom color="#32cd32" size="medium" text="" textColor="" /></center>
        
      :

        <section style={{display:"flex",width: "95%", flexWrap:"wrap",padding:"10px",gap:"20px",alignItems:"center",justifyContent:"center"
    }}>
            {products.map((product)=> {
                return <div>
                <Card style={{ width: "18rem",display:"flex",alignItems: "center",justifyContent:"center" }}>
                <Card.Img variant="top" src={product.image} style={{width:"9rem",height:"12rem"}} />
                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text style={{height:"100px",overflow:"scroll"}}>
                    {product.description}
                  </Card.Text>
                  
                </Card.Body>
                <Card.Footer style={{display:"flex",gap:"30px",alignItems:"center",justifyContent:"center",width:"100%"}}>
                    <div style={{fontSize: "20px",fontWeight:"bold"}}>${product.price}</div>
                <Button variant="primary">Add to Cart</Button>

                </Card.Footer>
              </Card></div>
            })}

            
        </section>
           } 

        {err && <div>{err}</div>}
        </>
    )
}


export default ProductList;