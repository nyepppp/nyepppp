const AdminUser = require('../models/AdminUser');
const jwt = require('jsonwebtoken');

const getAllAdminUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role } = req.query;

    const query = {};
    if (role) query.role = role;

    const skip = (page - 1) * limit;

    const users = await AdminUser.find(query)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit));
    const total = await AdminUser.countDocuments(query);

    res.json({
      data: users,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getAdminUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await AdminUser.findById(id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

const createAdminUser = async (req, res, next) => {
  try {
    const { username, email, password, role, department } = req.body;

    const existingUser = await AdminUser.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = new AdminUser({
      username,
      email,
      password,
      role: role || 'viewer',
      department: department || null,
      permissions: getPermissionsForRole(role),
    });

    await user.save();

    const userDoc = user.toObject();
    delete userDoc.password;

    res.status(201).json({ data: userDoc });
  } catch (error) {
    next(error);
  }
};

const updateAdminUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role, email, department } = req.body;

    const updates = {};
    if (email) updates.email = email;
    if (department) updates.department = department;
    if (role) {
      updates.role = role;
      updates.permissions = getPermissionsForRole(role);
    }

    const user = await AdminUser.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

const deleteAdminUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await AdminUser.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    res.json({ message: 'Admin user deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const deactivateAdminUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await AdminUser.findByIdAndUpdate(id, { isActive: false }, {
      new: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    res.json({ data: user, message: 'Admin user deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

const loginAdminUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await AdminUser.findOne({ username }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.isActive) {
      return res.status(401).json({ message: 'User account is inactive' });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here',
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );

    const userDoc = user.toObject();
    delete userDoc.password;

    res.json({
      token,
      user: userDoc,
      message: 'Login successful',
    });
  } catch (error) {
    next(error);
  }
};

const getPermissionsForRole = (role) => {
  const rolePermissions = {
    admin: [
      'view_users',
      'edit_users',
      'delete_users',
      'view_analytics',
      'edit_analytics',
      'view_models',
      'edit_models',
      'manage_switches',
      'manage_admins',
      'manage_versions',
    ],
    operator: ['view_users', 'edit_users', 'view_analytics', 'view_models'],
    technician: [
      'view_users',
      'view_analytics',
      'view_models',
      'edit_models',
      'manage_versions',
    ],
    viewer: ['view_users', 'view_analytics', 'view_models'],
  };

  return rolePermissions[role] || rolePermissions.viewer;
};

module.exports = {
  getAllAdminUsers,
  getAdminUserById,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
  deactivateAdminUser,
  loginAdminUser,
};
