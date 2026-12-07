const r=require('express').Router();r.get('/stats',require('../middleware/authMiddleware').protect,require('../controllers/dashboardController').stats);module.exports=r;
