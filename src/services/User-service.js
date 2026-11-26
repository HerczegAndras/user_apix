const bcrypt = require('bcrypt');
const userRepository = require('../repositories/user.repository')
const AppError = require('../utils/AppError')
const SALT_ROUND = 10;

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

module.exports = {
    getAll() {
        return userRepository.findAll();
    },

    async getById(id) {
        const user = await userRepository.findById(id);
        if (!user) throw new AppError('Felhasznaló nem található', 404);
        return user
    },

    async create({ name, email, password, role }) {
        if (!name || !email || !password) throw new AppError('A név,az email,a jelszó KÖTELEZÖÖÖ', 400);
        if (password.length < 6) throw new AppError('A  jelszó legalább 6 katrakter legyen ', 400);
        if (await userRepository.findByEmail(email)) throw new AppError('Az email foglalt ,mint anyukád ma este', 400);

        const hash = await bcrypt.hash(password, SALT_ROUND);
        return userRepository.create({ name, email, password: hash, role });
    },

    async update(id, data, currentUser) {
        const isAdmin = currentUser.role === 'Admin';
        if (!isAdmin && currentUser.id !== Number(id)) throw new AppError('NIncs jogosultságpd te csöves', 403);

        const changes = pick(data, isAdmin ? ['name', "email", 'password', 'role'] : ['name', 'email', 'password']);

        if (changes.email) {
            const existing = await userRepository.findByEmail(changes.email);
            if (existing && existing.id !== Number(id)) throw new AppError('Az email foglalt ,mint anyukád ma este', 409);
        }
        if (changes.password) {
            if (changes.password.length < 6) throw new AppError('A  jelszó legalább 6 katrakter legyen ', 400);
            changes.password = await bcrypt.hash(changes.password, SALT_ROUND);
        }
        const user = await userRepository.update(id, changes);
        if (!user) throw new AppError('A felhasznaló nem található ', 404);
        return user;
    },

    async remove(id) {
        if (!(await userRepository.remove(id))) throw new AppError('Felhasznaló nem található', 404);
    },


}