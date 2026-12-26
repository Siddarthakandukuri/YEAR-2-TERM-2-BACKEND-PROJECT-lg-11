const Item = require("../models/Item");

async function createItem(req, res, next) {
  try {
    const { name, description, price, stock } = req.body;
    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({ message: "name, price and stock are required" });
    }
    if (!Number.isFinite(Number(price)) || Number(price) < 0 ||
        !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      return res.status(400).json({ message: "Price must be non-negative and stock a non-negative integer" });
    }
    const item = await Item.create({ name, description, price: Number(price), stock: Number(stock) });
    res.status(201).json(item);
  } catch (error) { next(error); }
}

async function getItems(req, res, next) {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) { next(error); }
}

async function getItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) { next(error); }
}

async function updateItem(req, res, next) {
  try {
    if (req.body.stock !== undefined &&
        (!Number.isInteger(Number(req.body.stock)) || Number(req.body.stock) < 0)) {
      return res.status(400).json({ message: "Stock cannot be below zero and must be an integer" });
    }
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) { next(error); }
}

async function deleteItem(req, res, next) {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (error) { next(error); }
}

module.exports = { createItem, getItems, getItem, updateItem, deleteItem };