use ('ecommerce');


//db.products.getIndexes() // List all indexes on 'products' collection
db.sales.createIndex({ name: 1 }) // Ascending index on 'name' field
db.sales.getIndexes() // Verify the new index