const Expense = require('../models/expense');
const User = require('../models/user');

exports.addExpense = async (req, res) => {
    const { amount, description } = req.body;

    const expense = await Expense.create({
        amount,
        description,
        userId: req.user.userId
    });

    const user = await User.findByPk(req.user.userId);

    await user.update({
        totalExpenses: user.totalExpenses + Number(amount)
    });

    res.status(201).json(expense);
};