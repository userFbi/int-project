const PRODUCT = require("../model/product");

exports.createProduct = async (req, res) => {
    try {

        const { productName, productPrice } = req.body;

        const product = await PRODUCT.create({
            productName,
            productPrice,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getProducts = async (req, res) => {

    try {

        let {
            page = 1,
            limit = 5,
            min = 0,
            max = 100000
        } = req.query;

        const filter = {
            productPrice: {
                $gte: Number(min),
                $lte: Number(max)
            }
        };

        // PRODUCTS
        const products = await PRODUCT.find(filter)
            .populate("createdBy", "name email role")
            .skip((page - 1) * limit)
            .limit(Number(limit));

        // TOTAL
        const total = await PRODUCT.countDocuments(filter);

        res.status(200).json({
            success: true,
            total,
            currentPage: Number(page),
            totalPages: Math.ceil(total / limit),
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};