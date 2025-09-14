// backend/server.js
const express = require('express');
const cors = require('cors'); 
const { sequelize, connectDB } = require('./config/database');
const User = require('./models/User'); 
const Item = require('./models/Item'); 

const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');

const app = express();

app.use(express.json());
app.use(cors()); 


connectDB();

sequelize.sync({ force: false }).then(() => {
    console.log("Database & tables created!");
}).catch((err) => {
    console.error('Error syncing database:', err);
});

app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});