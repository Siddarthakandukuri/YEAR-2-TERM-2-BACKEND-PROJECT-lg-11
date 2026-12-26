const router = require("express").Router();
const { createItem, getItems, getItem, updateItem, deleteItem } = require("../controllers/itemController");
const { protect, staffOnly } = require("../middleware/authMiddleware");

router.get("/", getItems);
router.get("/:id", getItem);
router.post("/", protect, staffOnly, createItem);
router.put("/:id", protect, staffOnly, updateItem);
router.delete("/:id", protect, staffOnly, deleteItem);

module.exports = router;