
import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import '../Componet/product.css'




export const Product = () => {


   const [value,setValue]=  useState([])
   const [price,setprice]= useState(0)
   const [updetedid,setid]= useState(null)



  function Fetchdata () {

    axios.get(' http://localhost:3000/product')
    .then((res)=>setValue(res.data))
    .catch((err)=>console.log(err))
}

   useEffect(()=>{
    Fetchdata();
   },[]) 

  function hendaledit(id,price){
    setprice(price)
    setid(id)
  }

  function hendalupdete(id){
     setid(id)
     console.log(updetedid)
    axios.patch(`http://localhost:3000/product/${updetedid}`,{price})
    .then((res)=>{
       Fetchdata();
      console.log(res.data)})
    .catch((err)=>console.log(err))
  }

function hendaldelet(id){
  axios.delete(`http://localhost:3000/product/${id}`)
  .then((res)=>{
    Fetchdata();
    console.log(res.data)})
  .catch((err)=>console.log(err))
}

  

  return (
    <>
     
     <input type="text" placeholder='Updateprice' value={price} onChange={(e)=>setprice( e.target.value)}/>
     <button variant="primary" onClick={()=>hendalupdete()}>button upadate</button>
   

    <h1>Produts</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr' ,gap:'10px'}}>
       {value.map((el)=>{
        return(
          <div key={el.id}>
            <Card style={{ width: '18rem' }}>
      <Card.Img    variant="top" src={el.image} height={"200"} width={"200"} />
      <Card.Body>
        <Card.Title >{el.title}</Card.Title>
        <h1>{el.price}</h1>
        <Card.Text>
          {el.description}
        </Card.Text>
        <Button variant="primary" onClick={()=>hendaledit(el.id,el.price)} >Edit</Button>
        <Button variant="danger"  onClick={()=>hendaldelet(el.id)} >Delete</Button>
      </Card.Body>
    </Card>
            
             </div>

        )
       })}
     </div>

    
    </>
  )
}
