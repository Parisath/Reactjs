import React, { useEffect, useState } from "react";
import { Typography, Paper, Grid, TextField, Button } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
    let paperStyle = {
        width: 400,
        margin: "20px auto",
        padding: "20px",
      };
      let ok = {
        display: "block",
        width: "50%",
      };
      let [upproduct, setupproduct] = useState(null)
      let navigate=useNavigate();
    
    
      let handlechange =(e)=>{
        // console.log(e.target.value);
        // console.log(e.target.name);
    
        let{value,name}= e.target
    
        let field = name.split('rating.')[1]
        if(name.includes('rating.')){
         setupproduct({
          ...upproduct,
          rating:{
            ...upproduct.rating,
            [field]:value
    
          }
         })
        
        }
        else{
          
          setupproduct({
            ...upproduct,
            [name]:value
      
          })
        }
       
    
    
    
      }

      let {id}=useParams()

      useEffect(()=>{
        axios.get(`http://localhost:5000/products/${id}`)
        .then((res)=>{
            setupproduct(res.data);
        })

      },[])
    
    
      let update = (e)=>{
        e.preventDefault();
    
    
        fetch(`http://localhost:5000/products/${id}`,{
          method : "PUT",
          headers :{
            "Content-Type":"application/json"
          },
          body : JSON.stringify(upproduct)
    
        })
       .then(()=>{
        alert("Saved successfull")
        navigate('/Products')

        
       })
    
    
      }
      if(upproduct!==null){
          return (
            <Paper elevation={20} style={paperStyle}>
              <Typography variant="h5" textAlign="center">
               Update Product
              </Typography>
              <Grid component="form" style={{ display: "grid", gap: "10px" }} onSubmit={update}>
                <TextField
                  name="title"
                  value={upproduct.title}
                  label="Title"
                  variant="outlined"
                  fullWidth
                  onChange={handlechange}
                />
                <TextField
                  name="category"
                  value={upproduct.category}
                  label="Category"
                  variant="outlined"
                  fullWidth
                  onChange={handlechange}
                />
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <TextField
                      name="rating.rate"
                      value={upproduct.rating.rate}
                      type='number'
                      label="Rate"
                      variant="outlined"
                      onChange={handlechange}
                    />
                  </Grid>
                  <Grid size={6}>
                    <TextField
                      name="rating.count"
                      value={upproduct.rating.count}
                      type='number'
                      label="Count"
                      variant="outlined"
                      onChange={handlechange}
                    />
                  </Grid>
                </Grid>
        
                <Button type="submit" variant="contained" color="success" style={ok}>
                  Save
                </Button>
              </Grid>
              {/* <Button variant="contained">Contained</Button> */}
            </Paper>
          );

      }
      else{
        <div>
            <h1>Loading...</h1>
        </div>
      }
    
}

export default UpdateProduct