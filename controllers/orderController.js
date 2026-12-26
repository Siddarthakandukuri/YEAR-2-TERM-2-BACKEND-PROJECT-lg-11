
const mongoose = require("mongoose");
const Item = require("../models/Item");
const Order = require("../models/Order");

// CREATE ORDER
async function createOrder(req, res, next) {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: "Order must contain at least one item"
    });
  }

  let session;

  try {
    session = await mongoose.startSession();

    let createdOrder;

    await session.withTransaction(async () => {
      const quantities = new Map();

      // Combine duplicate food items
      for (const requested of items) {
        const quantity = Number(requested.quantity);

        if (
          !mongoose.isValidObjectId(requested.itemId) ||
          !Number.isInteger(quantity) ||
          quantity < 1
        ) {
          const error = new Error(
            "Each item needs a valid itemId and positive quantity"
          );
          error.statusCode = 400;
          throw error;
        }

        const id = requested.itemId.toString();

        quantities.set(
          id,
          (quantities.get(id) || 0) + quantity
        );
      }

      const orderItems = [];
      let totalAmount = 0;

      for (const [itemId, quantity] of quantities) {
        // Reduce stock only when sufficient stock exists
        const item = await Item.findOneAndUpdate(
          {
            _id: itemId,
            stock: { $gte: quantity }
          },
          {
            $inc: { stock: -quantity }
          },
          {
            new: true,
            session
          }
        );

        if (!item) {
          const existingItem = await Item.findById(itemId)
            .session(session);

          const error = new Error(
            existingItem
              ? `Only ${existingItem.stock} ${existingItem.name} available. You requested ${quantity}.`
              : "Food item not found."
          );

          error.statusCode = 400;
          throw error;
        }

        orderItems.push({
          item: item._id,
          name: item.name,
          quantity,
          price: item.price
        });

        totalAmount += item.price * quantity;
      }

      const docs = await Order.create(
        [{
          customer: req.user._id,
          items: orderItems,
          totalAmount
        }],
        { session }
      );

      createdOrder = docs[0];
    });

    res.status(201).json({
      message: "Order placed successfully",
      order: createdOrder
    });

  } catch (error) {
    next(error);
  } finally {
    if (session) {
      await session.endSession();
    }
  }
}


// GET ALL ORDERS
async function getOrders(req, res, next) {
  try {
    const filter =
      req.user.role === "staff"
        ? {}
        : { customer: req.user._id };

    const orders = await Order.find(filter)
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    next(error);
  }
}


// GET SINGLE ORDER
async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer", "name email");

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (
      req.user.role !== "staff" &&
      order.customer._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You cannot view this order"
      });
    }

    res.json(order);

  } catch (error) {
    next(error);
  }
}


// UPDATE ORDER STATUS
async function updateOrder(req, res, next) {
  let session;

  try {
    if (req.user.role !== "staff") {
      return res.status(403).json({
        message: "Only staff can change order status"
      });
    }

    const allowed = [
      "accepted",
      "preparing",
      "prepared",
      "cancelled"
    ];

    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({
        message: `Status must be one of: ${allowed.join(", ")}`
      });
    }

    session = await mongoose.startSession();

    let updatedOrder;

    await session.withTransaction(async () => {
      const order = await Order.findById(req.params.id)
        .session(session);

      if (!order) {
        const error = new Error("Order not found");
        error.statusCode = 404;
        throw error;
      }

      if (order.status === "prepared") {
        const error = new Error(
          "Prepared orders are locked and cannot be modified"
        );
        error.statusCode = 409;
        throw error;
      }

      // A cancelled order cannot be changed again.
      // This prevents stock from being restored twice.
      if (order.status === "cancelled") {
        const error = new Error(
          "Cancelled orders are locked and cannot be modified"
        );
        error.statusCode = 409;
        throw error;
      }

      // Restore stock when staff cancels an order
      if (req.body.status === "cancelled") {
        for (const orderedItem of order.items) {
          const restoredItem = await Item.findByIdAndUpdate(
            orderedItem.item,
            {
              $inc: {
                stock: orderedItem.quantity
              }
            },
            {
              new: true,
              session
            }
          );

          if (!restoredItem) {
            const error = new Error(
              `Cannot restore stock because ${orderedItem.name} no longer exists in the menu.`
            );
            error.statusCode = 409;
            throw error;
          }
        }
      }

      order.status = req.body.status;

      await order.save({ session });

      updatedOrder = order;
    });

    res.json({
      message:
        req.body.status === "cancelled"
          ? "Order cancelled successfully. Stock has been restored."
          : "Order status updated successfully.",
      order: updatedOrder
    });

  } catch (error) {
    next(error);
  } finally {
    if (session) {
      await session.endSession();
    }
  }
}


// DELETE ORDER
async function deleteOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (order.status === "prepared") {
      return res.status(409).json({
        message: "Prepared orders are locked and cannot be deleted"
      });
    }

    if (order.status === "cancelled") {
      return res.status(409).json({
        message: "Cancelled orders cannot be deleted"
      });
    }

    if (
      req.user.role !== "staff" &&
      order.customer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You cannot delete this order"
      });
    }

    await order.deleteOne();

    res.json({
      message: "Order deleted successfully"
    });

  } catch (error) {
    next(error);
  }
}


// EXPORT FUNCTIONS
module.exports = {
  createOrder,
  getOrders,
  getOrder,
  updateOrder,
  deleteOrder
};
