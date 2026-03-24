import React from 'react'

export const CategoryFilter = ({categories, cat, setCategory,time}) => {
    if (time) return <section className='category-filter'><p style={{fontSize:'1.5rem'}}>Loading categories...</p></section>
  return (
    <>
        <section className='category-filter'>
            <ul>
                <li><button onClick={()=>setCategory("")}>All</button></li>
                {categories.map((category)=>(
                    <li><button onClick={()=>setCategory(category.slug)} id="button">{category.name}</button></li>
                ))}
            </ul>
        </section>
    </>
  )
}
