
const http = require("http");
const fs = require("fs");
const path = require("path");

// Food data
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

const server = http.createServer((req, res) => {

    // Home route
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to Online Food Ordering</h1>");
    }

    // GET foods
    else if (req.url === "/foods" && req.method === "GET") {
        const availableFoods = foods.filter(
            food => food.availability === true
        );

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(availableFoods));
    }

    // About route
    else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Our Restaurant</h1>");
    }

    // Menu route
    else if (req.url === "/menu" && req.method === "GET") {
        const filePath = path.join(__dirname, "public", "menu.html");

        fs.readFile(filePath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, {
                    "Content-Type": "text/plain"
                });
                res.end("Unable to read menu file");
            } else {
                res.writeHead(200, {
                    "Content-Type": "text/html"
                });
                res.end(data);
            }
        });
    }

    // POST add food
    else if (req.url === "/add-food" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newFood = JSON.parse(body);

                if (
                    newFood.id === undefined ||
                    !newFood.foodName ||
                    !newFood.category ||
                    typeof newFood.price !== "number" ||
                    newFood.price <= 0 ||
                    typeof newFood.availability !== "boolean"
                ) {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });
                    return res.end(JSON.stringify({
                        message: "Invalid food details"
                    }));
                }

                foods.push(newFood);

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Food added successfully",
                    food: newFood
                }));

            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({
                    message: "Invalid JSON"
                }));
            }
        });
    }

    // Invalid route
    else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });
        res.end("404 Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("HTTP Server running at http://localhost:3000");
});
