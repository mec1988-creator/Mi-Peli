
import"./NavBar.css"
import { Link } from "react-router-dom";



export default function NavBar() {

   
    

    return(
        <div className="navbar" >

            <Link to="/" >
            <h3 className="list"> Home</h3>
            </Link>
            
            <Link to="/favorites" >
             <h3 className="list">   My Favorites </h3>
            </Link>
           
           
           
            
           
           
             </div> 
    )
    
}
