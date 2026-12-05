import"./MovieCard.css"
import {Heart} from"lucide-react"
import {useState} from"react"
import { myData } from './Routes/Mydata'


export default function MovieCard({link,movieName,MovieDate,MovieId,favorites,setFavorites}) {

    const isFav=favorites.includes(MovieId)
    const [isFavorite,setIsFavorite]=useState(isFav)
    
    return(

        <div className="movieCard">
            <img src={link} alt={movieName + " - " + MovieDate} ></img>
           <section
            className="info"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
               if(isfavorite){
                setFavorites(setFavorites((prev) => prev.filter((id) => id !== MovieId)))
              }else{
                setFavorites(setFavorites((prev) => [...prev, MovieId]))
              }

            }}
           >

            <h3>{MovieDate}</h3>
            <div className="btn" onClick={(e)=>{
                e.preventDefault()
                e.stopPropagation()
                let favorites=JSON.parse(localStorage.getItem("favorites")) || []   
                if(favorites.includes(MovieId)){
                    favorites = favorites.filter((id) => id !== MovieId)
                    setIsFavorite(false)
                } else {
                    favorites.push(MovieId) 
                    setIsFavorite(true)
                }
                localStorage.setItem("favorites", JSON.stringify(favorites))
            }}>
                
              <Heart size={20} color={isFavorite ? "red" : "white"} fill={isFavorite ? "red" : "none"} />
            </div>

           </section>
           
           
         
         

        </div>
    )
    
};
