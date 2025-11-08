import *as userServices from '../services/userServices.js';

//enbale user 
export async function enableuser(req,res) {
    try {
        const userid = req.params.id;

        await userServices.updateuserstatus(userid, 'active');

        req.session.message = 'user enabled successfully';
        res.redirect('/admin/users');
    }
    catch (error) {
        req.session.message = `error- ${error.message}`;
        res.redirect('/admin/users');
    }
}

//disable user 
export async function disableuser(req, res) {
    try {
        const userid = req.params.id;

        await userServices.updateuserstatus(userid, 'inactive');

        req.session.message = 'user disabled sucessfully';
        res.redirect('/admin/users');
    } catch (error) {
        req.sesssion.message = `error - ${error.message}`;
        res.redirect('/admin/users')
        
    }
}
