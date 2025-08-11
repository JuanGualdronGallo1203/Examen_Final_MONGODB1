//renombrar propiedad origin a import_type
db.albums.updateMany({}, {$rename: {origin: "import_type"}})

//renombrar propiedad  import_type a nacional
db.albums.updateMany({"label.country": "Colombia"}, {$rename: {import_type: "Nacional"}})


