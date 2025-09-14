// backend/routes/data.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Item = require('../models/Item'); 

// Protected Route: Get all items
router.get('/', auth, async (req, res) => {
  try {
    const items = await Item.findAll();
    res.json(items); 
  } catch (error) {
    res.status(500).json({ message: 'Error fetching items', error });
  }
});

// Protected Route: Create a new item
router.post('/', auth, async (req, res) => {
  try {
    const newItem = await Item.create(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create item', error });
  }
});

module.exports = router;