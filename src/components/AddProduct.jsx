import React, { useState } from "react";
import { Typography, Paper, Grid, TextField, Button } from "@mui/material";

const AddProduct = () => {
  // console.log("hello world");
  let paperStyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };
  let ok = {
    display: "block",
    width: "50%",
  };
  let [product, setproduct] = useState({
    title: "",
    price: 500,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: {
      rate: 0,
      count: 0,
    },
  });

  let handlechange =(e)=>{
    // console.log(e.target.value);
    // console.log(e.target.name);

    let{value,name}= e.target

    let field = name.split('rating.')[1]
    if(name.includes('rating.')){
     setproduct({
      ...product,
      rating:{
        ...product.rating,
        [field]:value

      }
     })
    
    }
    else{
      
      setproduct({
        ...product,
        [name]:value
  
      })
    }
   



  }


  let handle = (e)=>{
    e.preventDefault();


    fetch("http://localhost:5000/products",{
      method : "POST",
      headers :{
        "Content-Type":"application/json"
      },
      body : JSON.stringify(product)

    })
   .then(()=>{
    alert("Data added successfull")
    setproduct({
      title: "",
      price: 500,
      description:
        "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      category: "",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
      rating: {
        rate: 0,
        count: 0,

    }})
   })


  }

  return (
    <Paper elevation={20} style={paperStyle}>
      <Typography variant="h5" textAlign="center">
        Create New Product
      </Typography>
      <Grid component="form" style={{ display: "grid", gap: "10px" }} onSubmit={handle}>
        <TextField
          name="title"
          value={product.title}
          label="Title"
          variant="outlined"
          fullWidth
          onChange={handlechange}
        />
        <TextField
          name="category"
          value={product.category}
          label="Category"
          variant="outlined"
          fullWidth
          onChange={handlechange}
        />
        <Grid container spacing={2}>
          <Grid size={6}>
            <TextField
              name="rating.rate"
              value={product.rating.rate}
              type='number'
              label="Rate"
              variant="outlined"
              onChange={handlechange}
            />
          </Grid>
          <Grid size={6}>
            <TextField
              name="rating.count"
              value={product.rating.count}
              type='number'
              label="Count"
              variant="outlined"
              onChange={handlechange}
            />
          </Grid>
        </Grid>

        <Button type="submit" variant="contained" style={ok}>
          Add
        </Button>
      </Grid>
      {/* <Button variant="contained">Contained</Button> */}
    </Paper>
  );
};

export default AddProduct;
