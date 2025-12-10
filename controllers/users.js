const User = require("../models/user")

module.exports.renderSignupFoam =(req,res)=>{
    res.render("users/signup.ejs");
}


module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        console.log(username,password);  
    const newUser = new User({
        email,
        username
    })
    // console.log(password);
     const registeredUser = await User.register(newUser,password);
     console.log(registeredUser);
     req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to wanderlust");
        res.redirect("/listings");
     })
    
    } catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderloginFoam = (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login= async(req,res)=>{
    req.flash("success","welcome back wanderlust ! You are logged In!");
    res.redirect(res.locals. redirectUrl || "/listings"); 
}

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");
    })
}