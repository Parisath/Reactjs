import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import Button from 'react-bootstrap/esm/Button';
import { Outlet,Link } from 'react-router-dom';

const Products = () => {
    let [count,setcount]=useState(0)
    let[count1,setcount1]=useState(0)
    useEffect(()=>{
        console.log("hello");
    })
  //   useEffect(()=>{
  //     console.log("hi da");   //initial run after that remove 
  // },[])
  useEffect(()=>{
    console.log("world");
},[count,count1])
// useEffect(()=>{
//   console.log("count1");
// },[count1])
// console.log("initial render");  //first run after that useeffect run
  return (
    <div>
        <Outlet/>
      
    
    </div>
  )
}

export default Products;