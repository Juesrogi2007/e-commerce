import React from 'react'

export const CategoryFilter = ({categories, cat, setCategory}) => {
  return (
    <>
        <section className='category-filter'>
            <ul>
                <li><button onClick={()=>setCategory("")}>All</button></li>
                {categories.map((category)=>(
                    <li><button onClick={()=>setCategory(category)} id="button">{category}</button></li>
                ))}
            </ul>
        </section>
        <checkbox>
            <label htmlFor="discounts">Show discounts products only</label>
            <input type="checkbox" id="discounts" />
        </checkbox>
        <div className='order-by'>
            <label htmlFor="order">Order by:</label>
            <select id="order">
                <option value="selected">-- Select --</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
            </select>
        </div>
    </>
  )
}
