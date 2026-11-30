## 6
**Jerarquía estilo → patrón → patrón de diseño** (diagrama de cajas anidadas):

- **Architecture style** (Microservices)
  - **Architecture pattern** (CQRS)
    - Design pattern (Builder)
    - Design pattern (Template)
  - **Architecture pattern** (Event forward)
    - Design pattern (Factory)
    - Design pattern (Builder)

El estilo es la estructura general; dentro de él se aplican patrones de arquitectura, y dentro de estos, patrones de diseño.

## 10
Visualización de acoplamiento de una *Big Ball of Mud*: un círculo cuyo perímetro son las clases, completamente cubierto de líneas rojas (conexiones entre clases). Casi todas las clases se conectan con casi todas.

## 19
**Monolítica vs. distribuida** (dos diagramas):
- **Monolítica:** una sola caja con la *User interface* y todos los componentes dentro → una sola *Database*.
- **Distribuida:** *User interface* separada → 3 *Service* desplegados por separado → una *Database* (compartida en el dibujo).

## 22
Diagrama: *Service A* y *Service B*, cada uno con 4 componentes, se llaman por REST en ambos sentidos; las dos flechas están cortadas con una ✗ roja (la llamada falla).
