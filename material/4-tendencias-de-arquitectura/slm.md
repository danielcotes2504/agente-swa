# slm

Fuente: `resources/4-tendencias-de-arquitectura/slm.pdf` · 9 diapositivas


---

## Diapositiva 1 [VISUAL]

> Imagen: `img/slm/p-1.png`

Small Language Models
(SLMs)
De la arquitectura Transformer a la Inferencia Local
Presentado por Daniel Cotes


---

## Diapositiva 2 [VISUAL]

> Imagen: `img/slm/p-2.png`

Definición y Conceptos básicos
Modelo de lenguaje con < 10 mil millones de parámetros, optimizado
para ejecutarse eficientemente en hardware restringido o local, enfocado
en alta eficiencia, baja latencia y especialización en tareas ¹
Cuantización PostEntrenamiento (PTQ)

Curaduría de Datos
Sintéticos

Reducción de precisión de FP16 a
INT8/INT4/GGUF ¹

Enfoque "Textbooks Are All You
Need" ⁴

Reduce la huella en VRAM un 6070% ²

Datos sintéticos de alta calidad
permiten a modelos de 1B–3B
competir con modelos 10 veces más
grandes ⁴

Formatos clave: GGUF, GPTQ, AWQ
²

Destilación de
conocimiento

Adaptación de Bajo
Rango (LoRA)

Un modelo "Profesor" (LLM) entrena
a un modelo "Estudiante" (SLM)
conservando rendimiento con menor
tamaño ¹

Congela los pesos del modelo base y
entrena pequeñas matrices
adicionales ³.
Permite hacer fine-tuning en GPUs
de consumo doméstico. ³

¹ Iozzia ( 2026) , ² Sharp & Brosseau (2 024), ³ Hu et al. (2021 ), ⁴ Gunase kar et al. (202 3)


---

## Diapositiva 3

Origen y Evolución de los SLMs

Surgimiento del
Transformer

Auge de los
LLMs Masivos

2017

2020

Google introduce SelfAttention, base de la IA
generativa ⁵

GPT-3 demuestra gran
capacidad, con
cómputo masivo y
centralizado.

Especialización
Eficiente

Revolución
Open-Source

2021

2023 (Feb)

LoRA / PEFT reduce el
uso de VRAM al ajustar
modelos ³

Meta lanza LLaMA de
7B–13B ⁶

Calidad de
Datos sobre
Cantidad
2023 (Jun)

Phi-1, de 1.3B, muestra
el valor de datos
sintéticos curados ⁴

Dominio
Específico y
Despliegue
Local
2024 - 2026

consolidación de
modelos locales,
privacidad, baja
latencia y costo
mínimo. ⁷

Iozzia (202 6), ³ Hu et al. ( 2021), ⁴ Gunasekar e t al. ( 2023) , ⁵ Vaswani et al. (20 17), ⁶ Touvr on et al. (202 3), ⁷ Wang & Hu ( 2026)


---

## Diapositiva 4

Creadores y Referentes

Comunidad Open-Source

Hugging Face: Distribución global.
llama.cpp (Gerganov): Inferencia optimizada en C++ para
CPU/GPU ²
Ollama / vLLM: Despliegue local y orquestación de
contenedores ²

Investigadores de Métodos

Google: Transformer & Attention ⁵
Microsoft: Técnica LoRA ³
Avances en Cuantización Post-Entrenamiento
(GPTQ/AWQ/SmoothQuant) ¹

Industria y Creadores

Meta: LLaMA (1B, 3B, 7B–13B) ⁶
Microsoft: Serie Phi (Phi-1, Phi-3, Phi-4) ⁴
Gemma (Google), Mistral & Qwen: Modelos ultracompactos ¹.

Sectores Regulados y
Adopción

Salud y Finanzas: Privacidad y cumplimiento.
On-Premise: Ejecución local sin nube.
Baja Latencia: Respuestas inmediatas y offline.

