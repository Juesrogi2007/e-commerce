import { useState, useEffect } from 'react'
import './index.css'
import { SearchBar} from './components/SearchBar'
import { CategoryFilter } from './components/CategoryFilter'
import { ProductCard } from './components/ProductCard'

const getRatingColor = (rt) => {
  if (rt < 2) return 'rgba(255, 0, 0, 0.3)';
  if (rt < 3) return 'rgba(255, 72, 0, 0.3)';
  if (rt < 4) return 'rgba(247, 255, 0, 0.3)';
  if (rt < 4.5) return 'rgba(183, 255, 0, 0.3)';
  return 'rgba(4, 247, 0, 0.3)';
};

const getTextRatingColor = (rt) => {
  if (rt < 2) return 'red';
  if (rt < 3) return 'orange';
  if (rt < 4) return 'yellow';
  if (rt < 4.5) return 'yellowgreen';
  return 'green';
};

function App() {
  const [products, setProducts]= useState([]);
  const [isOpen, setIsOpen]= useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [category, setCategory] = useState("");
  const [discount, setDiscount] = useState(false);
  const [selected, setSelected] = useState("selected")


  const [detailsProducts,setDetailsProducts]= useState({
    img: '',
    name: '',
    original_price: '',
    discount_price: '',
    discount: '',
    description: '',
    rating:'',
    category: ''
  })
  
  const handleFetch=()=>{
    fetch("https://dummyjson.com/products?limit=194")
        .then((res)=> res.json())
        .then((data)=> setProducts(data.products));
   };


   const filterProducts = products
   .filter(product =>
      product.title.toLowerCase().includes(busqueda.toLowerCase()) &&
      product.category.toLowerCase().includes(category.toLowerCase()) &&
      (discount?product.discountPercentage>1:product.discountPercentage)
   )
   .sort((a,b)=>{
    const price_show=(product)=> (product.price)-(product.price*(product.discountPercentage/100));
    if(selected==="price-low" ) {
        return price_show(a) - price_show(b)
     }
      
      if(selected==="price-high") {
        return price_show(b)-price_show(a)
      }
      
      if(selected==="rating") {
       return a.rating-b.rating
      }
    }
  )
  
   const  openModal= (img,name,op,d,ds,rt,ct) =>{
    setIsOpen(true);
    setDetailsProducts(
      {
        img: img,
        name: name,
        original_price: op.toFixed(2),
        discount_price: (op-op*(d/100)).toFixed(2),
        discount: d,
        description: ds,
        rating: rt,
        category: ct
      } 
    )
   }

    const orderBy=(sc)=>{
      
    }

   const closeModal= () =>{
    setIsOpen(false);
   }

  useEffect(() => {
    handleFetch();
  }, []);

  const uniqueCategories = [...new Set(products.map(p => p.category))];

  const buton = document.getElementById('button');

  return (
    <>
      <h1>My E-commerce Store</h1>
      <SearchBar busqueda={busqueda} setBusqueda={setBusqueda}/>
      <CategoryFilter categories={uniqueCategories} cat={category} setCategory={setCategory}/>
      <div className='check'>
            <label htmlFor="discounts">Show discounts products only</label>
            <input type="checkbox" id="discounts" checked={discount} onChange={(e) => setDiscount(e.target.checked)}/>
      </div>
        <div className='order-by'>
            <label htmlFor="order">Order by:</label>
            <select id="order" value={selected} onChange={(e)=>setSelected(e.target.value)} >
                <option value="selected">-- Select --</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
            </select>
        </div>
      <section className='products-area'>
        {filterProducts.map((product)=>(
          <ProductCard
          key={product.id}
          onClick={() => openModal(
            product.images[0],
            product.title,
            product.price,
            product.discountPercentage,
            product.description,
            product.rating,
            product.category
          )}
          img = {product.thumbnail}
          name = {product.title}
          priced = {product.discountPercentage<1?(product.price):((product.price-product.price*(product.discountPercentage/100)).toFixed(2))}
          priceo = {product.discountPercentage<1?null:product.price}
          disco = {product.discountPercentage<1?null:product.discountPercentage}
          rt = {product.rating}/>
          ))
        }
      </section>
      <div className='modal-product' style={{display:(isOpen?'grid':'none')}}>
          <div className='modal-up'>
            <button className='close-modal' onClick={closeModal}>Close</button>
            <h2>Product Details</h2>
          </div>
          <figure className='product-image-modal'>
              <img src={detailsProducts.img} alt="Product Image" />
          </figure>
          <p className='product-name-modal'>{detailsProducts.name}</p>
          <div className='price-section-modal'>
              <h4>Price:</h4>
              <div className='price'><p>{detailsProducts.discount<1?detailsProducts.original_price:detailsProducts.discount_price}</p></div>{detailsProducts.discount>=1 &&(<div className='discounted-price'><p>{detailsProducts.original_price}</p></div>)}
          </div>
          <div className='Description-section-modal'>
              <h4>Description</h4>
              <p>{detailsProducts.description}</p>
          </div>
          {detailsProducts.discount>=1&&(
          <div className='percentage-discount-modal'>
              <h4>Discount</h4>
              <div>
              <p>-{detailsProducts.discount}%</p>
              </div>
          </div>
          )}
          <div className='rating-stars-modal'>
              <h4>Rating</h4>
              <div style={{backgroundColor:getRatingColor(detailsProducts.rating)}}>
              <p style={{color:getTextRatingColor(detailsProducts.rating)}}>{detailsProducts.rating}</p>
              </div>
          </div>
          <p className='category-modal'>Category: {detailsProducts.category}</p>
      </div>
      <div 
        className='dark-background' 
        style={{display:(isOpen ? 'flex' : 'none')}} 
        onClick={closeModal}
      ></div>

    </>
  )
}

export default App
