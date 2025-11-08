import * as userServices from '../services/userServices.js';

//show all users (admin only)
export async function showallusers(res,req) {
    try {
        const users = await userServices.getallusers();

        res.render('users', {
            user: req.session.user,
            users: users,
            message: req.session.messasge || null
        });

        //clear message after showing
        req.session.message = null;

    } catch (error) {
        res.render('users', {
            user: req.session.user,
            message:`errror - ${error.message}`
        })
    }
}