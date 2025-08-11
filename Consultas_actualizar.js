//Realizar estas actualizaciones
//1. sku:M034 stock a 15
db.albums.updateMany({sku: "M034"}, {$set: {stock: 15}})

//2.sku:M018 label a Colombia
db.albums.updateMany({sku: "M018"}, {$set: {"label.country": "Colombia"}})

//3.sku:M059 tag oferta
db.albums.updateMany({sku: "M059"}, {$push: {tags: "oferta"}})

//4.sku:M012 tag nuevo y popular
db.albums.updateMany({sku: "M012"}, {$push: {tags: "nuevo"}})
db.albums.updateMany({sku: "M012"}, {$push: {tags: "popular"}})

//5.sku:M025 tag descuento y outlet
db.albums.updateMany({sku: "M025"}, {$push: {tags: "descuento"}})
db.albums.updateMany({sku: "M025"}, {$push: {tags: "outlet"}})

//6.titulo thriller cambiar price a 8000
db.albums.updateMany({title: "Thriller"}, {$set: {price: 8000}})
