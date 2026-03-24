import React from 'react'

const getRatingColor = (rt) => {
  if (rt < 2) return 'red';
  if (rt < 3) return 'orange';
  if (rt < 4) return 'yellow';
  if (rt < 4.5) return 'yellowgreen';
  return 'green';
};

export const ProductCard = ({img,name,priceo,priced, rt, disco, onClick}) => {
  return (
    <div className='product-card' onClick={onClick}>
        <figure className='product-img'>
            <img src={img} alt="Product Image" />
        </figure>
        <h3>{name}</h3>
        <div className='pr'>
            <div className='discount'><p>${priced}</p></div>
            {priceo!==null&&(
            <div className='price-o'><p>${priceo}</p></div>
            )}
            {disco!==null&&(
            <div className='discountp'><p>-{disco}%</p></div>
            )}
        </div>
        <div className="rt" style={{backgroundColor:getRatingColor(rt)}}>
            <p>{rt}</p>
        </div>
    </div>
  )
}
