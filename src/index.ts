// dựng server với express
import express from 'express'
import userRouter from './routes/users.routers'
import { defaultErrorHandler } from './middlewares/errors.middlewares'
import databaseServices from './services/database.services'
import mediaRouter from './routes/medias.routers'
import { initFolder } from './utils/file'
import staticRouter from './routes/static.routees'

const app = express()
const PORT = 3000
databaseServices.connect() // kết nối dataservice
initFolder()
//server dùng 1 middleware biến đổi req dạng json
app.use(express.json()) // đây là 1 middleware toàn cục
//server dùng route đã tạoẻdssse
app.use('/users', userRouter)
app.use('/medias', mediaRouter)
app.use('/static', staticRouter)
//localhost:3000/users/login  req.body {email password}
app.use(defaultErrorHandler)
app.listen(PORT, () => {
  console.log('SERVER BE ĐANG CHẠY TRÊN PORT: ' + PORT)
})
