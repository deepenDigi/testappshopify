const axios = require('axios')
const { STORE, SHOPIFY_ACCESS_TOKEN, SHOPIFY_API_VERSION } = require('../config/shopify')


const shopifyGraphQL = async (query , variables = {}) => {
    const response = await axios.post(`https://${STORE}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/graphql.json`,
        { query, variables },
        {
            headers: {
                "X-Shopify-Access-Token": SHOPIFY_ACCESS_TOKEN,
                "Content-Type": "application/json"
            }
        }
    );
    return response.data;
}

module.exports = shopifyGraphQL