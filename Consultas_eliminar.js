//available de todos los documentos
db.albums.updateMany({}, {$unset: {available: ""}})

//tag descuento de sku:M025
db.albums.updateMany({sku: "M025"}, {$pull: {tags: "descuento"}})

//tag nuevo y popular de sku:M012
db.albums.updateMany({sku: "M012"}, {$push: {tags: "nuevo"}})
db.albums.updateMany({sku: "M012"}, {$push: {tags: "popular"}})

//album sku:M043
db.albums.remove({sku: "M012"})

//albumes con stock igual a 0
db.albums.remove({stock:{$eq:0}})



