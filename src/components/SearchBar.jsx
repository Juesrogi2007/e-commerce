export const SearchBar = ({ busqueda, setBusqueda }) => {
  return (
    <section className='search-bar'>
      <input 
        type="text" 
        placeholder='Search products...' 
        value={busqueda} 
        onChange={(e) => setBusqueda(e.target.value)} 
      />
      <button>🔍</button>
    </section>
  )
}