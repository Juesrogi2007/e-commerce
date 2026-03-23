import React from 'react'

export const CategoryFilter = () => {
  return (
    <>
        <section className='category-filter'>
            <ul>
                <li><button>All</button></li>
                <li><button>Beauty</button></li>
                <li><button>Fragrances</button></li>
                <li><button>Furniture</button></li>
                <li><button>Groceries</button></li>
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
