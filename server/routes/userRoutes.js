import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/userController.js';

const router = new Router();

// GET /api/users - все пользователи
router.get('/', getAllUsers);

// GET /api/users/:id - пользователь по ID
router.get('/:id', getUserById);

// POST /api/users - создать пользователя
router.post('/', createUser);

// PUT /api/users/:id - обновить пользователя
router.put('/:id', updateUser);

// DELETE /api/users/:id - удалить пользователя
router.delete('/:id', deleteUser);

export default router;