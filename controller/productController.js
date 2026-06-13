const { getProducts } =  require("../services/pro-service");

const getProductsController = async (req, res) => {
    try{
        const products = await getProducts();
        res.json({
            success: true,
            products: products.data.products.nodes
        });
    }
    catch(error){
        res.status(400).json({ 
            success: false,
            message: "Failed to load products"
        });
    }
}

module.exports = { getProductsController }