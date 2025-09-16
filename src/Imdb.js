import React, { useEffect, useState } from 'react'
import './Imdb.css';
import Carousel from './Carousel'

function Imdb() {
  const apiUrl = "https://api.imdbapi.dev/titles";
  const [data,setData] = useState({});
  useEffect(()=>{
    fetch(apiUrl).then(res=>res.json()).then(res=>setData(res));
  },[])
  return (
    
    <>
      <Carousel/>
      <div className='row'>
        {
          data.titles?.map((d)=>(
            <div class="card col-3">
              <img src={d.primaryImage.url} class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title">{d.primaryTitle}</h5>
                <p class="card-text">
                  <ul>
                  {
                    d.genres?.map((g)=>(
                      <li>{ g }</li>
                    ))
                  }
                  </ul>
                </p>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
  
}

export default Imdb