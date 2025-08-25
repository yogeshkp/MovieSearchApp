import './css/App.css'
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import { MovieProvider } from './contexts/MovieContext';
import {Routes, Route } from "react-router-dom";
import NavBar from './components/NavBar';


// this is a parent component : which means the props will get the data from here
// and then pass it on to the child components like display, a is passed on to the Text function.
function App() {
  return (
    <MovieProvider>
    <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favorites" element={<Favorites/>}/>        
      </Routes>
    </main>
    </MovieProvider>
  );
}
export default App
