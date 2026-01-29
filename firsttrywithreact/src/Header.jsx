import Button from "./Button"
import "./App.css"
function Header(){
return(
     
        <div className="header">
            <div className="logo">Logo</div>
            <div className="links">
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">News</a>
            </div>
            <div className="button">
                <Button/>
            </div>
        </div>
     
  )
}
export default Header