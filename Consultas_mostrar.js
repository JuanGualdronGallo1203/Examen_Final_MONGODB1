//mostrar los albunes de genero jazz
db.albums.find({genre:"Jazz"})

//precio mayor a 50000
db.albums.find({price: {$gt:50000}})

//que no sean de rock
db.albums.find({genre: {$eq: "Rock"}})

//mostar sku, title y tags calificacion mayor 4.5
db.albums.find({}, {sku:1, title:1, tags:1},{rating: {$gt: 4.5}})

//mostar sku, title y tags stock menor 5
db.albums.find({}, {sku:1, title:1, tags:1},{stock: {$li: 5}})

