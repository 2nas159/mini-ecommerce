import express from "express";
import { login, register } from "../services/UserService";

const router = express.Router();

router.post("/register", async (request, response) => {
  try {
    const { firstName, lastName, email, password, gender } = request.body;
    console.log(request.body);
    const { status, data } = await register({
      firstName,
      lastName,
      email,
      password,
      gender,
    });
    response.status(status).json(data);
  } catch {
    response.status(500).send("Something went wrong!");
  }
});

router.post("/login", async (request, response) => {
  try {
    const { email, password } = request.body;
    const { status, data } = await login({ email, password });
    response.status(status).json(data);
  } catch {
    response.status(500).send("Something went wrong!");
  }
});

export default router;