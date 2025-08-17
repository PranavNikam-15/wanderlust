const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/users');
const { saveRedirectUrl } = require('../middleware');
const userController = require('../controllers/users');

router
    .route('/signup')
    .get( userController.rederSignUpForm)
    .post( userController.signUp);

router
    .route('/login')
    .get(userController.rederLoginForm)
    .post( 
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect : '/login', 
            failureFlash : true,
        }),
        userController.login
    );

router.get('/logout', userController.logout);

module.exports = router;