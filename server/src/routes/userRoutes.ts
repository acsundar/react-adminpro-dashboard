import { Router } from "express";
import {
  addUser,
  editUser,
  getUser,
  getUsers,
  removeUser,
} from "../controllers/userController";

const router = Router();

router.get("/", getUsers);
router.get("/:id", getUser);
router.post("/", addUser);
router.put("/:id", editUser);
router.delete("/:id", removeUser);

export default router;
