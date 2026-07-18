import data from '../data/movies.js'

// GET /movies
// Lists every movie. Two optional query filters can narrow the list:
//   ?search=<text>   keep movies whose title contains that text
//   ?watched=true    keep only watched movies (or ?watched=false for unwatched)
// This is the movie version of the Task Manager's list + search handler.
export const getMovies = (req, res) => {
  const { search, watched } = req.query

  let result = data.MOVIES

  // Case-sensitive substring match on the title, same idiom as the donor.
  if (search) {
    result = result.filter(movie => movie.title.includes(search))
  }

  // Compare the movie's boolean to the string the client sent ("true"/"false").
  if (watched !== undefined) {
    const wantWatched = watched === 'true'
    result = result.filter(movie => movie.watched === wantWatched)
  }

  res.json({
    status: 'SUCCESS',
    data: result,
  })
}

// GET /movies/:id
// Returns a single movie, or a 404 if no movie has that id.
export const getMovie = (req, res) => {
  const { id } = req.params

  // Loose equality (==) on purpose: the id in the URL is a string ("2") but
  // the stored id is a number (2), and == lets them match.
  const movie = data.MOVIES.find(m => m.id == id)
  if (!movie) {
    return res.status(404).json({
      status: 'FAILED',
      message: 'Movie not found',
    })
  }

  res.json({
    status: 'SUCCESS',
    data: movie,
  })
}

// POST /movies
// Adds a new movie. The request has already passed validateMovieBody, so we
// know the title is present and any rating is in range.
export const createMovie = (req, res) => {
  // Default to {} in case the body is missing; the validator has already
  // ensured a title is present for real create requests.
  const { title, watched, rating } = req.body || {}

  const newMovie = {
    id: data.idCounter++,
    title,
    // Bodies are strings, so a movie counts as watched only when "true" is sent.
    watched: watched === 'true',
    // Default an unrated movie to 0; otherwise store the number the client sent.
    rating: rating === undefined ? 0 : Number(rating),
  }

  data.MOVIES.push(newMovie)

  res.status(201).json({
    status: 'SUCCESS',
    message: 'Movie created',
  })
}

// PATCH /movies/:id
// Updates one or more fields of an existing movie. Every field is optional,
// so we only change the ones the client actually sent.
export const updateMovie = (req, res) => {
  const { id } = req.params

  const movie = data.MOVIES.find(m => m.id == id)
  if (!movie) {
    return res.status(404).json({
      status: 'FAILED',
      message: 'Movie not found',
    })
  }

  // Default to {} so a PATCH with no body simply changes nothing, rather
  // than throwing when we try to read fields off it.
  const { title, watched, rating } = req.body || {}

  if (title)
    movie.title = title
  // Only the exact string "false" turns it off; anything else present turns it on.
  if (watched !== undefined)
    movie.watched = watched === 'false' ? false : true
  if (rating !== undefined)
    movie.rating = Number(rating)

  res.json({
    status: 'SUCCESS',
    message: 'Movie updated',
  })
}

// DELETE /movies/:id
// Removes a movie by id, or 404s if it was never there.
export const deleteMovie = (req, res) => {
  const { id } = req.params

  const movie = data.MOVIES.find(m => m.id == id)
  if (!movie) {
    return res.status(404).json({
      status: 'FAILED',
      message: 'Movie not found',
    })
  }

  // Rebuild the list without the matching movie. Loose != mirrors the find above.
  data.MOVIES = data.MOVIES.filter(m => m.id != id)

  res.json({
    status: 'SUCCESS',
    message: 'Movie deleted',
  })
}
