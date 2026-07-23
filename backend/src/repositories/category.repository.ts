import { db } from "../config/db.js";

export const getCategories = async (type?: "income" | "expense") => {
  let query = db.selectFrom("categories").selectAll();

  if (type) {
    query = query.where("type", "=", type);
  }

  return query.orderBy("name").execute();
};

export const createCategory = async (
  name: string,
  type: "income" | "expense",
) => {
  return db
    .insertInto("categories")
    .values({
      name,
      type,
    })
    .returningAll()
    .executeTakeFirst();
};

export const updateCategory = async (
  id: number,
  name: string,
  type: "income" | "expense",
) => {
  return db
    .updateTable("categories")
    .set({
      name,
      type,
    })
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};

export const deleteCategory = async (id: number) => {
  return db
    .deleteFrom("categories")
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};

export const getCategoryById = async (id: number) => {
  return db
    .selectFrom("categories")
    .selectAll()
    .where("id", "=", id)
    .executeTakeFirst();
};

export const getCategoryByName = async (
  name: string,
  type: "income" | "expense",
) => {
  return db
    .selectFrom("categories")
    .selectAll()
    .where("name", "=", name)
    .where("type", "=", type)
    .executeTakeFirst();
};
