# Project Plan

## Project Idea

This is a web application to discover films by specific titles, know details like ratings, synopsis, cast, reviews and create a personal watchlist 

## Pages
- Home: it shows a search bar to find the movie by the title, clear the option and a grid with the most popular movies, each movie shows a poster, title, year, rating and a button to add or remove from your list. 
- Details: what it showsDetails: this page will show the full information about the movie selected, like synopsis, cast, rating, year, poster, release date and a button to save the movie.
- Watch list: this page displays all the movies the user has selected to watch later. The browser saves the list, and the user can remove movies after watching.

## Components

- NavBar: It will contain the links for the three pages and also it will show how many movies are saved. 
- SearchBar: This is an input field to search for the movie by its title and allow clearing the result.
- MovieCard: this is a card that will contain the basic information of the movie and the saved button.
- MovieList: this will help to render different moviecards components.
- Footer: Short infromation about the project info and the API.  

## Wireframes

![Wireframes](docs/wireframe.png)

## Notes
- I'll be using react-router-dom for the multipage navigation and the lucide-react for the icons. 
- For tier B I'll be using TMDB API and also local storage to save the WatchList