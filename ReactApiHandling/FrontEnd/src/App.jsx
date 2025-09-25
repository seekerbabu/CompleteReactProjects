import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';
import { useEffect} from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(()=>{

    const controller = new AbortController()

    ;(async()=>{
      try {

        setLoading(true);
        const response = await axios.get(`/api/products?search=${search}` ,{ signal : controller.signal });
        setProducts(response.data);
        console.log(products,`products length:${products.length}`);
        setLoading(false);
      } 
      catch (error) {
        if (axios.isCancel(error)) {
          Error.log('request cancelled', error.message)
          return
        }
        setError(true);
        setLoading(false);
        console.log('error while calling api', error);
      }
    }
    
    
  )()
  // cleanup function
  return ()=> {controller.abort()}

  },[search]);

  return (
    <>
      {loading && <div className='loader'>Loading...</div>}
      {error && <div className='error'>Something went wrong</div>}
      <h1>React API Handling</h1>
      <input type='text' placeholder='search' value={search} onChange={(e)=> setSearch(e.target.value)} />
      <span>count for the search is : {products.length}</span>
    </>
  )
}

export default App
