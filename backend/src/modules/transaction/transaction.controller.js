import { getTransactions } from "./transaction.service.js";

export async function getMyTransactions(req, res, next) {
    try {
        const transactions = await getTransactions(
            req.db,
            req.user.id
        );

        return res.status(200).json({
            message: "Transactions retrieved successfully.",
            transactions
        });

    } catch (error) {
        next(error);
    }
}