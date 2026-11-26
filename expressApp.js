
const express = require("express");
const app = express();

app.use(express.json());

// Sample food data
let foods = [
    {
        id: 1,
        foodName: "Pizza",
        category: "Fast Food",
        price: 250,
        availability: true
    },
    {
        id: 2,
        foodName: "Burger",
        category: "Fast Food",
        price: 120,
        availability: true
    },
    {
        id: 3,
        foodName: "Pasta",
        category: "Italian",
        price: 180,
        availability: false
    }
];

// GET all foods
app.get("/foods", (req, res) => {
    res.status(200).json(foods);
});

// GET food by ID
app.get("/foods/:id", (req, res) => {
    const food = foods.find(f => f.id == req.params.id);

    if (!food) {
        return res.status(404).json({
            message: "Food not found"
        });
    }

    res.json(food);
});

// POST add food
app.post("/foods", (req, res) => {
    const newFood = req.body;

    if (
        !newFood ||
        newFood.id === undefined ||
        !newFood.foodName ||
        !newFood.category ||
        typeof newFood.price !== "number" ||
        newFood.price <= 0 ||
        typeof newFood.availability !== "boolean"
    ) {
        return res.status(400).json({
            message: "Invalid food details"
        });
    }

    const exists = foods.find(f => f.id == newFood.id);

    if (exists) {
        return res.status(400).json({
            message: "Food ID already exists"
        });
    }

    foods.push(newFood);

    res.status(201).json({
        message: "Food added successfully",
        food: newFood
    });
});

// PUT update food
app.put("/foods/:id", (req, res) => {
    const food = foods.find(f => f.id == req.params.id);

    if (!food) {
        return res.status(404).json({
            message: "Food not found"
        });
    }

    const { foodName, category, price, availability } = req.body;

    if (
        !foodName ||
        !category ||
        typeof price !== "number" ||
        price <= 0 ||
        typeof availability !== "boolean"
    ) {
        return res.status(400).json({
            message: "Invalid food details"
        });
    }

    food.foodName = foodName;
    food.category = category;
    food.price = price;
    food.availability = availability;

    res.json({
        message: "Food updated successfully",
        food: food
    });
});

// DELETE food
app.delete("/foods/:id", (req, res) => {
    const index = foods.findIndex(f => f.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Food not found"
        });
    }

    const deletedFood = foods.splice(index, 1);

    res.json({
        message: "Food deleted successfully",
        food: deletedFood[0]
    });
});

// Start server
app.listen(4000, () => {
    console.log("Express Server running at http://localhost:4000");
});
