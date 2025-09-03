const express = require('express');
const router = express.Router();
const uploads = require('../config/MulterConfig');
const { protectRoute, adminOrSuperAdmin } = require('../Middleware/Protect.route');
const { createFavourite,
    getFavourites,
    deleteFavourite}=require('../Controller/Favourite.controller')

router.post('/create',uploads.array('images',100),protectRoute,createFavourite);
router.get('/get/:id', protectRoute,getFavourites);
router.delete('/delete/:userId/:relatedId',protectRoute,deleteFavourite);
module.exports=router