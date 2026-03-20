import { useState, useEffect } from "react";
import axios from "axios";



export default function useFetch(url){

    let [products,setProducts]=useState([]);

    let [err,setErr]=useState("");

    let [isLoading,setIsLoading]=useState(true);

// useEffect(()=>{

//     let response= async () => 
//     {
//     try{  
//         let newData=await fetch(url);
//         if(newData.ok)
//         {
//         let data=await newData.json();
//         setProducts(data);
//         }
//         else {
//             throw new Error("The requested data not found");
//         }

//     }
//     catch(error){
//          setErr(error.message);
//     }
//     finally{
//         setIsLoading(false);
//     }
// };
// response()
// },[]);
// return { products,err,isLoading }; 



useEffect(()=> {

   let fetchApi= async ()=>
   {

    try {
        let response= await axios.get(url)
        setProducts(response.data);

    }

    catch(error){
         setErr(error.message);
    }

    finally{
         setIsLoading(false);
    }
}
fetchApi()
},[])

return { products, err, isLoading };
}