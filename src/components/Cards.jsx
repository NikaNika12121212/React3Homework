import React from 'react'

export default function Cards({CardName, CardDescription, CardImg}){
  return (
    <div className="Cards">
      <h2>{CardName}</h2>
      <img src={CardImg} alt="" />
      <p>{CardDescription}</p>
    </div>
  )
}
