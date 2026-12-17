import {useState} from 'react';
import {BrowserRouter} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';

function App() {
  const [searchMovie, setSearchMovie] = useState ("");

  function handleSearch(){
    console.log("Searching:", searchMovie);
  }

  function handleReset(){
    setSearchMovie("");
  }
  
  return (
    <BrowserRouter>
      <Navbar watchlistCount={0} />
      <SearchBar searchMovie = {searchMovie} setSearchMovie = {setSearchMovie} onSearch = {handleSearch} onReset = {handleReset}/>
    </BrowserRouter>
  );
}

export default App

