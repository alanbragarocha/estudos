import React from 'react'
import './list.css'


function List({ title, description }) {
  return (
    <div className='list-container' >
      <strong>{title}</strong>
      <p>{description}</p>
      <hr />

    </div>
  )
}

export default List