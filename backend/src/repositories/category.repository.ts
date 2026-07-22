import { db } from "../config/db.js";

export const getCategories = async () => {
  return db.selectFrom("categories").selectAll().execute();
};

export const createCategory = async (name: string) => {
  return db
    .insertInto("categories")
    .values({ name })
    .returningAll()
    .executeTakeFirst();
};

export const updateCategory = async (id: number, name: string) => {
  return db
    .updateTable("categories")
    .set({ name })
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

export const getCategoryByName = async (name: string) => {
  return db
    .selectFrom("categories")
    .selectAll()
    .where("name", "=", name)
    .executeTakeFirst();
};