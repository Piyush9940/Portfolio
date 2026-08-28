const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  certificationController,
  researchController,
  openSourceController,
  serviceController,
  testimonialController,
  statisticController,
  socialLinkController,
  searchPortfolio,
} = require('../controllers/extraController');

// Search
router.get('/search', searchPortfolio);

// Helper for generating standard CRUD routes
const registerCrudRoutes = (path, controller) => {
  router.get(`/${path}`, controller.getPublic);
  router.get(`/${path}/admin/all`, protect, controller.getAllAdmin);
  router.post(`/${path}`, protect, controller.create);
  router.put(`/${path}/:id`, protect, controller.update);
  router.delete(`/${path}/:id`, protect, controller.delete);
};

registerCrudRoutes('certifications', certificationController);
registerCrudRoutes('research', researchController);
registerCrudRoutes('opensource', openSourceController);
registerCrudRoutes('services', serviceController);
registerCrudRoutes('testimonials', testimonialController);
registerCrudRoutes('statistics', statisticController);
registerCrudRoutes('social-links', socialLinkController);

module.exports = router;
