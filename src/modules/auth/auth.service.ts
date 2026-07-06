import { UserModel } from "../user/user.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { generateToken } from "../../utils/generateToken.js";

export const AuthService = {
  // Public signup ALWAYS creates "employee" — never self-selected, security reasons
  async register(name: string, email: string, password: string) {
    const existing = await UserModel.findOne({ email });
    if (existing) throw ApiError.conflict("An account with this email already exists");

    const user = await UserModel.create({ name, email, password, role: "employee" });
    const token = generateToken({ id: user.id, role: user.role });

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  },

  async login(email: string, password: string) {
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) throw ApiError.unauthorized("Invalid email or password");

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw ApiError.unauthorized("Invalid email or password");

    const token = generateToken({ id: user.id, role: user.role });

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  },
};