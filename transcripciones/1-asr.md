## 32
**Árbol de utilidad (Utility Tree)** para recopilar ASR. Cada hoja tiene un par (importancia para el negocio, impacto/dificultad técnica) en H/M/L y un escenario:
- **Performance**
  - Latency (M, M): el usuario ve el historial de eventos del time server; la lista de eventos de las últimas 24 h se muestra en menos de 1 s.
  - Peak load (H, H): el sistema de gestión recolecta datos del time server en carga pico; todos los datos se recolectan en 5 min.
  - Peak load (H, H): los time servers envían traps al sistema de gestión en carga pico; el 100% de los traps se procesan y almacenan.
- **Usability**
  - Learnability (L, L): un usuario nuevo puede configurar su cuenta y operar con menos de 8 h de capacitación.
  - Feedback (H, L): los eventos críticos se reportan y son visibles al usuario en < 5 s.
- **Availability**
  - SW failure (H, H): ocurre una falla en el sistema de gestión; este reanuda la operación en menos de 30 s.
  - Network failure (sin escenario).
- **Security**
  - Authentication (H, M): la autenticación asegura que el 99,999% de los intentos de login no autorizados se detecten.
  - Audit trail (M, L): un usuario cambia la configuración del sistema; el cambio se registra el 100% de las veces.
Los ASR más críticos son los (H, H).
