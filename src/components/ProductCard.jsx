import React from 'react'

export const ProductCard = () => {
  return (
    <div className='product-card'>
        <figure className='product-img'>
            <img src="https://via.placeholder.com/150" alt="Product Image" />
        </figure>
        <h3>Product</h3>
        <div className='pr'>
            <div className='discount'><p>$19.99</p></div>
            <div className='price-o'><p>$14.99</p></div>
        </div>
        <div className="rt">
            <p>4.5</p>
        </div>
    </div>
  )
}
