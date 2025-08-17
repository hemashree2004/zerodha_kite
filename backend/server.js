import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDb from './config/mongodb.js' // ✅ already handles mongoose.connect
import userRouter from './routes/auth.js'
import stepRouter from './routes/steps.js'
import listRouter from './routes/watchlist.js'
import orderRouter from './routes/order.js'
// import gttRoutes from './routes/gttroutes.js';
import instrumentRoutes from './routes/instruments.js'

//App config
const app = express()
const port = process.env.PORT || 4000
connectDb() // ✅ already connects MongoDB

//middleware
app.use(express.json())
app.use(cors())

//API routes
app.use('/api/auth', userRouter)
app.use('/api/steps', stepRouter)
app.use('/api/watchlist', listRouter)
app.use('/api/order', orderRouter)
// app.use('/api/gtt', gttRoutes);
app.use('/api/instruments', instrumentRoutes)

app.get('/', (req, res) => {
  res.send("API working")
})

app.listen(port, () => console.log('🚀 Server started on port:', port))
