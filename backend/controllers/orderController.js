const db = require('../config/db');

exports.createOrder = async (req, res) => {
    try {
        const { name, address, quantity, notes, special_notes, delivery_date } = req.body;
        
        // Basic validation
        if (!name || !address || !quantity || !delivery_date) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const query = `
            INSERT INTO orders (name, address, quantity, notes, special_notes, delivery_date) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(query, [name, address, quantity, notes, special_notes, delivery_date]);
        
        res.status(201).json({ message: "Order created successfully", orderId: result.insertId });
    } catch (err) {
        console.error("Error creating order:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const [orders] = await db.query("SELECT * FROM orders ORDER BY created_at DESC");
        res.status(200).json(orders);
    } catch (err) {
        console.error("Error fetching orders:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: "Status is required" });
        }

        const query = "UPDATE orders SET status = ? WHERE id = ?";
        const [result] = await db.query(query, [status, id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.status(200).json({ message: "Order status updated successfully" });
    } catch (err) {
        console.error("Error updating order:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
