import app from "./app.js";


// ==========================================
// IMPORT MIDDLEWARE
// ==========================================

import { requireAuth } from "./middleware/authMiddleware.js";

import { notFound } from "./middleware/notFoundMiddleware.js";

import { errorHandler } from "./middleware/errorMiddleware.js";


// ==========================================
// IMPORT MODULE ROUTES
// ==========================================

import profileRoutes from "./modules/profile/profile.routes.js";

import categoryRoutes from "./modules/category/category.routes.js";

import transactionRoutes from "./modules/transaction/transaction.routes.js";

import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";

import budgetRoutes from "./modules/budget/budget.routes.js";

import savingsRoutes from "./modules/savings/savings.routes.js";

import rateRoutes from "./modules/rates/rates.routes.js";

import importRoutes from "./modules/transaction/import.routes.js";


// ==========================================
// SERVER CONFIGURATION
// ==========================================

const PORT = Number(process.env.PORT || 3000);


// ==========================================
// AUTHENTICATION TEST ENDPOINT
// ==========================================

app.get("/api/auth/me", requireAuth, (req, res) => {
    return res.status(200).json({
        message: "Authentication successful.",

        user: {
            id: req.user.id,

            email: req.user.email
        }
    });
});


// ==========================================
// REGISTER API ROUTES
// ==========================================


// Profile management.

app.use(
    "/api/profile",
    profileRoutes
);


// Category management.

app.use(
    "/api/categories",
    categoryRoutes
);


// CSV transaction import.

app.use(
    "/api/transactions/import",
    importRoutes
);


// Transaction management.

app.use(
    "/api/transactions",
    transactionRoutes
);


// Dashboard and analytics.

app.use(
    "/api/dashboard",
    dashboardRoutes
);


// Budget management.

app.use(
    "/api/budgets",
    budgetRoutes
);


// Savings goals and contributions.

app.use(
    "/api/savings",
    savingsRoutes
);


// Currency exchange rates.

app.use(
    "/api/rates",
    rateRoutes
);


// ==========================================
// ERROR HANDLING MIDDLEWARE
// ==========================================


// Handle unknown API routes.

app.use(notFound);


// Handle application errors.

app.use(errorHandler);


// ==========================================
// START EXPRESS SERVER
// ==========================================

app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `FinTrack API is running on port ${PORT}`
    );
});