require('dotenv').config() 

module.exports = {
    PORT : process.env.PORT || 3000,
    STORE : process.env.SHOPIFY_STORE,
    SHOPIFY_ACCESS_TOKEN : process.env.SHOPIFY_ACCESS_TOKEN,
    SHOPIFY_API_VERSION : process.env.SHOPIFY_API_VERSION
};



