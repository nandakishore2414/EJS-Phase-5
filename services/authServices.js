import { finduserbyemail } from "./userServices.js";
import { verifypassword } from "../utils/bcrypt.js";

//login user
export async function loginuser(email,password) {
    //find user by email
    const user = await finduserbyemail(email);
    if (!user) {
        throw new Error("user not found")
    }
    if (user.status !== 'active') {
        throw new Error("account is disabled")
    }
    

    //verify password
    const ispasswordvalid = await verifypassword(password, user.password);
    if (!ispasswordvalid) {
        throw new Error('invalid password')
    }

    const { password: _, ...userwithoutpassword } = user;
    return userwithoutpassword;
}