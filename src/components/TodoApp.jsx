import React, { useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { IoAddOutline } from "react-icons/io5";

// import styled from "styled-components";
// import CounterApp from "./CounterApp";

// let heading = {
//   backgroundColor: "green",
//   color: "white",
//   boxShadow: "10px 10px 5px black",
//   };

//   let Button = styled.button`
//     color: white;
//     background-color: red;
//     height: 50px;
//     width: 50px;
//   `;

//   let NewButton = styled(Button)
//   `boxshadow:10px 10px 5px black;
//   background-color:yellow;
//   `;

// let Button =styled.button
// `color:white;
// background-color:blue;
// height:100px;
// width:100px;
// `

const Content = () => {
  let [li, setli] = useState([
    { id: 1, label: "html & css", checked: true },
    { id: 2, label: "js", checked: true },
    { id: 3, label: "Reactjs", checked: false },
  ]);

  // let name ="kamal"
  //   function re(){
  // console.log(e.target.innerText);
  // console.log("hello");
  //   name="kumar"
  //   console.log(name);

  // }

  // function re1(){
  //   // console.log(e.target.innerText);
  //    name="rajesh"
  //   console.log(name);
  // }
  //data store state
  let [up, setup] = useState("");
  let [isedit, setisdit] = useState(false);
  let[ed,seted]=useState(null)

  let handleCheck = (id) => {
    let newlistitem = li.map((i) => {
      return i.id === id ? { ...i, checked: !i.checked } : i;
    });
    setli(newlistitem);
  };

  let edit = (id) => {
    let e=li.find(i=>i.id === id)
    setup(e.label)
    setisdit(true);
    seted(id)

  };

  //create

  let handlechange =()=>{

    if(isedit){

      let on =li.map((i)=>{
        return i.id === ed ?{...i,label : up} :i

      })
      setli(on)
      seted(null)
      setup('')
      setisdit(false)

    }
    else{
      
      setli([...li,{id:li.length+1,label:up,checked:false}])
      setup('')
    }
  
  }

  // crud delete
  let del = (id) => {
    let newli = li
      .filter((i) => i.id !== id).map((i,index)=>{return{...i,id : index+1}})
    console.log(newli);
    setli(newli);
  };

  return (
    <main>
      {/* <h1 style={heading}>hello world-{name}</h1>
      {/* <Button onClick={re}>click me!</Button>
      <NewButton onClick={ ()=>{re1()}}>duplicate!</NewButton> */}
      {/* <h1>Click here to unlock the rewards 🎊</h1>
     <Button onClick={incre}>Click me</Button> */}
      {/* <CounterApp /> */}
      {/* <Shop /> */}
      {/* <ProductDis /> */}

      <ul>
        <div>
          <input
            type="text" placeholder="you are enter"
            value={up}
            onChange={(e) => {
              setup(e.target.value);
            }}
          />
          <button onClick={handlechange}>{isedit  ?  <CiSaveDown2 /> : <IoAddOutline color="blue"/>}</button>
        </div>

        {li.map((i) => {
          return (
            <li key={i.id} className="two">
              <input
                type="checkbox"
                checked={i.checked}
                onChange={() => handleCheck(i.id)}
              />
              <label>{i.label}</label>
              <FaEdit id='one' role="button" tabIndex={0} onClick={()=>edit(i.id)} />
              <FaTrashCan id='two'
                role="button"
                tabIndex={0}
                onClick={() => del(i.id)}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Content;
