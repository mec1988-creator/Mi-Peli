export  const myData={
    token:"eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiY2M1N2Y2NzcxZWU2NTA0NGJkYzVhN2FmYmI0OTRhZCIsIm5iZiI6MTc5NTM4MjA1OC43MTYsInN1YiI6IjZiMDM1YjJhMmQ5NzYzMDlmMzFmY2I2NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AEKvCB_lV55ZG930cE_nUKX9nyRv4LbGbLHE6J1zo9g",
    
    url:"https://api.themoviedb.org/3/movie/popular?page=1",

    movieImage:"https://image.tmdb.org/t/p/original",

    getUrl:async function getData(page){
      
  const response=await fetch("https://api.themoviedb.org/3/movie/popular?page="+String(page),{headers:{Authorization:"Bearer "+this.token}})

  const data=await response.json()

  return data
},



getMovie:async function getMovie(id){
      
  const response=await fetch("https://api.themoviedb.org/3/movie/"+String(id),{headers:{Authorization:"Bearer "+this.token}})

  const data=await response.json()

  return data
}
    }
