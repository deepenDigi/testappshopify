
const shopifyGraphQL = require('../utils/shopifygraphQL')

const getProducts = async () => {
    const query = `
        query {
            products(first: 50) {
                nodes {
                    id
                    title
                    handle
                    status
                    tags
                    collections(first: 10) {
                        nodes {
                            id
                            title
                        }
                    }
                    featuredImage {
                        id
                        url
                        altText
                        width
                        height
                    }
                    media(first: 10){
                        nodes {
                            mediaContentType
                            alt
                            ... on MediaImage {
                                image {
                                    src
                                    altText
                                    id
                                }
                            }
                            ... on Video {
                                sources {
                                    mimeType
                                    url
                                }
                                id
                            }
                            ... on Model3d {
                                sources {
                                    mimeType
                                    url
                                }
                                id
                            }
                            ... on ExternalVideo {
                                embedUrl
                                host
                                id
                            }
                        }
                    }
                }
            }
        }
    `;

    return await shopifyGraphQL(query)
}

const getSingleProduct = async (id) => {
    const query = `
        query getProduct($id: ID!){
            product(id: $id){
                id 
                title
                handle
                tags
                productType
                status
                descriptionHtml

                options {
                    id
                    name
                    values
                }

                variants(first: 20) {
                    nodes {
                        id
                        title
                        sku
                        price
                        compareAtPrice
                        inventoryQuantity                        
                    }
                }   

                images(first: 10) {
                    edges {
                        node{
                            id
                            altText
                            url
                            width
                            height
                        }
                    }
                }

                featuredImage {
                    id
                    url
                    altText
                    width
                    height

                }
            }
        }
    `;

    return await shopifyGraphQL(query, { id: id })
}


module.exports = {
    getProducts,
    getSingleProduct
}
