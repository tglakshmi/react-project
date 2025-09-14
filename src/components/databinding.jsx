import { useEffect,useState } from "react";

export function DataBinding()
{
     /*const uname="geetha";*/
     const [getname,setName] =useState('');
     const [price,setPrice]=useState(0);
     const [product,setProduct]=useState('');
     const [views]=useState(5600050);
     const [stock]=useState(true);
     const[discount,setDiscount]=useState();
     const[categories]=useState(['all','LG','Apple','Samsung']);
     useEffect(()=>{
        setName('Geetha');
        setPrice(5000);
        setProduct('Samsung');
        setDiscount(parseInt(prompt("Enter Discount")));
     },[]);
     const bgstyle="bg-danger";
     
   return(
   <div className="container-fluid">
    <h2 className={`text-center text-warning p-3 ${bgstyle}`}>Data Binding</h2>
<p>Hello {getname} </p>
<input type='text' value={getname}></input>
<div>
    <dl>
        <dt>Product Name</dt>
        <dd>{product}</dd>
        <dt>Product price</dt>
        <dd>{price.toLocaleString('en-us',{style:'currency',currency:'usd'})}</dd>
        <dt>Views</dt>
        <dd>{views.toLocaleString('en-us',{notation:'compact'})}</dd>
        <dt>Stock</dt>
        <dd> {(stock===true)?'Available' :'Out of stock'}</dd>
        <dt>Discount</dt>
        <dd>{(discount===null)?'not defined':discount}</dd>
        <dt>Categories</dt>
        <dd><ol>{categories.map(category=><li>{category}</li>)}</ol></dd>
    </dl>
</div>
</div>
        )

}