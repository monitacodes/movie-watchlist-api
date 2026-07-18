// Guards create/update requests so a bad movie never reaches the controller.
// This mirrors the Task Manager's title validator, adapted for movies:
//   1. on create (POST) the title must exist and not be blank
//   2. if a rating is provided, it must be a number from 0 to 10
// Two changes from the donor, both to make the API nicer to use:
//   - We only require a non-empty title, because movie titles can be very
//     short ("Up", "It"), unlike the donor's 5-character minimum.
//   - We require the title only on create, so a PATCH can update just the
//     watched flag or rating without resending the title. (The donor required
//     a title on every update, which was awkward.)
export const validateMovieBody = (req, res, next) => {
  // Fall back to an empty object so a request with no body (or an unparsed
  // Content-Type) fails validation cleanly instead of crashing the server.
  const { title, rating } = req.body || {}

  const isCreate = req.method === 'POST'
  if (isCreate && (!title || title.trim().length === 0)) {
    return res.status(400).json({
      status: 'FAILED',
      message: 'Invalid title, it must not be empty',
    })
  }

  // rating is optional, but if the client sends one it has to make sense.
  // Bodies arrive as strings (urlencoded), so Number() converts before checking.
  if (rating !== undefined) {
    const numericRating = Number(rating)
    if (Number.isNaN(numericRating) || numericRating < 0 || numericRating > 10) {
      return res.status(400).json({
        status: 'FAILED',
        message: 'Invalid rating, it must be a number from 0 to 10',
      })
    }
  }

  next()
}
