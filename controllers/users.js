const User = require('../models/users');

module.exports.rederSignUpForm = (req, res) => {
    res.render('users/signup');
}

module.exports.signUp = async (req, res) => {
    try{
        let { username, email, password } = req.body;
        const newUser = new User({username, email});
        let registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if(err) return next(err);
            req.flash('success', 'User registered successfully');
            res.redirect('/listings');  
        });
    } catch(e){
       req.flash('error', e.message);
       res.redirect('/signup');
    }
}

module.exports.rederLoginForm =(req, res)=>{
    res.render('users/login');
}

module.exports.login = async (req, res) => {
    req.flash('success', "Welcome back to wanderlust!");
    let redirectUrl = res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);              
}

module.exports.logout =  (req, res, next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash('success', "you are logged out!");
        res.redirect('/listings');
    });
}