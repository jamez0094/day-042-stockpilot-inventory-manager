const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_FILE = path.join(__dirname, '..', 'data', 'items.json');

// Helper function to read items from JSON file
const readItems = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading items data:', error);
    return [];
  }
};

// Helper function to write items to JSON file
const writeItems = (items) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing items data:', error);
  }
};

// GET all inventory items
router.get('/', (req, res) => {
  const items = readItems();
  res.json(items);
});

// GET a single inventory item by ID
router.get('/:id', (req, res) => {
  const items = readItems();
  const item = items.find((i) => i.id === req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// POST a new inventory item
router.post('/', (req, res) => {
  const items = readItems();
  const newItem = { id: uuidv4(), ...req.body };

  // Basic validation
  if (!newItem.name || !newItem.quantity || !newItem.price) {
    return res.status(400).json({ message: 'Name, quantity, and price are required.' });
  }

  items.push(newItem);
  writeItems(items);
  res.status(201).json(newItem);
});

// PUT (update) an existing inventory item
router.put('/:id', (req, res) => {
  const items = readItems();
  const itemIndex = items.findIndex((i) => i.id === req.params.id);

  if (itemIndex !== -1) {
    const updatedItem = { ...items[itemIndex], ...req.body, id: req.params.id };

    // Basic validation
    if (!updatedItem.name || !updatedItem.quantity || !updatedItem.price) {
      return res.status(400).json({ message: 'Name, quantity, and price are required.' });
    }

    items[itemIndex] = updatedItem;
    writeItems(items);
    res.json(updatedItem);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// DELETE an inventory item
router.delete('/:id', (req, res) => {
  const items = readItems();
  const initialLength = items.length;
  const newItems = items.filter((i) => i.id !== req.params.id);

  if (newItems.length < initialLength) {
    writeItems(newItems);
    res.status(204).send(); // No content
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

module.exports = router;
