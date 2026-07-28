import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Order from "./models/Order.js";

dotenv.config();

const app = express();

app.use(express.json());


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


// ===============================
// READ - Get all orders
// GET /orders
// ===============================
app.get("/orders", async (req, res) => {
    try {
        const orders = await Order.find();

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ===============================
// CREATE - Add new order
// POST /orders
// ===============================
app.post("/orders", async (req, res) => {
    try {
        const newOrder = new Order(req.body);

        const savedOrder = await newOrder.save();

        res.status(201).json(savedOrder);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ===============================
// UPDATE - Update order by ID
// PUT /orders/:id
// ===============================
app.put("/orders/:id", async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedOrder);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ===============================
// DELETE - Delete order by ID
// DELETE /orders/:id
// ===============================
app.delete("/orders/:id", async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Order deleted successfully",
            deletedOrder
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});