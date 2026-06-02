const Product = require("../models/Product");

exports.addProduct = async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

exports.getProducts = async (req, res) => {

    try {

        const products = await Product.find()
            .sort({ createdAt: -1 });

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

exports.buyLarge = async (req, res) => {

    const product =
        await Product.findById(req.params.id);

    if (product.largeQty > 0) {

        product.largeQty--;

        await product.save();
    }

    res.json(product);
};

exports.buyMedium = async (req, res) => {

    const product =
        await Product.findById(req.params.id);

    if (product.mediumQty > 0) {

        product.mediumQty--;

        await product.save();
    }

    res.json(product);
};

exports.buySmall = async (req, res) => {

    const product =
        await Product.findById(req.params.id);

    if (product.smallQty > 0) {

        product.smallQty--;

        await product.save();
    }

    res.json(product);
};