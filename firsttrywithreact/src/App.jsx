import Header from "./Header"
import Middle from "./Middle"
import Footer from "./Footer"
import "./App.css"



function App(){


  
  return(
      <>
      
        <div className="top">
            <Header/>
        </div>
        <div className="mid">
            <Middle/>
        </div>
        <div className="bot">
            <Footer/>
        </div>
      </>
  )
}
export default App