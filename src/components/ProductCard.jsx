import React from 'react'

export const ProductCard = () => {
  return (
    <div className='product-card'>
        <img src="https://via.placeholder.com/150" alt="Product Image" />
        <h3>Product Name</h3>
        <p>before:$19.99</p>
        <p>after:$14.99</p>
        <p>Rating: 4.5/5</p>
    </div>
  )
}
