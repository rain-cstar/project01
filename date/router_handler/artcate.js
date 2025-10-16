const db=require('../db/index')
exports.getArticleCates=(req,res)=>{
  const sql='select * from ev_article_cate where is_delete=0'
  db.query(sql,(err,results)=>{
    if(err) return res.cc(err)
    res.send({
      status:0,
      message:'获取文章分类数据成功',
      data:results
    })
  })
}
exports.addArticleCates=(req,res)=>{
  const sql='select * from ev_article_cate where is_delete=0'
  db.query(sql,(err,results)=>{
    if(err) return res.cc(err)
    res.send({
      status:0,
      message:'获取文章分类数据成功',
      data:results
    })
  })
}
exports.getArticleCates=(req,res)=>{
  const sql='select * from ev_article_cate where name=? or alias=? and is_delete=0'
  db.query(sql,[req.body.name,req.body.alia],(err,results)=>{
    if(err) return res.cc(err)
    if(results.length===2) return res.cc('提交的文章分类数据名与别名重复')
    if(results.length===1&&results[0].name==req.body.name&&results[0].alias==req.body.alias) return res.cc('提交的文章分类数据名与别名重复')
    if(results.length===1&&results[0].name==req.body.name) return res.cc('提交的文章分类数据的姓名重复')  
    if(results.length===1&&results[0].alias==req.body.alias) return res.cc('提交的文章分类数据的别名重复')
    const sql='insert into ev_article_cate set ?'
    db.query(sql,req.body,(err,results)=>{
      if(err) return res.cc(err)
      if(results.affectedRows!==0) return res.cc('添加文章分类数据失败')
      res.cc('添加成功',0)
    })
  })
}