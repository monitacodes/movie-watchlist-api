// Logs one line for every request AFTER it is answered. We wait for the
// response 'finish' event so we know the real status code (200, 404, ...),
// which is not decided until the controller has run.
const logger = (req, res, next) => {
  res.on('finish', () => {
    console.log(`${req.method} ${req.url} ${res.statusCode}`)
  })
  next()
}

export default logger
