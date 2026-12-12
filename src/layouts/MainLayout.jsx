import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import SearchBar from "../components/SearchBar"
import ScrollRestoration from "../components/ScrollRestoration"
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MainLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <div style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh"
      }}>
        <ScrollRestoration />
        <FaUserCircle className="user_icon" onClick={()=> navigate("/favourites")}/>
        <SearchBar />
        <Outlet />
        <Footer />
      </div>
    </>
  )
}

export default MainLayout;