//1. import
const jsonserver=require('json-server')

//2.create instance
const server=jsonserver.create()

//3. middleware

const middleware=jsonserver.defaults()

//4.Router
const router=jsonserver.router('db.json')

//5 use
server.use(middleware)
server.use(router)

//6. define port
const PORT=process.env.PORT||3000

//7.listen
server.listen(PORT,()=>{
    console.log('Server Connection');
    
})