const express=require('express');
const expressJWT=require('express-jwt')
const config=require('./config')
const app=express();
const joi=require('@hapi/joi')
const cors=require('cors')
const userinfoRouter=require('./router/userinfo')
const artCateRouter=require('./router/artcate')
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use((req,res,next)=>{
  res.cc=(err,status=1)=>{
  res.send({
    status,
    message:err instanceof Error ? err.message : err
  })
}
  next()
})
app.use(expressJWT({secret:config.jwtSecretKey}).unless({path:[/^\/api\//]}))
const userRouter=require('./router/user')
app.use('/api',userRouter)
app.use('/my',userinfoRouter)
app.use('my/article',artCateRouter)
app.use((err,req,res,next)=>{
  if(err instanceof joi.ValidationError) return res.cc(err)
  if(err.name==='UnauthorizedError') return res.cc('身份验证失败')
  res.cc(err)
})
app.listen(3006,()=>{
  console.log('server running at http://127.0.0.1:3006')
})