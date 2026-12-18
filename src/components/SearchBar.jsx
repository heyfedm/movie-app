export default function SearchBar(prop)
{
    return(
        <div style={{display: "flex", justifyContent: "center", gap: "10px", margin: "30px auto",padding: "15px 20px", fontSize: "2rem"}}>
            <input value={prop.searchMovie} onChange={(e) => prop.setSearchMovie(e.target.value)} type="text" placeholder= "Search a movie..." style={{borderRadius: "10px", border: "1px solid #1e3969ff", height:"40px", width:"300px"}}/>
            <button onClick={prop.onSearch} style={{backgroundColor: "#1f5a6e", borderRadius: "15px", color:"white", border:"none", width: "70px"}}> Search </button>
            <button onClick={prop.onReset} style={{backgroundColor: "#ffffffff", borderRadius: "15px", color:"#1f5a6e", border:"2px solid #1f5a6e", width: "70px"}}> Clear </button>
        </div>
    );
} 