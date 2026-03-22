import { useState } from 'react'
import './index.css'
import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { ProductCard } from './components/ProductCard'

function App() {
  
  return (
    <>
      <h1>My E-commerce Store</h1>
      <SearchBar />
      <CategoryFilter />
      <section className='products-area'>
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </section>
      <div className='modal-product'>
          <button>Close</button>
          <h2>Product Details</h2>
          <figure className='product-image'>
              <img src="https://via.placeholder.com/300" alt="Product Image" />
          </figure>
          <p>Product Name: Example Product</p>
          <p>Price: $19.99</p>
          <p>Discounted Price: $14.99</p>
          <p>discount percentage: 25%</p>
          <p>Rating: 4.5/5</p>
          <p>Description: This is a great product that you will love!</p>
          <p>category: Electronics</p>
      </div>
    </>
  )
}

export default App
