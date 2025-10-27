import express from "express"
import cors from "cors"
import { mongoDbUrl } from "./config.js"
import mongoose from "mongoose"
import bookRoutes from "./routes/bookRoutes.js"
const PORT = 8000

const server = express()

server.use(cors())

/*server.use(cors({
    origin:"http://localhost:3000",
    methods:['GET','POST','PUT','DELETE'],
    allowedHeaders:['Content-Type'],
}))
*/
server.use(express.json())

server.get('/',(req,res)=>{
    res.send('welcome MERN stack dev')
})

server.use('/books',bookRoutes)
mongoose
.connect(mongoDbUrl)
.then(()=>{
 console.log('connected to database successfully');
  server.listen(PORT,(req,res)=>{
    console.log(`connected from prot ${PORT}`);
    
})
})
.catch((error)=>{
 console.log(error);
})