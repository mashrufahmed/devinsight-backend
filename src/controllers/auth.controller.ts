import bcrypt from 'bcryptjs';
import expressAsyncHandler from 'express-async-handler';
import createHttpError from 'http-errors';
import { User } from '../schemas';
import { createResponse, generateToken } from '../utils';

export const register = expressAsyncHandler(async (req, res, next) => {
  const { full_name, email, password } = req.body;

  if (!full_name || !email || !password) {
    return next(new createHttpError.BadRequest('Missing required fields'));
  }

  const exitingUser = await User.findOne({ email });
  if (exitingUser) {
    return next(new createHttpError.Conflict('User already exists'));
  }

  const userName = email.split('@')[0];
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    full_name,
    email,
    password: hashedPassword,
    username: `&${userName}`,
    is_active: false,
    is_verified: false,
  });

  createResponse(res, 201, 'User created successfully', user);
});

export const login = expressAsyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new createHttpError.BadRequest('Missing required fields'));
  }
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return next(new createHttpError.NotFound('User not found'));
  }
  const isPasswordMatch = await bcrypt.compare(
    password,
    user.password as string,
  );
  if (!isPasswordMatch) {
    return next(new createHttpError.Unauthorized('Invalid credentials'));
  }
  const token = generateToken({
    id: String(user._id),
    email: user.email as string,
  });
  createResponse(res, 200, 'User logged in successfully', {
    user,
    token,
  });
});

export const loginWithOauth = expressAsyncHandler(async (req, res, next) => {
  const { name, email, avatar } = req.body;
  if (!name || !email || !avatar) {
    return next(new createHttpError.BadRequest('Missing required fields'));
  }
  const userName = email.split('@')[0];
  const user = await User.findOne({ email });
  if (user) {
    const token = generateToken({ id: String(user._id), email: user.email });
    createResponse(res, 200, 'User logged in successfully', {
      user,
      token,
    });
  } else {
    const user = await User.create({
      full_name: name,
      email,
      avatar_url: avatar,
      username: `&${userName}`,
      is_active: true,
      is_verified: true,
      provider: 'oauth',
    });
    const token = generateToken({ id: String(user._id), email: user.email });
    createResponse(res, 200, 'User logged in successfully', {
      user,
      token,
    });
  }
});

export const updateUser = expressAsyncHandler(async (req, res, next) => {
  const { full_name, avatar_url } = req.body;
  const user = await User.findById(req?.user?.id);
  if (!user) {
    return next(new createHttpError.NotFound('User not found'));
  }
  user.full_name = full_name;
  user.avatar_url = avatar_url;
  await user.save();
  createResponse(res, 200, 'User updated successfully', user);
});

export const updatePassword = expressAsyncHandler(async (req, res, next) => {
  const { oldPassword, newPassword } = req.body;
  const user = await User.findById(req?.user?.id).select('+password');
  if (!user) {
    return next(new createHttpError.NotFound('User not found'));
  }
  const isPasswordMatch = await bcrypt.compare(
    oldPassword,
    user.password as string,
  );
  if (!isPasswordMatch) {
    return next(new createHttpError.BadRequest('Invalid old password'));
  }
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedPassword;
  await user.save();
  createResponse(res, 200, 'Password updated successfully', null);
});

export const sendVerificationMail = expressAsyncHandler(
  async (req, res, next) => {
    const user = await User.findById(req?.user?.id);
    if (!user) {
      return next(new createHttpError.NotFound('User not found'));
    }

    const code = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit code

    createResponse(res, 200, 'Email verification sent successfully', null);
  },
);

export const verifyMail = expressAsyncHandler(async (req, res, next) => {});
