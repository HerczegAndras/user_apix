const authService = require('../services/auth.service');
const AppError = require('../utils/AppError');


function authenticate(req, res, next) {
    const [type, token] = (req.header.authorization || '').split(' ')
    if (type !== 'Bearer' || !token) throw new AppError('Bejelentkezés szükséges')
    try {
        req.user = authService.verifyToken(token); // id,rola

    } catch (error) {
        next(error)

    }
}