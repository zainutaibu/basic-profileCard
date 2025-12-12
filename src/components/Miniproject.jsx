import React, { Component, useState } from 'react'
import "./Miniproject.css";

const Miniproject = ({name,role,img}) => {
  const[showbio,setshowbio]= useState(false)
  const toogle = () =>{
    setshowbio(!showbio)
  }

  return (
    <div>
      <h1 style={{textAlign:'center'}}>Portfolio</h1>
      <h2>name : {name}</h2>
      <h2>role:{role}</h2>
      <h2>Image: <img src={img} alt={name} width="100px" height="200px"></img></h2>
      <button onClick={toogle}>{showbio? 'hide':'show'}</button>
      {
        showbio&&(
        <p>
          Hello my name is zainab.....! 
        </p>
        )
      }
    </div>
  )
}

export default Miniproject
