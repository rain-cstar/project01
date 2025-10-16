const express=require('express')
const expressJoi=require('@escook/express-joi')
const {add_cate_schema}=require('../schema/artcate')
const artcate_handler=require('../router_handler/artcate')
const router=express.Router()
router.get('/cates',artcate_handler.getArticleCates)
router.post('/addcates',expressJoi(add_cate_schema),artcate_handler.addArticleCates)
module.exports=router