## 11
**Matriz de riesgos** (eje vertical: *Overall impact of risk*; eje horizontal: *Likelihood of risk occurring*; cada uno Low (1), Medium (2), High (3)). Valor de la celda = impacto × probabilidad:

| Impacto \ Probabilidad | Low (1) | Medium (2) | High (3) |
|---|---|---|---|
| **Low (1)** | 1 🟩 | 2 🟩 | 3 🟨 |
| **Medium (2)** | 2 🟩 | 4 🟨 | 6 🟥 |
| **High (3)** | 3 🟨 | 6 🟥 | 9 🟥 |

1–2 = bajo (verde) · 3–4 = medio (amarillo) · 6–9 = alto (rojo).

## 14
**Evaluación de riesgos completa** (criterios de riesgo × áreas de dominio):

| Risk criteria | Customer registration | Catalog checkout | Order fulfillment | Order shipment | Total risk |
|---|---|---|---|---|---|
| Scalability | 2 | 6 | 1 | 2 | 11 |
| Availability | 3 | 4 | 2 | 1 | 10 |
| Performance | 4 | 2 | 3 | 6 | 15 |
| Security | 6 | 3 | 1 | 1 | 11 |
| Data integrity | 9 | 6 | 1 | 1 | 17 |
| **Total risk** | **24** | **21** | **8** | **11** | |

## 17
**Evaluación de riesgos filtrada** (solo riesgos altos, 6–9):

| Risk criteria | Customer registration | Catalog checkout | Order fulfillment | Order shipment | Total risk |
|---|---|---|---|---|---|
| Scalability | | 6 | | | 6 |
| Availability | | | | | 0 |
| Performance | | | | 6 | 6 |
| Security | 6 | | | | 6 |
| Data integrity | 9 | 6 | | | 15 |
| **Total risk** | **15** | **12** | **0** | **6** | |

## 22
Diagrama de arquitectura para la lluvia de riesgos: **Elastic Load Balancer** → instancias **EC2** con **Web Servers (Nginx)** → tres **Application Services**. Los Application Services llaman a **MySQL Database**, **Redis Cache** y **MongoDB Logging**, y a los **Push Expansion Servers**. Junto a estos están los **iOS Push Servers** y **Android Push Servers**; los servidores de expansión también escriben en MySQL, Redis y MongoDB.

## 26
El mismo diagrama con los Post-it de la fase de identificación: Elastic Load Balancer con 3, 3 y 6; Push Expansion Servers con 9; Redis Cache con 9; MongoDB Logging con 2, 2 y 2; MySQL Database con 3, 3 y 3. Los participantes no coinciden en el ELB (3 vs. 6).

## 27
Resultado tras el **consenso**: una sola calificación por área. Elastic Load Balancer = 3 (medio), MySQL Database = 3 (medio), Redis Cache = 9 (alto), Push Expansion Servers = 9 (alto), MongoDB Logging = 2 (bajo).
