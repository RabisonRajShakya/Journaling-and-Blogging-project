var express = require('express');
const User = require('../model/userModel');
const { createUserController, loginHandleController, getUserListController } = require('../controller/userController');
const { validateTokenMiddleware } = require('../middleware/AuthMiddleware');
const { adminOnlyMiddleware } = require('../middleware/RoleMiddleware');
const { getRecentUserProfileController, updateRecentUserProfileController, getUserProfileController } = require('../controller/profileController');
const { uploadMiddleware } = require('../middleware/FileHandleMiddleware');
// const { createProfileController } = require('../controller/profileController');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('user controller is not working');
});

// router.get('/john', function(req, res, next) {
//   res.send('This is johns profile');
// });

router.post("/create", createUserController);
router.post("/login", loginHandleController);
router.get("/list", validateTokenMiddleware, getUserListController);
// router.post("/google-login", googleLoginController);
// Profile routes
router.get(
  "/profile/me",
  validateTokenMiddleware,
  getRecentUserProfileController
);
router.put(
  "/profile/me",
  validateTokenMiddleware,
  uploadMiddleware.single("profileImage"),
  updateRecentUserProfileController
);

router.get(
  "/profile/:userId",
  validateTokenMiddleware,
  getUserProfileController
);

module.exports = router;
