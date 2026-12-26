const router = require("express").Router();
const { createOrder, getOrders, getOrder, updateOrder, deleteOrder } = require("../controllers/orderController");
const { protect, staffOnly } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrder);
router.patch("/:id/status", staffOnly, updateOrder);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);

module.exports = router;