import { Router } from 'express'
import {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
} from '../controllers/movie.controller.js'
import { validateMovieBody } from '../middlewares/validator.middleware.js'

// A Router is a mini-app that only knows about /movies URLs. index.js mounts
// it, which keeps all the movie routes together in one readable place.
const router = Router()

router.get('/movies', getMovies)

router.get('/movies/:id', getMovie)

// validateMovieBody runs first; only if the body is valid does createMovie run.
router.post('/movies', validateMovieBody, createMovie)

router.patch('/movies/:id', validateMovieBody, updateMovie)

router.delete('/movies/:id', deleteMovie)

export default router
