import { db } from "../config/db.js";

export const getAllUsersModel = async () => {
  const [rows] = await db.execute(
    "SELECT id, role, name, email, mobile, active, school_id, created_at FROM users"
  );
  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
  return rows.length > 0 ? rows[0] : null;
};

export const getUserByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows.length > 0 ? rows[0] : null;
};

export const createUser = async (userData) => {
  const sql = `
    INSERT INTO users (role, name, email, password, mobile, active, school_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
  `;
  const [result] = await db.execute(sql, [
    userData.role,
    userData.name,
    userData.email,
    userData.password,
    userData.mobile,
    userData.active ?? 1,
    userData.school_id ?? null,
  ]);
  return result.insertId;
};

export const updateUserById = async (id, data) => {
  const sql = `
    UPDATE users 
    SET role = ?, name = ?, email = ?, password = ?, mobile = ?, active = ?, school_id = ?
    WHERE id = ?
  `;
  const [result] = await db.execute(sql, [
    data.role,
    data.name,
    data.email,
    data.password,
    data.mobile,
    data.active ?? 1,
    data.school_id ?? null,
    id,
  ]);
  return result.affectedRows > 0;
};

export const deleteUserById = async (id) => {
  const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
