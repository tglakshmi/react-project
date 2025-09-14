import { useEffect, useState } from "react"

export function AmazonDataBinding(){
    const[categories]=useState(['All','Electronics','Clothes','Footwear','Accessories']);
    const[product]=useState({Name:'Samsung',Model:'M10',Price:20000,ShippedTo:['Delhi','Hyderabad','Chennai',
        'Mumbai'],Rating:{rate:4.5,count:500}
    });
    const[electronics]=useState([{Name:'WashingMachine',Price:25000},
        {Name:'Refriferator',Price:'50000'},
        {Name:'Television',Price:'75000'}]
    );
    const[data]=useState([
        {prodcategory:'Electronics',proditems:['Televisions','Mobiles','KitchenAccessories']},
        {prodcategory:'Fashion',proditems:['Footwear','Handbags','Cosmotics']}
]);
    useEffect(()=>{

        },[]);
    return(
        
        <div className="container-fluid">
        <header className="mt-4 p=4 d-flex justify-content-between border border-2">
           <div className="h3 mx-4">Amazon</div>
           <nav>
            {
            categories.map((category,i)=><span className="mx-4" key={i}><a href="#">{category}</a></span>)
                        }
           </nav>
           <div>
              <span className="bi bi-heart"></span>
              <span className="bi bi-cart mx-4"></span>
            </div>
        </header>
        <div >
            <h3>Product Details</h3>
            <dl>
                <dt>Product Name</dt>
                <dd>{product.Name}</dd>
                <dt>Product Model</dt>
                <dd>{product.Model}</dd>
                <dt>Product Price</dt>
                <dd>{product.Price}</dd>
                <dt>Shipped to</dt>
                <dd>
                    <ul>
                    {
                        product.ShippedTo.map(cities=><li key='cities'>{cities}</li>)
                    }
                    </ul>
                </dd>
                <dt>Rating</dt>
                <dd>{product.Rating.rate}<span className="bi bi-star-fill text-success"></span>
                {product.Rating.count}
                </dd>
            </dl>
        </div>
        <div>
            <h3 className="d-flex justify-content-center">Electronics Product Table</h3>
            <table className="table table-hover">
<thead>
    <tr>
    <td className="h2">Product Name</td>
    <td className="h2">Price</td>
    <td className="h2">Actions</td>
    </tr>
</thead>
<tbody>
    {electronics.map((ElectronicProduct,i)=>(<tr key={i}><td>{ElectronicProduct.Name}</td>
    <td>{ElectronicProduct.Price}</td>
    <td><button className="btn btn-fill-warning bi bi-pen-fill"></button></td>
    <td><button className="btn btn-fill-danger bi bi-trash mx-2"></button></td>
    </tr>))}
</tbody>
            </table>
        </div>
        <div>
            <h2>Product Categories</h2>
            <ol>
                {
                    data.map(item=>
                    <li key={item}>
                       {item.prodcategory}
                       <ul>
                        {item.proditems.map(
                            prod=><li>{prod}</li>
                        )
                    }
                       </ul>
                    </li>
                    )
                }
            </ol>
   </div>
   <div>
    <select >
        {
        data.map(item=>
        
         <optgroup key={item} label={item.prodcategory}>
            {
                item.proditems.map(product=><option key={product}>{product}</option>)
            }
         </optgroup>   
        )
    }
    </select>
   </div>
        </div>
    )
}
