import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import MovieCard from '../MovieCard'
import NavBar from '../NavBar'
import SearchInput from '../SearchInput'
import './Home.css'
import { myData } from './Mydata'

export default function Home() {
    
const [movies, setMovies] = useState([])
const loader=useRef(null)
const [page, setPage] = useState(1)
const [loading, setLoading] = useState(true)
const [favorites, setFavorites] = useState((()=>{
  return JSON.parse(localStorage.getItem("favorites")) || []
}))
// Favorites
useEffect(()=>{
  localStorage.setItem("favorites", JSON.stringify(favorites))
},[favorites])

/////////
useEffect(()=>{
 
  const observer=new IntersectionObserver((entries)=>{
   
    if(entries[0].isIntersecting){
       console.log(" good")
       setPage((prev)=>prev+1)
     
      
    }
    
  })
   if(loading==false){
    observer.observe(loader.current)
   }
   return()=>{observer.disconnect()}
  
},[loading])


useEffect(()=>{

  myData.getUrl(page).then((data) =>{setMovies((prev)=>[...prev,...data.results])
    

 setLoading(false)

} )},[page])
    return(

        <>
         <NavBar></NavBar>

    <div className='container'>
     
      

      <section className='partDown'>

        {movies.map((movie) => (
          
          <Link key={movie.id} to={"/poli/" + String(movie.id)}>
           
            <MovieCard
              link={myData.movieImage + movie.poster_path}
              movieName={movie.title}
              MovieDate={movie.release_date}
              MovieId={movie.id}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          </Link>
          
        )
        
      )

        
        }
        
        { !loading && (
          <div  ref={loader} style={{color:"red"}}> 

            <h2></h2></div>
        )}
      
        
        
        
      </section>

    </div>
        </>
    )
    
};
