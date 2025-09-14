import axios from "axios";
import { useEffect, useState } from "react"

export function XMLdatabinding()
{
    const[product,setProduct]=useState({title:'',price:0, image:'' ,rating:{rate:0,ratings:0,reviews:0},offers:[]});
const[textStyle,setTextStyle]=useState('');
const[styleObj,setStyleObj]=useState({textAlign:'center',color:'red',border:'2px  solid red',padding:'20px'});
    /*function GetProduct()
    {
        var http =new XMLHttpRequest();
http.open("get","product.json",true);
http.send();
http.onreadystatechange=function()
{ 
    if (http.readyState===4)
    {
       const data= console.log(JSON.parse(http.responseText));
setProduct(data);
    }
}
    }*/
    useEffect(()=>
    {
        GetProduct();
        setTextStyle('fw-bold');
        
         /*fetch("product.json")
        .then(response => response.json())
        .then(data => setProduct(data));*/
    },[]);
    function GetProduct()
    {
        axios.get('product.json').then(response=>{setProduct(response.data);})
    }
    return(
    <div className="container-fluid">
        <h1 style={styleObj}>Axios Demo</h1>
        <div className="row">
            <div className="col-3">
                <img src={product.image} width="100%"/>
            </div>
            <div className="col-9">
                <div className={'fs-4 ${textStyle}' } >{product.title}</div>
                <div className="mt-2">
                <span className="badge bg-success rounded">{product.rating.rate}
                <span className="bi bi-star-fill"></span></span>
                <span className="mx-4 fw-bold text-secondary">{product.rating.ratings} ratings & {product.rating.reviews} reviews</span>
                </div>
                <div className="mt-3">
                    <div className="h1">{product.price.toLocaleString('en-us', {style:"currency",currency:"USD",minimumFractionDigits:0})}</div>
                </div>
                <div>
                    <h5>Available Offers</h5>
                    <ul className="list-unstyled">
                        {
                            product.offers.map(offer=><li className="bi my-3 text-success bi-tag-fill" key={offer} ><span className="text-secondary">{offer}</span> 
                               </li>)
                        }
                    </ul>
                </div>
            </div>
        </div>
    </div>
    )
}