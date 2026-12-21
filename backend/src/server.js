import app from "./app.js";
import { requireAuth } from "./middleware/authMiddleware.js";
import profileRoutes from "./modules/profile/profile.routes.js";
import { notFound } from "./middleware/notFoundMiddleware.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import categoryRoutes from "./modules/category/category.routes.js";
import transactionRoutes from "./modules/transaction/transaction.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";

const PORT = Number(process.env.PORT || 3000);

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({
    message: "Authentication successful.",
    user: {
      id: req.user.id,
      email: req.user.email
    }
  });
});

app.use("/api/profile", profileRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/transactions", transactionRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`FinTrack API is running on port ${PORT}`);
});