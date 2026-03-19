import React from 'react'
import "../index.css"
function Entity (props){
let barWidth = props.health < 0 ? "0%" : `${props.health}%`;
  return (
    <>
    <section className="container">
      <h2>{props.name}</h2>
      <div className="healthbar">
        <div style={{width: barWidth}} className="healthbar__value"></div>
      </div>
    </section></>
  )
}
export default Entity