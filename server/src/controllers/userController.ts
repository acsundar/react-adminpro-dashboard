import type { Request, Response } from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../services/userService";
import { CreateUserInput, UserRole, UserStatus } from "../types/user";

const validRoles: UserRole[] = ["Admin", "Editor", "Viewer"];
const validStatuses: UserStatus[] = ["Active", "Inactive"];

function isValidUser(body: CreateUserInput): boolean {
  return (
    typeof body.name === "string" &&
    body.name.trim().length > 0 &&
    typeof body.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) &&
    validRoles.includes(body.role) &&
    validStatuses.includes(body.status)
  );
}

function getId(id: string): number | null {
  const parseId = Number(id);

  return Number.isSafeInteger(parseId) && parseId > 0 ? parseId : null;
}

// GET ALL USERS
export async function getUsers(_req: Request, res: Response): Promise<void> {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users: ", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
}

// GET USER BY ID
export async function getUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  try {
    const id = getId(req.params.id);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });

      return;
    }

    const user = await getUserById(id);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error creating user: ", error);

    if ((error as { code?: string }).code === "23505") {
      res.status(409).json({
        success: false,
        message: "Email already exists",
      });

      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
}

// ADD USER BY ID
export async function addUser(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as CreateUserInput;

    if (!isValidUser(body)) {
      res.status(400).json({
        success: false,
        message: "Please provide valid user details.",
      });

      return;
    }

    const user = await createUser({
      ...body,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error updating user: ", error);

    if ((error as { code?: string }).code === "23505") {
      res.status(409).json({
        success: false,
        message: "Email already exists",
      });

      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
}

// UPDATE USER BY ID
export async function editUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  try {
    const id = getId(req.params.id);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });

      return;
    }

    const body = req.body as CreateUserInput;

    if (!isValidUser(body)) {
      res.status(400).json({
        success: false,
        message: "Please provide valid user details.",
      });

      return;
    }

    const user = await updateUser(id, {
      ...body,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error updating user: ", error);

    if ((error as { code?: string }).code === "23505") {
      res.status(409).json({
        success: false,
        message: "Email already exists",
      });

      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to update user",
    });
  }
}

// DELETE USER BY ID
export async function removeUser(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  try {
    const id = getId(req.params.id);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });

      return;
    }

    const deleted = await deleteUser(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting user: ", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
  }
}
