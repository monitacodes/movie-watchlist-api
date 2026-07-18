import express from 'express'
import logger from './middlewares/logger.middleware.js'
import movieRoutes from './routes/movie.routes.js'

const app = express()

// Read urlencoded form bodies (title=Dune&rating=8) into req.body.
app.use(express.urlencoded({ extended: true }))
// Also read JSON bodies, so clients can send application/json too.
app.use(express.json())
// Log every request once it finishes.
app.use(logger)
// Mount all the /movies endpoints.
app.use('', movieRoutes)

// Use the PORT environment variable if set, otherwise default to 3000.
const PORT = process.env.PORT || 3000

// A simple health/info endpoint so you can confirm the server is up.
app.get('/', (req, res) => {
  res.json({
    name: 'Movie Watchlist API',
    time: new Date().toLocaleString(),
  })
})

app.listen(PORT, () => {
  console.log(`Movie Watchlist server is running on http://localhost:${PORT}`)
})

/*
  # Movie Watchlist RESTful APIs
    1. GET /movies (READ all movies, supports ?search= and ?watched=) ✅
    2. GET /movies/:id (READ specific movie) ✅
    3. POST /movies (CREATE movie) ✅
    4. PATCH /movies/:id (UPDATE movie) ✅
    5. DELETE /movies/:id (DELETE movie) ✅

  # Folders
    1. routes:       movie.routes.js
    2. controllers:  movie.controller.js
    3. data:         movies.js (in-memory store)
    4. middlewares:  logger.middleware.js, validator.middleware.js

  Patterned on the FSD11 Task Manager via /clone-app-from-spec.
*/
