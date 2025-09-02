const Order = require('../Database/Schema');

exports.OrderController = async (req, res) => {
  try {
    const orderData = req.body;

    if (!orderData || !orderData.name || !orderData.email || !orderData.phone) {
      console.log("Invalid order data received:", orderData);
      return res.status(400).json({ error: "Name, email, and phone are required" });
    }

    const newOrder = new Order(orderData);
    await newOrder.save();

    console.log("Order saved successfully:", newOrder);
    res.status(201).json({ message: "Order created successfully", data: newOrder });
    
  } catch (error) {
    console.error("Error occurred:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error occurred:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};



// Mark order as completed
exports.completedOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { completed: true },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json({ message: "Order marked as completed", data: order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};