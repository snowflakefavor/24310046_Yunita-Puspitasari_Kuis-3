const express = require('express');
const router = express.Router();
const {
  createFeature,
  getAllFeatures,
  cairFeatureById,
  updateFeature,
  deleteFeature
} = require('../controllers/featureController');

router.post('/features', createFeature);
router.get('/features', getAllFeatures);
router.get('/features/:id', cairFeatureById);
router.put('/features/:id', updateFeature);
router.delete('/features/:id', deleteFeature);

module.exports = router;