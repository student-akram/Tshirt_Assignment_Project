require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB =
require("./config/database");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/products",
    require("./routes/productRoutes")
);
app.use(
    "/ai",
    require("./routes/aiRoutes")
);

app.get("/", (req, res) => {

    res.send("Backend Running");
});

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});