import {
    createBrowserRouter,
    createRoutesFromElements,
    Route, RouterProvider
} from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import MoviePage from "./pages/MoviePage"
import MovieCardsBrowser from "./pages/MovieCardsBrowser"
import FavouriteMoviesPage from "./pages/FavouriteMoviesPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import AuthProvider from "./context/AuthContext"

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<MainLayout />}>
            <Route path="/movies/:input" element={<MovieCardsBrowser />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route path="/favourites" element={<FavouriteMoviesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
        </Route>
    )
)

function App() {
    return <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
}

export default App
