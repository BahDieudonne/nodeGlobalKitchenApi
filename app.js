import express from 'express';
import mongoose from 'mongoose';
import recipeRoutes from "./src/routes/recipe.routes.js";

const app = express();
const PORT = 7000;

app.use(express.json());

// TO: Connect to MongoDB URL local
mongoose.connect('mongodb://localhost:27017/globalKitchenDB').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error occurred while connecting to MongoDB', err);
});

// Use our recipe routes
app.use("/recipes", recipeRoutes);

// Error Handler to catch bad IDs or missing fields without crashing
app.use((err, req, res, next) => {
    console.log("Something went wrong:", err.message);
    
    if (err.name === 'CastError') {
        return res.status(404).json({ message: "Invalid ID format used" });
    }
    
    res.status(500).json({ error: err.message });
});

// Start the server at PORT
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));