¹ Iozzia ( 2026) , ² Sharp & Brousse au (20 24), ³ Hu e t al. (2021) , ⁴ Gunasekar et al. (2023 ), ⁵ Vaswani et al. (2 017), ⁶ Touvron et al. (202 3)


---

## Diapositiva 5 [VISUAL]

> Imagen: `img/slm/p-5.png`

Casos de Uso y Aplicabilidad
Sectores Regulados (Salud y Finanzas)

Copilotos de Código On-Premise

Dispositivos IoT y Edge Computing

Agentes y Microservicios Especializados


---

## Diapositiva 6

Análisis de Atributos de Calidad y Trade-offs

Atributo de
Calidad

Ganancia en SLM Local

Trade-off

Performance

Elimina latencia de red (RTT ≈ 0) ¹

Menor throughput; limitado por
ancho de banda de VRAM ⁷

Privacy &
Security

Control absoluto de datos (GDPR
/ HIPAA) ¹.

Responsabilidad total de la
seguridad física/lógica del nodo

Availability

Funciona 100% offline sin
depender de APIs externas

Sin SLA externo; riesgo de Out of
Memory local ²

Scalability &
Elasticity

Costos fijos e infraestructura
predecible sin costo por token²

Imposibilidad de escalar
elásticamente ante picos de
demanda (Hardware Cap)

Accuracy

Respuestas rápidas para tareas
específicas ¹

Memoria paramétrica limitada;
requiere integración con RAG ⁸

Maintainability

Autonomía total del pipeline de
inferencia.

Alta carga operativa para actualizar
modelos, drivers y cuantizaciones.


---

## Diapositiva 7

Implementaciones reales
SoftBank

Bayer

SLM local en iPhones de empleados
para consultar manuales e
información interna sin internet,
resolviendo el 97% de consultas con
privacidad total ¹, ⁷

Modelo E.L.Y. Crop Protection
(M icrosoft Phi) para diagnóstico y
tratamiento de cultivos en campo sin
conectividad ¹, ⁸

Apple

Infosys / Sarvam AI

Apple Intelligence on-device (3B de
parámetros) para automatizar
correos y tareas del sistema de forma
100% local ¹, ⁷

Modelos Topaz BankingSLM y
ITOpsSLM procesados on-premise
para extraer datos de más de 2M de
páginas financieras confidenciales ¹,
².

¹ Iozzia ( 2026) , ² Sharp & Brousse au (20 24), ⁷ Wang & Hu ( 2026) , ⁸ Pai (20 24)


---

## Diapositiva 8

Bibliografía
1. Iozzia, G. (2026). Domain-Specific Small Language Models: Efficient AI for Local Deployment.
O'Reilly Media / Manning Publications.
2. Sharp, M., & Brousseau, C. (2024). LLMs in Production. Manning Publications.
3. Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., & Chen, W. (2021).
LoRA: Low-Rank Adaptation of Large Language M odels. arXiv preprint arXiv:2106.09685.
4. Gunasekar, S., Zhang, Y., Aneja, J., Mendes, C. C. T., Del Giorno, A., Sivakanthan, S., ... & Li, Y. (2023).
Textbooks Are All You Need. arXiv preprint arXiv:2306.11644.
5. Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017).
Attention Is All You Need. Advances in Neural Information Processing Systems (NeurIPS 2017).
6. Touvron, H., Lavril, T., Izacard, G., Martinet, X., Lachaux, M. A., Lacroix, T., ... & Lample, G. (2023).
LLaMA: Open and Efficient Foundation Language Models. arXiv preprint arXiv:2302.13971.
7. Wang, C., & Hu, P. (2026). Hands-On LLM Serving and Optimization: Hosting LLMs at Scale. O'Reilly Media.
8. Pai, S. (2024). Designing Large Language Model Applications. O'Reilly Media.


---

## Diapositiva 9 [VISUAL]

> Imagen: `img/slm/p-9.png`

Gracias
CREDITS: This presentation template was created by Slidesgo
Slidesgo,
and includes icons, infographics & images by Freepik
Freepik
