// Crear base de datos
create.database("music_store")

//agregar las siguientes propiedades
// -available: true
db.albums.updateMany({}, {$set: {available: "True"}})

// -origin: importado
db.albums.updateMany({}, {$set: {origin: "Importado"}})


