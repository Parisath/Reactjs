import React from 'react'
import{useDispatch, useSelector} from "react-redux"
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { MdDelete } from "react-icons/md";
import { removeItem } from '../store/CartSlice';

const WishList = () => {
    let b=useSelector((state)=>{return state.cart})
    console.log(b);
     
    let point=useDispatch()
    let handledelete =(reduxId)=>{
        point(removeItem(reduxId))

    }
  return (
    <div>
      
    <h1 className="po">Productlist</h1>
    <span>create new product</span>
    <Button onClick={()=>{navi('/AddProduct')}}>create</Button>
    {
      b.length !==0 ?(
    <section className="re">
      {b.map((product) => (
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
           
            <Button variant="danger" onClick={()=>{handledelete(product.id)}}>
            <MdDelete />
            </Button>
          </Card.Footer>
        </Card>
      ))}
    </section>

      ):
      <h1>Please purchase something.....</h1>
    }
    {/* {
      error && <p>{error} ....</p>
    } */}
  </div>
  )
}

export default WishList