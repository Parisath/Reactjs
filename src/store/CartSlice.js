import {createSlice} from "@reduxjs/toolkit"
let web=JSON.parse(localStorage.getItem("cart"))
const cartSlice =  createSlice({
    name :"cart",
    initialState : web,
    reducers :{
        addItem(state,actions){
            // console.log(actions.payload);
            state.push(actions.payload)
            localStorage.setItem("cart",JSON.stringify([...state]))


        },
        removeItem(state,actions){
            let iid=actions.payload
            let newproducts=state.filter(pro=>pro.id !==iid)
            localStorage.setItem("cart",JSON.stringify([...newproducts]))
            return newproducts
        }
    }

})
export default cartSlice.reducer

export let{addItem,removeItem}=cartSlice.actions