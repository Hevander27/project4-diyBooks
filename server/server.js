import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import customBooksRouter from './routes/customBooks.js'
import optionsRouter from './routes/options.js'

// initialize express
const app = express()

// middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json({ extended: true }))
app.use(cors())

// routes
app.use('/api/custombooks', customBooksRouter)
app.use('/api/options', optionsRouter)

app.get('/', (req, res) => {
  res.status(200).send('<h1 style="text-align:center;margin-top:50px;">DIY Books API 📗</h1>')
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`CONNECTED. Listening on port ${PORT}`)
})
