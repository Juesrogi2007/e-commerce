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
    </>
  )
}
