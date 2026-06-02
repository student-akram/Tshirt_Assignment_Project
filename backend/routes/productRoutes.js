const express = require("express");

const router = express.Router();

const productController =
require("../controllers/productController");

router.post(
    "/",
    productController.addProduct
);

router.get(
    "/",
    productController.getProducts
);

router.put(
    "/:id/buy-large",
    productController.buyLarge
);

router.put(
    "/:id/buy-medium",
    productController.buyMedium
);

router.put(
    "/:id/buy-small",
    productController.buySmall
);

module.exports = router;