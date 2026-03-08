import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import {LifeLine} from "react-loading-indicators" 
import useFetch from "./custom-hook/usefetch";
import { MdOutlineAddShoppingCart } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Navigate, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'
import axios from "axios";
import {useDispatch,useSelector}from "react-redux"
import {addItem}from "../store/CartSlice"


const ProductList = () => {
  // let [data, setdata] = useState([]);
  // let[error,seterror]=useState("")
  // let[loading,setloading]=useState(true)
  // useEffect(() => {
  //   fetch("http://localhost:4000/products", { method: "GET" })
  //     .then((response) => {
  //       if (response.ok){
  //         return response.json();

  //       }
  //       else{
  //         throw new Error("search the proper data")
  //       }
  //     })
  //     .then((data) => {
  //       setdata(data.data);
  //     })
  //     .catch((error)=>{
  //       seterror(error.message);

  //     })
  //     .finally(()=>{
  //       setloading(false)

  //     });
  // }, []);

 let {data,error,loading,setdata}= useFetch("http://localhost:5000/products")
//  console.log(customhook);

let navi=useNavigate();

let handledelete =(id)=>{
  console.log(id);
  axios.delete(`http://localhost:5000/products/${id}`)
  .then(()=>{
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });
       let a = data.filter(product=>product.id!==id)
       setdata(a)

  })


    
}
let dispatch=useDispatch();
let y=useSelector((state)=>{return state.cart})  //start null

  if(loading){
    return (
    <div>
<LifeLine color="#32cd32" size="medium" text="Loading" textColor="" />
    </div>)
  }
  
  let addtocart =(product)=>{
    let check=y.some(pro=>pro.id === product.id)    //shirt===shirt
    console.log(check);

    if(!check){
      dispatch(addItem(product))
      Swal.fire({
        title: "success",
        text: "Your product is added",
        icon: "success"
      });

    }
    else{
      // alert("items already added")
      Swal.fire({
        title: "oops!",
        text: "already available",
        icon: "error",
        footer:"<p>Add some others product</p>"
      });
    }
  





  
  }

  return (

    <div>
      
      <h1 className="po">Productlist</h1>
      <span>create new product</span>
      <Button onClick={()=>{navi('/AddProduct')}}>create</Button>
      {
        data.length !==0 &&(
      <section className="re">
        {data.map((product) => (
          <Card key={product.id} style={{ width: "16rem" }} className="opy">
            <center>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ width: "9rem", height: "12rem" }}
              />
            </center>
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Card.Text>
              ${product.price}
              
              </Card.Text>
            </Card.Body>
            <Card.Footer
              style={{
                display: "flex",
                justifyContent: "space-evenly",
                alignItems: "center",
              }}
            >
              {/* <Card.Text>${product.price}</Card.Text> */}
              <Button variant="primary" onClick={()=>{addtocart(product)}}>x  
              <MdOutlineAddShoppingCart />
              </Button>
              <Button variant="secondary" onClick={()=>{navi(`/UpdateProduct/${product.id}`)}}>
              <FaEdit />
              </Button>
              <Button variant="danger" onClick={()=>{handledelete(product.id)}}>
              <MdDelete />
              </Button>
            </Card.Footer>
          </Card>
        ))}
      </section>

        )
      }
      {
        error && <p>{error} ....</p>
      }
    </div>
  );
};

export default ProductList;
