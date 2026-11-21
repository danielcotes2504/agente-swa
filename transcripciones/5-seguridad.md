## 6
**Conceptos fundamentales de seguridad** (tabla):
- **Definición tradicional (CIA):** Confidentiality, Integrity, Availability.
- **DevSecOps:** responsabilidad compartida, pruebas de seguridad, monitoreo continuo de seguridad.
- **Conceptos relacionados:** Reliability, Robustness, Resilience.
- **Seguridad en IA:** consideraciones adicionales por una superficie de ataque más amplia.

## 16
**Escenario concreto de seguridad:** Source = un empleado descontento en una ubicación remota; Stimulus = intenta modificar indebidamente la tabla de tasas de pago; Artifact = base de datos; Environment = operación normal; Response = se detecta el acceso no autorizado y el sistema mantiene un registro de auditoría; Response Measure = los datos correctos se restauran en un día.

## 19
**Árbol de tácticas de seguridad** (Bass et al.):
- **Detect Attacks:** Detect Intrusion, Detect Service Denial, Verify Message Integrity, Detect Message Delivery Anomalies.
- **Resist Attacks:** Identify Actors, Authenticate Actors, Authorize Actors, Limit Access, Limit Exposure, Encrypt Data, Separate Entities, Validate Input, Change Credential Settings.
- **React to Attacks:** Revoke Access, Restrict Login, Inform Actors.
- **Recover from Attacks:** Audit, Nonrepudiation.

## 43
**IDS vs IPS:**
- **IDS (Intrusion Detection System):** Internet → Firewall → Switch → red corporativa (web server, e-mail server). El IDS está **conectado al lado** del switch (fuera de la línea de tráfico, recibe una copia), junto con el management system: **detecta y alerta**, no bloquea.
- **IPS (Intrusion Prevention System):** Internet → Firewall → **IPS en línea** → Switch → red corporativa. Al estar en el camino del tráfico, puede **bloquear** activamente.

## 52
**WAF:** varias fuentes de tráfico HTTP pasan por el Web Application Firewall antes de llegar al servidor destino; el tráfico malicioso (atacante) es bloqueado y el legítimo pasa.

## 53
**Encripción simétrica vs asimétrica** (ByteByteGo):
- **Simétrica:** la **misma llave** cifra y descifra. Caso de uso: cifrado/tokenización de datos personales (PII), p. ej. reemplazar número PAN y email por tokens. Pros: más rápida y eficiente, cifrado masivo. Contras: gestión de llaves, agotamiento de llaves.
- **Asimétrica:** se cifra con la **llave pública** y se descifra con la **llave privada**. Caso de uso: **TLS handshake** (TCP handshake → el servidor envía el certificado → intercambio de la llave de sesión). Pros: mayor seguridad, transparencia. Contras: procesamiento lento, riesgo si se pierde la llave privada.
_Nota (no está en la diapositiva):_ en la práctica se combinan: la asimétrica sirve para intercambiar una llave de sesión simétrica.

## 56
**Zero Trust Architecture (Gartner):** usuarios (user identity) y dispositivos (no gestionados, gestionados, IoT → identity, con revisión de higiene del dispositivo) pasan por un punto de **Decision** que consulta al Identity Provider, Behavior Analytics, Threat Intelligence, Access Policy y Network Analytics; luego un punto de **Enforcement** permite o niega el acceso a cada servidor de aplicación. Nada se confía por defecto: cada acceso se evalúa.

## 57
**Modelo de responsabilidad compartida (AWS):**
- **Cliente — seguridad "EN" la nube:** datos del cliente; plataforma, aplicaciones, gestión de identidad y accesos (IAM); configuración del sistema operativo, red y firewall; cifrado del lado cliente e integridad de datos/autenticación; cifrado del lado servidor (file system y/o datos); protección del tráfico de red (cifrado, integridad, identidad).
- **AWS — seguridad "DE" la nube:** software (compute, storage, database, networking); hardware/infraestructura global (regiones, zonas de disponibilidad, edge locations).

## 59
**OWASP Top 10: cambios de 2021 a 2025:**

| 2025 | Viene de (2021) |
|---|---|
| A01 Broken Access Control | A01 (igual) |
| A02 Security Misconfiguration | A05 (sube) |
| A03 Software Supply Chain Failures | **Nuevo** (amplía A06 Vulnerable and Outdated Components) |
| A04 Cryptographic Failures | A02 (baja) |
| A05 Injection | A03 (baja) |
| A06 Insecure Design | A04 (baja) |
| A07 Authentication Failures | A07 Identification and Authentication Failures |
| A08 Software or Data Integrity Failures | A08 |
| A09 Security Logging & Alerting Failures | A09 Security Logging and Monitoring Failures |
| A10 Mishandling of Exceptional Conditions | **Nuevo** |

SSRF (A10:2021) se integra en Broken Access Control (A01:2025).

## 60
**OWASP Top 10 para LLMs y apps de IA generativa (2025):** LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure; LLM03 Supply Chain; LLM04 Data and Model Poisoning; LLM05 Improper Output Handling; LLM06 Excessive Agency; LLM07 System Prompt Leakage; LLM08 Vector and Embedding Weaknesses; LLM09 Misinformation; LLM10 Unbounded Consumption.

## 61
SAST (Static Application Security Testing) y DAST (Dynamic Application Security Testing) son ambos métodos de prueba de vulnerabilidades, pero se usan de forma muy distinta.

## 62
**SAST vs DAST (1):**
- SAST = **caja blanca**: el tester tiene acceso al framework, diseño e implementación; prueba de adentro hacia afuera; enfoque del desarrollador. **Requiere código fuente**, no requiere aplicación desplegada; analiza código o binario sin ejecutarlo.
- DAST = **caja negra**: el tester no conoce las tecnologías; prueba de afuera hacia adentro; enfoque del hacker. **Requiere la aplicación corriendo**, no requiere código; analiza ejecutando la aplicación.

## 63
**SAST vs DAST (2):**
- SAST encuentra vulnerabilidades **temprano** en el SDLC (en cuanto el código está completo) → **más barato** de corregir (antes de QA).
- DAST las encuentra **hacia el final** del SDLC → **más caro** de corregir (se empujan al siguiente ciclo o requieren release de emergencia).

## 64
**SAST vs DAST (3):**
- SAST **no puede** descubrir problemas de tiempo de ejecución ni del entorno (solo analiza código estático); soporta todo tipo de software (web, servicios, clientes pesados).
- DAST **sí** descubre problemas de runtime y del entorno; típicamente solo escanea aplicaciones web y servicios web.

## 65
SAST y DAST se complementan: ambos son necesarios para pruebas completas.

## 66
**10 tipos de pruebas de seguridad:** 1. Vulnerability Scanning, 2. Security Scanning, 3. Penetration Testing, 4. Risk Assessment, 5. Security Auditing, 6. Ethical Hacking, 7. Posture Assessment, 8. Application Security Testing, 9. Network Security Testing, 10. Social Engineering Testing.
