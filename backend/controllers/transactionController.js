const Transaction = require("../models/Transaction")

const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find();
        res.json(transactions);
    } catch (error) {
        res.status(500).json({
            message : error.message
        });
    }
};

module.exports = {
    getTransactions
}

