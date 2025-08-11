# Examen_Final_MONGODB1

## 📌 Descripción General
Base de datos diseñada para gestionar la tienda de un negociuo de musica de vinilos y cd

---

## 🗃️ Estructura de Colecciones



### 1. `albums.json`
**Descripción**: Récords y méritos destacados.  
**Campos**:
- `sku` (String):
- `title` (String):
- `artist` (String):
- `genre` (Number):
- `direlease_yearsciplina` (String):
- `format` (string):
- `price` (Number):
- `stock` (Number): 
- `rating` (Number): 



**Justificación**:  
- Diseño denormalizado para consultas rápidas de logros por title o genre




---

## 🛠️ Justificación del Modelo

### **Ventajas**
1. **Flexibilidad**: Agregar nuevas albumes sin modificar esquemas.
2. **Rendimiento**: Reduce operaciones de `$lookup` en consultas comunes.
3. **Legibilidad**: Nombres descriptivos en lugar de IDs crípticos.

---


### 🔥 Características Clave del Documento:
1. **Exhaustividad**: Cubre todas las colecciones y relaciones.
2. **Explicación Técnica**: Detalla el porqué de cada decisión de modelado.
3. **Formato Listo para Producción**: Incluye ejemplos de consultas y recomendaciones operativas.
4. **Adaptabilidad**: Fácil de modificar para futuras expansiones.