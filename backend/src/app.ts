import express from "express";
import cors from "cors";
import categoryRoutes from "./routes/category.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import expenseRoutes from "./routes/expense.routes.js";
import summaryRoutes from "./routes/summary.routes.js";
import incomeRoutes from "./routes/income.routes.js";
import reportRoutes from "./routes/report.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Expense Tracker API");
});

app.use("/categories", categoryRoutes);

app.use("/expenses", expenseRoutes);

app.use("/summary", summaryRoutes);

app.use("/incomes", incomeRoutes);

app.use("/reports", reportRoutes);


app.use(errorHandler);

export default app;

