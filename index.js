// import json server
const jsonServer= require('json-server')
// create  a server for resumebuider
const resumebulder=jsonServer.create()
// router
const router=jsonServer.router('db.json')
// Middeleware setting
const middleware=jsonServer.defaults()
// PORT
 const PORT=3000 || process.env.PORT

//  call all these

// use middleware for json server
resumebulder.use(middleware)

// use router for clientrequest
resumebulder.use(router)


resumebulder.listen(PORT,()=>{
    console.log(`RESume_buider app started runing at port:${PORT} ..and waiting for clientrequst`);
    
}
)