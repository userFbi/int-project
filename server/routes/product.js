const express = require("express");

const router = express.Router();

const PC = require("../controller/product");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.post(
    "/createProduct",
    auth,
    role("admin", "subadmin"),
    PC.createProduct
);

router.get(
    "/viewProduct",
    auth,
    PC.getProducts
);


module.exports = router;