const { Router } = require("express")

function isAuthenticated(req, res, next){
  if(!req.session.email || !req.session)  {
    return res.redirect('/students_table')

  }
  next()
}







module.exports= {isAuthenticated}