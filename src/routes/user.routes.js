const router = require('express').Router();
const userController = require('../controllers/user.controller')
const { authenticate, authorize } = require('../mw/auth.mw')

router.use(authenticate);

router.get('/', authorize('Admin'), userController.list);
router.get('/:id', authorize('Admin'), userController.get);
router.post('/', authorize('Admin'), userController.create);
router.delete('/:id', authorize('Admin'), userController.remove);
router.put('/:id', userController.update);

module.exports = router;