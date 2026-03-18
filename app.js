const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');

const User = require('./models/user');
const Expense = require('./models/expense');
const Order = require('./models/order');

const userRoutes = require('./routes/userRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

User.hasMany(Expense);
Expense.belongsTo(User);

User.hasMany(Order);
Order.belongsTo(User);

app.use('/user', userRoutes);
app.use('/expense', expenseRoutes);
app.use('/premium', purchaseRoutes);

sequelize.sync()
    .then(() => {
        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    });