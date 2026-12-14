import { useNavigate } from "react-router-dom"


const Hero = ({ isSearchTriggered, setIsSearchTriggered, setInput }) => {
  const navigate = useNavigate();

  return (
    <div className={`hero ${isSearchTriggered ? "search_active" : ""}`}>
      <img src="/tmdb_logo.svg" onClick={() => {
         setIsSearchTriggered(false);
         setInput("")
         sessionStorage.removeItem("input");
         navigate("/");
      }}></img>
      <h1>Search any movie information here</h1>
    </div>
  )
}

export default Hero;