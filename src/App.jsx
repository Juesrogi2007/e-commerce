import { useState, useEffect } from 'react'
import './index.css'
import { SearchBar } from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { ProductCard } from './components/ProductCard'

function App() {
  const [products, setProducts]= useState([]);
  
  const handleFetch=()=>{
    fetch("https://dummyjson.com/products")
        .then((res)=> res.json())
        .then((data)=> setProducts(data.products));
   };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
    <>
      <h1>My E-commerce Store</h1>
      <SearchBar />
      <CategoryFilter />
      <section className='products-area'>
        {products.map((product)=>(
          <ProductCard
          img = {product.images[0]}
          name = {product.title}
          priced = {product.discountPercentage<1?(product.price):((product.price-product.price*(product.discountPercentage/100)).toFixed(2))}
          priceo = {product.discountPercentage<1?null:product.price}
          disco = {product.discountPercentage<1?null:product.discountPercentage}
          rt = {product.rating}/>
          ))
        }
      </section>
      <div className='modal-product'>
          <div className='modal-up'>
            <button className='close-modal'>Close</button>
            <h2>Product Details</h2>
          </div>
          <figure className='product-image-modal'>
              <img src="https://via.placeholder.com/300" alt="Product Image" />
          </figure>
          <p className='product-name-modal'>Example Product</p>
          <div className='price-section-modal'>
              <h4>Price:</h4>
              <div className='price'><p>$19.99</p></div><div className='discounted-price'><p>$14.99</p></div>
          </div>
          <div className='Description-section-modal'>
              <h4>Description</h4>
              <p>This is a great product that you will love!</p>
          </div>
          <div className='percentage-discount-modal'>
              <h4>Discount</h4>
              <div>
              <p>25%</p>
              </div>
          </div>
          <div className='rating-stars-modal'>
              <h4>Rating</h4>
              <div>
              <p>4.5</p>
              </div>
          </div>
          <p className='category-modal'>Category: Electronics</p>
      </div>
    </>
  )
}

export default App
