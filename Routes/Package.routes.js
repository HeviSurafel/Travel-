const express = require('express');
const router = express.Router();
const { protectRoute, adminOrSuperAdmin } = require('../Middleware/Protect.route');
const uploads= require('../config/MulterConfig');
const { createPackage,
  updatePackage,
  getAllPackages,
  deletedPackage,}= require('../Controller/Package.controller');
router.post('/create', uploads.array('images', 10), protectRoute, adminOrSuperAdmin, createPackage);
router.put('/update/:id', uploads.array('images', 10), protectRoute, adminOrSuperAdmin, updatePackage);
router.get('/getall', protectRoute, getAllPackages);
router.delete('/delete/:id', protectRoute, adminOrSuperAdmin, deletedPackage);
module.exports = router;
