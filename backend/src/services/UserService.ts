import userModel from "../models/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

interface RegisterParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: "Male" | "Female" | "Not prefer to say";
}

interface LoginParams {
  email: string;
  password: string;
}

export const register = async ({
  firstName,
  lastName,
  email,
  password,
  gender,
}: RegisterParams) => {
  try {
    const findUser = await userModel.findOne({ email });

    if (findUser) {
      return {
        data: "User already exists",
        status: 400,
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      gender,
    });
    await newUser.save();

    return { data: generateJWT({ firstName, lastName, email }), status: 200 };
  } catch (error) {
    return { data: "Error during registration", status: 500 };
  }
};

export const login = async ({ email, password }: LoginParams) => {
  try {
    const findUser = await userModel.findOne({ email });

    if (!findUser) {
      return {
        status: 400,
        data: "Incorrect email or password",
      };
    }

    const passwordMatch = await bcrypt.compare(password, findUser.password);
    if (passwordMatch) {
      return { data: generateJWT({ firstName: findUser.firstName, lastName: findUser.lastName, email }), status: 200 };
    }

    return {
      status: 400,
      data: "Incorrect email or password",
    };
  } catch (error) {
    return { data: "Error during login", status: 500 };
  }
};

const generateJWT = (data: any) => {
  return jwt.sign(data, process.env.JWT_SECRET || "", { expiresIn: "24h" });
};