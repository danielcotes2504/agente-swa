## 6
**Vista general de la actividad de diseño (ADD):** el arquitecto **recoge** los *architectural drivers* (Design Purpose, Primary Functionality, Quality Attributes, Constraints, Architectural Concerns), **selecciona e instancia** *design concepts* (Reference Architectures, Externally Developed Components, Tactics, Patterns) para generar decisiones de diseño candidatas, y **produce** *structures*:
- **Module:** Uses, Decomposition, Layered, Class/Generalization…
- **Component-and-Connector:** Client-Server, Concurrency, Process, Shared Data…
- **Allocation:** Work Assignment, Deployment, Implementation…

## 7
Ejemplo de **diagrama de contexto del sistema** (C4, Internet Banking System): el *Personal Banking Customer* (cliente del banco) usa el *Internet Banking System* para ver saldos y hacer pagos; este obtiene información del *Mainframe Banking System* (sistema central con clientes, cuentas y transacciones) y envía correos mediante el *E-mail System* (Microsoft Exchange), que a su vez envía correos al cliente.

## 8
**Pasos de ADD 3.0.** Entradas (drivers): design purpose, primary functional requirements, quality attribute scenarios, constraints, concerns.
1. Review inputs.
2. Establish iteration goal by selecting drivers.
3. Choose one or more elements of the system to refine.
4. Choose one or more design concepts that satisfy the selected drivers.
5. Instantiate architectural elements, allocate responsibilities, and define interfaces.
6. Sketch views and record design decisions.
7. Perform analysis of current design and review iteration goal and achievement of design purpose.
Salida: (refined) software architecture design. Se itera desde el paso 2 si es necesario; el diseño resultante alimenta la siguiente ronda (o se parte de un sistema existente, brownfield).
