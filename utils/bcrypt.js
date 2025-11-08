import bcrypt from 'bcrypt';

export async function hashpassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

export async function verifypassword(password,hashedpassword) {
    return await bcrypt.compare(password,hashedpassword)
}

export function requireAuth(req, res, next) {
    if (req.session.user) {
        next();
    }
    else {
        res.redirect('/login')
    }
}

export function reqAdmin(req, res, next) {
    if (req.session.user && req.session.user.role === 'admin') {
        next();

    }
    else {
        res.status(403).send('access denied')
    }
}