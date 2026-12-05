import"./Favorites.css"
import MovieCard from '../MovieCard'
import { myData } from './Mydata'
import { useEffect, useState } from 'react'
import NavBar from "../NavBar"
import { Link } from 'react-router-dom'
import {useNavigate} from "react-router-dom"



export default function Favorites() {
    const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favorites")) || [])
    const [moviesFav, setMoviesFav] = useState((()=>{
        return JSON.parse(localStorage.getItem("favorites")) || []

    }))
const navigate=useNavigate()
    
    useEffect(() => {
        Promise.all((favorites).map((id) => myData.getMovie(id)))
            .then((data) => {
                setMoviesFav(data)
            })
    }, [favorites])

    return (
        <>
            <NavBar />
           
            <div className="container">
                <section className="partDown">

        

                    {moviesFav.map((movie) => (
                        <Link key={movie.id} to={"/poli/" + String(movie.id)}>
                            <MovieCard
                                key={movie.id}
                                MovieId={movie.id}
                                link={myData.movieImage + movie.poster_path}
                                movieName={movie.title}
                                MovieDate={movie.release_date}
                                favorites={favorites}
                                setFavorites={setFavorites}
                            />
                        </Link>
                    ))}






                    
                </section>
            </div>
        </>
    )   

}