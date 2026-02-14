import { model, Schema, type Document } from 'mongoose';

export interface IUser extends Document {
  full_name: string;
  email: string;
  password?: string;
  username: string;
  avatar_url?: string;
  is_active: boolean;
  is_verified: boolean;
  provider: 'local' | 'oauth';
}

const userSchema = new Schema<IUser>(
  {
    full_name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: false,
      select: false,
      default: null,
    },
    username: {
      type: String,
      required: true,
    },
    avatar_url: {
      type: String,
      required: false,
    },
    is_active: {
      type: Boolean,
      required: true,
      default: true,
    },
    is_verified: {
      type: Boolean,
      required: true,
      default: false,
    },
    provider: {
      type: String,
      required: true,
      default: 'local',
    },
  },
  {
    timestamps: true,
  },
);

const User = model<IUser>('User', userSchema);
export default User;
