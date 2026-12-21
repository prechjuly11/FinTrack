import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { prepareRate } from "../rates/rates.service.js";

import { validateTransactionInput } from "./transaction.controller.js";

import { AppError } from "../../utils/AppError.js";

import { unwrap } from "../../utils/validation.js";


const router = Router();


// ==========================================
// IMPORT TRANSACTIONS FROM CSV
// POST /api/transactions/import
// ==========================================

router.post(
    "/",
    requireAuth,
    prepareRate,
    async (req, res, next) => {
        try {

            const rows = req.body?.rows;


            // Validate the number of transactions.

            if (
                !Array.isArray(rows) ||
                rows.length < 1 ||
                rows.length > 500
            ) {
                throw new AppError(
                    "Import 1 to 500 rows.",
                    400
                );
            }


            // Validate each transaction.

            const validatedRows = rows.map(
                (row, index) => {
                    try {

                        return validateTransactionInput(row);

                    } catch (error) {

                        throw new AppError(
                            `CSV row ${index + 2}: ${error.message}`,
                            400
                        );

                    }
                }
            );


            // Import all validated transactions.

            const result = await req.db.rpc(
                "import_transactions",
                {
                    p_rows: validatedRows
                }
            );

            const count = unwrap(result);


            // Return the import result.

            return res.status(201).json({
                count: count,

                message: "Transactions imported successfully."
            });

        } catch (error) {

            next(error);

        }
    }
);


export default router;