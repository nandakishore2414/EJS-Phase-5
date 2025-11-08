import session from 'express-session';
export function setupSession() {
    return session({
        secret: 'your-secret-key',
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge:1000*60*60*24
        }
    })
}