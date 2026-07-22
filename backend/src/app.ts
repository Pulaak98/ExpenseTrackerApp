import express from "express";
import categoryRoutes from "./routes/category.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import expenseRoutes from "./routes/expense.routes.js";
import summaryRoutes from "./routes/summary.routes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Expense Tracker API");
});

app.use("/categories", categoryRoutes);

app.use("/expenses", expenseRoutes);

app.use("/summary", summaryRoutes);


app.use(errorHandler);

export default app;