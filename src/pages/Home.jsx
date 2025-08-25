import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { getPopularMovies, searchMovies } from "../services/api";
import "../css/Home.css"

function Home(){
//  useState hook has variable and a function in the array
//  and also the default state is defined at first line itselt under the useState()
// done to use the value/state change in the future if the state changes
// anytime we change the state the component under it will re-render itself.

    const [searchQuery, setSearchQuery] = useState("");
    const [ movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    
// to eliminate the reloading of whole page again and again we will use the useEffect so that the cariables under the useEffect will not have to 
// change after every re-renders, typically used for fetching the APIs
// useEffect allows you to add side effects to your functions or to your components and define when they should run.
// useEffect(() => {}, []); [] is dependency array here, when that array changes, the function inside the useEffect runs, if nothing inside the 
// [] then the useEffect runs only once even if the state changes.

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch(err){
                console.log(err)
                setError("Failed to load the movies...")
            } finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    },[])



    const handleSearch = async(e) => {
        e.preventDefault()
        if (!searchQuery.trim()) return 
        if(loading) return

        setLoading(true)

        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch(err) {
            console.log(err)
            setError("Failed to search the movies...")
        }finally{
            setLoading(false)
        }

    };



return (
    <div className="home">
        <form onSubmit={ handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for Movies..." 
            className="search-input"
            value= {searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
{/*  the state change is happening in the input form and the new state is updated using the setSearchQuery
 which in turn changes the values in the input box in the UI */}
            <button type="submit" 
            className="search-button"
            > Search </button>
        </form>

        {/* shows any error if the api fails to fetch the data */}
        {error && <div className="error-message">{ error }</div>}

        {/* shows the loading screen if the data takes time to load by using the conditional rendering */}
        { loading ? (
            <div className="loading"> Loading...</div>
        ): (
            <div className="movies-grid">
            {movies.map((movie) =>(
                 <MovieCard movie={movie}  key={movie.id} />
            ))}
        </div>
        )}
    </div>
    );
}

export default Home;