import { User } from '../models/user.js';

// Получить всех пользователей
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] } // не возвращаем пароль
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить пользователя по ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
      include: ['offers', 'reviews']
    });
    
    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Создать нового пользователя
export const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const newUser = await User.create(userData);
    
    // Не возвращаем пароль
    const userWithoutPassword = newUser.toJSON();
    delete userWithoutPassword.password;
    
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Обновить пользователя
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userData = req.body;
    
    const [updated] = await User.update(userData, {
      where: { id }
    });
    
    if (!updated) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    const updatedUser = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Удалить пользователя
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await User.destroy({
      where: { id }
    });
    
    if (!deleted) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};