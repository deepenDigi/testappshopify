
const shopifyGraphQL = require('../utils/shopifygraphQL')

const getProducts = async () => {
    const query = `
        query {
            products(first: 100) {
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

const getSingleProduct = async (handle) => {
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

                varients(first: 20) {
                    nodes {
                        id
                    }
                }   
            }
        }
    `;

    return await shopifyGraphQL(query)
}


module.exports = {
    getProducts
}
