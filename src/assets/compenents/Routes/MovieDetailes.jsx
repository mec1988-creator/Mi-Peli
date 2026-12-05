import { useParams } from "react-router-dom"
import { useState,useEffect } from "react"
import { myData } from "./Mydata"
import './MovieDetailes.css'
import NavBar from "../NavBar"
import SearchInput from "../SearchInput"

export default function MovieDetailes() {
  const { id } = useParams()
  const [movie, setMovie] = useState("")
  const [trailer, setTrailer] = useState(null)

  function getMovie() {
    fetch("https://api.themoviedb.org/3/movie/"+String(id), {
      headers: { Authorization: "Bearer " + myData.token }
    })
      .then(res => res.json())
      .then(data => {
        
        setMovie(data)
      })
  }

  function getTrailer() {
    fetch("https://api.themoviedb.org/3/movie/"+String(id)+"/videos", {
      headers: { Authorization: "Bearer " + myData.token }
    })
      .then(res => res.json())
      .then(data => {
        const video = data.results.find(video => video.type === "Trailer" && video.site === "YouTube")
        if (video) {
          setTrailer(video.key)
        } else {
          setTrailer(null)
        }


        console.log(data)
      })
  }

  useEffect(() => {
    console.log("myid",id)
    getMovie()
    getTrailer()
  }, [id])

  return (
    <>
    <NavBar></NavBar>
          
        <div className="movie-details">
          
        <iframe width="560" height="315"
         src={"https://www.youtube.com/embed/"+(trailer)} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        
         allowFullScreen="true"

         ></iframe>
          
        <img src={"https://image.tmdb.org/t/p/original"+movie.poster_path} alt={movie.title}/>
        
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>


        
        </div>
       </> 
    )
    
};
