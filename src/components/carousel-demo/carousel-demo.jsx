import { useEffect, useRef, useState } from "react"
import axios from 'axios'
export function CarouselDemo()
{
    const [product,setProduct]=useState({id:0,title:null,description:null,image:null,category:null,price:0,rating:{rate:0,count:0,}});
    const [status,setStatus]=useState(null);
    let productID=useRef(1);
    let thread=useRef(null);
    function LoadProductManually(id)
    {
       axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(response=>{
            setProduct(response.data);
        });
        setStatus('slideshow-manual');
    }
    function LoadProductAuto()
    {
         productID.current=productID.current+1;
         axios.get(`https://fakestoreapi.com/products/${productID.current}`)
        .then(response=>{
            setProduct(response.data);
        });
        setStatus('slideshow-Auto');
    }
    
    function ProductNextClick()
    {
      productID.current=productID.current+1;
      LoadProductManually(productID.current);
    }
    function ProductPrevClick()
    {
       productID.current=productID.current-1;
      LoadProductManually(productID.current);
    } 
    function handleSeekBar(e)
    {
        productID.current=e.target.value;
        LoadProductManually(productID.current);
    }
    function handlePlayClick()
    {
        thread.current=setInterval(LoadProductAuto,1000);
         setStatus('slideshow-Auto');
    }
    function handlePauseClick()
    {
        clearInterval(thread.current);
        setStatus('Slideshow -paused');
    }
    useEffect(()=>{
        LoadProductManually(1);
    },[]
    );
    return(
        <div className="container-fluid d-flex justify-content-center">
            <div className="card w-50 p-2 mt-4">
                <div className="card-header text-center">
                    <div>{product.title}</div>
                    <div className="fw-bold">{status}</div>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                          <button onClick={ProductPrevClick} className="btn btn-dark bi bi-chevron-left"></button>
                        </div>
                        <div className="col-10">
                          <img src={product.image} width="100%" height="400"></img>
                          <div className="mt-4">
                            <input type="range" className="form-range" onChange={handleSeekBar} min='1' max='20' value={productID.current}></input>
                          </div>
                        </div>
                        <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                          <button onClick={ProductNextClick} className="btn btn-dark bi bi-chevron-right"></button>
                        </div>
                    </div>
                </div>
                <div className="card-footer text-center">
                    <button onClick={handlePlayClick} className="btn btn-success bi bi-play"></button>
                    <button onClick={handlePauseClick} className="btn btn-danger mx-2 bi bi-pause"></button>
                </div>
            </div>
        </div>
    )
}