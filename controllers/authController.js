import *as userServices from '../services/userServices.js';
import *as authServices from '../services/authServices.js';

//show registeration form
export function showregisterform(req, res) {
    res.render('register',{error:null})
}

//handle registrationk
export async function register(req, res) {
    try {
        const { username, email, password } = req.body;
        //basic validation
        if (!username || !email || !password) {
            return res.render('register', {
                error:'All fields are required'
            })
        }

        //create user
         const user = await userServices.createUser({
      username,
      email,
      password
    });
        //store user in session

        req.session.user = user;

        res.redirect('/dashboard');

        

    }
    catch (error) {
        res.render('register', {
            error:error.message
        })
    }
}

//handle login form

export function showloginform(req, res) {
    res.render('login', { error: null });
}

//handle login
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !passaword) {
            return res.render('login', {
                error: 'Email and password are required'
            });
        }
        //authentication user
        const user = await authServices.loginuser(email, password);

        // store user in session

        req.session.user = user;

        res.redirect('/dashboard');
    }
    catch (error) {
        res.render('login', {
            error:error.message
        })
    }
}

//logout
export function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      console.log('Error destroying session:', err);
    }
    res.redirect('/');
  });
}


//show dashboard
export function showdashboard(req,res) {
    res.render('dashboard', {
        user:req.session.user
    })
}