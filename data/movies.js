// The whole watchlist lives here in memory, exactly like the Task Manager's
// data/tasks.js. Because Node caches imported modules, every controller that
// imports this file shares the SAME object, so edits are visible everywhere.
// Trade-off to know: there is no database, so all changes are lost when the
// server restarts and the list resets back to these seed movies.
const data = {
  MOVIES: [
    { id: 1, title: "The Matrix", watched: true, rating: 9 },
    { id: 2, title: "Inception", watched: true, rating: 8 },
    { id: 3, title: "Interstellar", watched: false, rating: 0 },
    { id: 4, title: "The Dark Knight", watched: true, rating: 10 },
    { id: 5, title: "Parasite", watched: false, rating: 0 },
    { id: 6, title: "Spirited Away", watched: true, rating: 9 },
    { id: 7, title: "Dune", watched: false, rating: 0 },
    { id: 8, title: "Whiplash", watched: true, rating: 8 },
  ],
  // The next id to hand out. It keeps counting up so ids never repeat, even
  // after deletes. Starts after the last seed movie above.
  idCounter: 9,
}

export default data
