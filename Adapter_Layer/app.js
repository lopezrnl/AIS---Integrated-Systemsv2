import express from 'express'
import 'dotenv/config.js'
import authRoutes from './routes/authRoute.js';

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  console.log(req.path, req.method)
  next()
})

app.use('/auth', authRoutes)

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "No such endpoint exists"
    });
})

try {
  app.listen(process.env.PORT || 5854, () => {
    console.log(`Listening to port ${process.env.PORT || 5854}...`)
  })
} catch (error) {
  console.log(error)
}