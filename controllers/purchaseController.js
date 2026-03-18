const User = require('../models/user');

exports.updatePremium = async (req, res) => {
    const user = await User.findByPk(req.user.userId);

    await user.update({ isPremium: true });

    res.json({
        message: "You are premium now",
        isPremium: true
    });
};

exports.getLeaderboard = async (req, res) => {
    const users = await User.findAll({
        attributes: ['name', 'totalExpenses'],
        order: [['totalExpenses', 'DESC']]
    });

    res.json(users);
};