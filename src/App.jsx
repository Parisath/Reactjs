import TodoApp from "./components/TodoApp.jsx";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx"
import Products from "./components/Products.jsx"
import SignUp from "./components/SignUp.jsx"
import ProductList from "./components/ProductList.jsx"
import ProductDetails from "./components/ProductDetails.jsx"
import {BrowserRouter as Router,Routes,Route,Link}from "react-router-dom"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import NavBar from "./components/NavBar.jsx";
import './App.css';
import NotFound from "./components/NotFound.jsx";
import AddProduct from "./components/AddProduct.jsx";
import UpdateProduct from "./components/UpdateProduct.jsx";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import  WishList from "./components/WishList";


if(!localStorage.getItem("cart")){

  localStorage.setItem("cart",JSON.stringify([]))
}

// let data=JSON.parse(localStorage.getItem("cart"))
// console.log(data);


function App() {
  let user="ram";
  return (
    <div className="one">
    <Router>
        <NavBar />
            <Routes>
                <Route path="/" element={ <Home />}/>
                <Route path="/Products" element={ <Products />}>
                  <Route index element={<ProductList />}/>
                  <Route path="ProductList" element={<ProductList />}/>
                  <Route path="ProductDetails" element={<ProductDetails />}/>
                </Route>
                <Route path="/Login/:newuser" element={<Login />}/>
                <Route path="/SignUp" element={< SignUp/>}/>
                <Route path="/TodoApp" element={<TodoApp />}/>
                <Route path="/AddProduct"  element={<AddProduct />}/>
                <Route path="/UpdateProduct/:id"  element={<UpdateProduct />}/>
                <Route path="/WishList"  element={<WishList />}/>
                <Route path="*" element={<NotFound />}/>
            </Routes>
          
        </Router>
   
    </div>


  )

}

export default App;