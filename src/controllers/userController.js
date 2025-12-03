const User = require('../models/User');
const { exportUsersToCSV } = require('../utils/csvExport');
const fs = require('fs');
const path = require('path');

const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, sortBy = 'registrationTime', order = -1 } = req.query;

    const skip = (page - 1) * limit;
    const sort = { [sortBy]: parseInt(order) };

    const users = await User.find().sort(sort).skip(skip).limit(parseInt(limit));
    const total = await User.countDocuments();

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

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

const getUserByUID = async (req, res, next) => {
  try {
    const { uid } = req.params;
    const user = await User.findOne({ uid });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { uid, email, phone, registrationTime } = req.body;

    const existingUser = await User.findOne({ $or: [{ uid }, { email }] });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = new User({
      uid,
      email,
      phone,
      registrationTime: registrationTime || new Date(),
      lastActiveTime: registrationTime || new Date(),
    });

    await user.save();
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const user = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

const freezeUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      {
        isFrozen: true,
        frozenReason: reason || 'No reason provided',
        frozenTime: new Date(),
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ data: user, message: 'User account frozen successfully' });
  } catch (error) {
    next(error);
  }
};

const unfreezeUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      {
        isFrozen: false,
        frozenReason: null,
        unfrozenTime: new Date(),
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ data: user, message: 'User account unfrozen successfully' });
  } catch (error) {
    next(error);
  }
};

const exportUsersCSV = async (req, res, next) => {
  try {
    const users = await User.find();
    const fileName = `users_${Date.now()}.csv`;
    const filePath = path.join(process.cwd(), 'temp', fileName);

    if (!fs.existsSync(path.dirname(filePath))) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }

    await exportUsersToCSV(users, filePath);

    res.download(filePath, fileName, (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      fs.unlink(filePath, (error) => {
        if (error) console.error('Error deleting temp file:', error);
      });
    });
  } catch (error) {
    next(error);
  }
};

const getUserTokenConsumption = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      data: {
        uid: user.uid,
        email: user.email,
        tokenBalance: user.tokenBalance,
        totalTokenConsumed: user.totalTokenConsumed,
        monthlyTokenConsumed: user.monthlyTokenConsumed,
        billingCycle: user.billingCycle,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserByUID,
  createUser,
  updateUser,
  freezeUser,
  unfreezeUser,
  exportUsersCSV,
  getUserTokenConsumption,
};
