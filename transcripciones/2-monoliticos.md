## 9
Diagrama: una sola caja (una unidad de despliegue) con 9 cajas *Module* en cuadrícula 3×3.

## 10
**Estructura monolítica vs. modular** (ejemplo *order entry*):
- **Monolítica:** un solo despliegue con los módulos Order placement, Inventory management, Order fulfillment, Payment processing, Customer notification y Shipping; cada uno es un espacio de nombres (`com.orderentry.placement`, `com.orderentry.payment`, `com.orderentry.shipping`).
- **Modular:** el mismo despliegue armado con artefactos JAR separados (`order_placement.jar`, `payment.jar`, `shipping.jar`).

## 12
Diagramas de comunicación entre módulos:
- **Peer-to-peer:** Order placement llama directamente a Inventory management y a Payment processing.
- **Mediador:** un *Mediator* recibe la petición y llama a Order placement, Payment processing e Inventory management.
- **Eventos en proceso:** `pagos —(PagoAprobado)→ notificaciones, contabilidad`.

## 13
**Topología de datos** (diagrama): a la izquierda, 9 módulos → una sola *Database*; a la derecha, 9 módulos → varias *Database* (algunos módulos con su propia BD).

## 17
**Ratings del monolito modular** (tabla de Richards & Ford): costo total $ · partición Dominio · cuantos 1 · simplicidad ★★★★★ · modularidad ★★ · mantenibilidad ★★ · testabilidad ★★ · desplegabilidad ★★ · evolutividad ★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.

## 21
Diagrama: 4 capas apiladas dentro de un despliegue: *Presentation Layer* → *Business Layer* → *Persistence Layer* → *Database Layer*.

## 22
Diagrama: una *Request* atraviesa las 4 capas en orden; todas marcadas **Closed** (la petición no puede saltarse ninguna).

## 23
**Ratings de Capas:** costo $ · partición Técnica · cuantos 1 · simplicidad ★★★★★ · modularidad ★ · mantenibilidad ★ · testabilidad ★★ · desplegabilidad ★ · evolutividad ★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.

## 25
Diagrama: un *Core System* al centro, con 6 *Plug-in Component* conectados (3 a cada lado). Los plugins no se conectan entre sí.

## 28
**Ratings de Microkernel:** costo $ · partición Dominio y técnica · cuantos 1 · simplicidad ★★★★ · modularidad ★★★ · mantenibilidad ★★★ · testabilidad ★★★ · desplegabilidad ★★★ · evolutividad ★★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.

## 30
Diagrama: Filter →(Pipe)→ Filter →(Pipe)→ Filter →(Pipe)→ Filter →(Pipe)→ Filter, cadena unidireccional.

## 31
**Ejemplo de telemetría (pipeline):**
- Kafka → **Service Info Capture** (*producer*) → **Duration Filter** (*tester*) → **Uptime Filter** (*tester*) → fin.
- Duration Filter → **Duration Calculator** (*transformer*); Uptime Filter → **Uptime Calculator** (*transformer*).
- Las dos calculadoras → **Database Output** (*consumer*) → MongoDB.

## 33
**Ratings de Tuberías y filtros:** costo $ · partición Técnica · cuantos 1 · simplicidad ★★★★ · modularidad ★★ · mantenibilidad ★★ · testabilidad ★★★ · desplegabilidad ★★ · evolutividad ★★★ · capacidad de respuesta ★★★ · escalabilidad ★ · elasticidad ★ · tolerancia a fallas ★.
