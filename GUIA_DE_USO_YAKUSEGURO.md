# YakuSeguro
## Guía de uso de la plataforma y dossier ejecutivo

> **Una regla verificable, un pago claro y un incentivo para adaptarse.**
>
> Esta guía explica la propuesta de YakuSeguro, el modelo calibrado y el uso de los controles interactivos. Los valores que ves se actualizan con los parámetros de la simulación.

---

## 1. Resumen ejecutivo: YakuSeguro en un minuto

Los pequeños productores de arroz cáscara de Piura pueden sufrir pérdidas severas por lluvias asociadas a El Niño Costero, mientras que la evaluación tradicional de daños requiere visitas de campo, tiempo y costos que pueden retrasar la ayuda. YakuSeguro propone reemplazar ese peritaje individual por una regla objetiva: medir la lluvia acumulada en la temporada mediante un índice satelital y pagar automáticamente cuando supera los niveles acordados.

La propuesta combina tres elementos:

1. **Pago paramétrico:** una medición de lluvia activa una indemnización calculable, sin esperar a que un perito inspeccione cada parcela.
2. **Lectura del riesgo climático:** la calibración actuarial incorpora tres regímenes históricos asociados al ICEN para representar las distintas frecuencias y severidades de lluvia del Pacífico.
3. **Adaptación reconocida en el precio:** las prácticas de manejo del agua elevan los umbrales de pago y reducen el riesgo esperado. El productor que adopta medidas concretas como el drenaje puede obtener una prima menor.

El prototipo convierte esta idea en una experiencia navegable: permite cotizar, probar temporadas históricas, revisar una cartera y consultar la metodología. Es una demostración de producto y viabilidad, no todavía una plataforma de contratación o liquidación real.

## 2. Ventajas competitivas y economía del negocio

### Operación sencilla y escalable

Una indemnización se determina con una fórmula repetible a partir de lluvia acumulada, umbral y cobertura. Eso reduce la dependencia de inspecciones por parcela y hace posible atender una cartera mayor con una operación digital. El escenario base de calibración usa:

| Parámetro | Base calibrada | En palabras simples |
|---|---:|---|
| Umbral de activación **K** | 140 mm | La lluvia a partir de la que empieza el pago |
| Límite **S** | 200 mm | La lluvia a partir de la que se paga el máximo |
| Suma asegurada **L** | S/ 2,000/ha | El pago máximo por hectárea |
| Costo variable | S/ 20 por póliza | Un costo operativo estimado por póliza |

El costo de S/ 20 es un supuesto del escenario, no una tarifa universal. En el dashboard puede modificarse.

### Rentabilidad indicativa

Con los supuestos de calibración —prima comercial **Π = S/ 513.28/ha**, pago esperado **E[P] = S/ 214.52/ha**, costo variable de S/ 20 y costos fijos anuales de S/ 60,000— el modelo obtiene un punto de equilibrio de **216 pólizas** y un resultado esperado anual cercano a **S/ 218,754** para **1,000 ha**.

La cuenta ilustrativa es:

`U = H × (Π − E[P] − costo variable por ha) − costos fijos`

Para comparar estas cifras con el dashboard, se asume una póliza por hectárea (1,000 pólizas de 1 ha). El punto de equilibrio depende de esos supuestos, del precio, la siniestralidad y los costos; no es una garantía de rentabilidad.

### Base científica y control del riesgo extremo

- La calibración de lluvia usa **45 temporadas completas CHIRPS** de Piura.
- El informe compara CHIRPS con **4 estaciones SENAMHI**: **45,804 pares diarios** válidos.
- La comparación es indicativa: CHIRPS representa una estimación de área y SENAMHI mediciones puntuales. El informe reporta una correlación diaria global de **r = 0.2073**, por lo que la validación no debe presentarse como una coincidencia perfecta entre satélite y estación.
- En un evento de pago máximo, 1,000 hectáreas a S/ 2,000/ha implican S/ 2 millones en indemnizaciones, aproximadamente **3.9 veces** las primas anuales del escenario base. Esta exposición hace visible la necesidad de reaseguro, reservas y diversificación; no debe ocultarse tras el promedio esperado.

### Valor ambiental: un incentivo, no una medición de impacto

Un seguro que reconoce prácticas de adaptación puede ayudar a que productores inviertan en drenaje y manejo del agua. El beneficio ambiental esperado es mayor resiliencia frente al exceso hídrico y menor vulnerabilidad de la cartera. El prototipo y el informe no miden todavía resultados ambientales en campo; el descuento modela un incentivo económico, no prueba por sí solo un impacto logrado.

## 3. Recorrido por la plataforma

La aplicación presenta cinco vistas, identificadas como **V0–V4**. Se puede entrar sin iniciar sesión. En pantallas amplias, la barra superior permite cambiar entre las vistas; en tamaños menores, abre el menú con el botón **☰**.

### V0 · Inicio — elegir el recorrido

La portada presenta la propuesta y ofrece cuatro accesos:

- **Calculadora del Agricultor (V1):** hectáreas, cobertura, prácticas y cotización.
- **Simulador de Evento (V2):** temporadas históricas, lluvia personalizada y pagos.
- **Dashboard Aseguradora (V3):** tamaño de cartera, costos, equilibrio y estrés.
- **Metodología (V4):** fórmula, fuentes, limitaciones y glosario.

Las tarjetas son rutas a las vistas, no perfiles con inicio de sesión.

### Acciones globales de la barra superior

- **Copiar enlace:** copia un enlace de la vista actual con parámetros de simulación seleccionados, como K, S, L, escenario y casillas de adaptación. No incluye todos los campos (por ejemplo, hectáreas o tamaño de cartera), así que no debe tratarse como una copia completa de todos los resultados.
- **Restablecer valores** (icono de flecha circular): vuelve a los valores iniciales de la simulación.
- **Modo Demo (15 min):** activa o desactiva el indicador de modo presentación. En el prototipo visible no hay cuenta regresiva ni un flujo de presentación distinto asociado al botón.

Los cambios de los controles actualizan las métricas y gráficos automáticamente. No hay un botón general de “calcular”.

### V1 · Calculadora del Agricultor

La pantalla tiene controles a la izquierda y resultados a la derecha.

#### 1. Ubicación y cultivo

- **Zona / Distrito Piloto:** la configuración de referencia es **Piura — Valle Medio**; también se muestran Tumbes–Zarumilla y Lambayeque–Olmos/Motupe.
- **Cultivo:** el cultivo de referencia es **Arroz cáscara**; también se muestran mango, banano orgánico y limón.
- **Hectáreas:** número de hectáreas de la póliza.

La cotización inicial corresponde al piloto de arroz cáscara en Piura — Valle Medio y a la calibración CHIRPS/SENAMHI de Piura.

#### 2. Parámetros de cobertura

- **Suma asegurada (L):** slider de S/ 500 a S/ 5,000 por ha, en pasos de S/ 100. Subir L eleva el pago máximo y, normalmente, la prima y las indemnizaciones simuladas.
- **Umbral K:** slider de **80 a 300 mm**, en pasos de 5 mm; inicia en **140 mm**. Un K mayor hace menos frecuente la activación para una misma lluvia.
- **Límite S:** slider desde **K + 10 hasta 500 mm**, en pasos de 10 mm; inicia en **200 mm**. A mayor S, el pago crece más lentamente entre K y S; al alcanzar S se paga el máximo. El contrato conserva S > K.

La suma asegurada total de la pantalla corresponde a **L × hectáreas**. Con L = S/ 2,000/ha y 1 ha, el máximo es S/ 2,000; para 3 ha, S/ 6,000.

#### 3. Prácticas de adaptación

Hay dos casillas:

- **Drenaje parcelario habilitado:** canaletas y zanjas para evacuar agua.
- **Cobertura vegetal o acolchado:** protección del suelo frente a erosión y sedimentación.

Cada práctica activa aporta **θ = 5%**. Al marcar ambas, θ llega a 10% y el motor desplaza los umbrales de cobertura: **Kₐ = (1 + θ) × K** y **Sₐ = (1 + θ) × S**. Con K/S de 140/200 mm, las dos prácticas producen Kₐ/Sₐ de **154/220 mm**. La distribución de lluvia se mantiene; el pago esperado disminuye porque se requiere más lluvia para activar o completar el pago.

#### Parámetro técnico avanzado

El desplegable **Parámetros Técnicos Avanzados** muestra el slider **Recargo de seguridad (λ)**, de 0 a 1 en pasos de 0.05. Un recargo mayor añade margen para la variabilidad de los pagos y generalmente aumenta la prima.

#### Resultados y cómo leerlos

- **Prima Comercial Anual:** precio de la cobertura para la configuración y hectáreas indicadas. La pantalla la presenta por temporada.
- **Pago Máximo:** el límite de indemnización para las hectáreas configuradas.
- **Pago Esperado:** promedio estimado de pagos por póliza en la distribución simulada; no es una promesa de pago individual.
- **Prob. Activación:** porcentaje estimado de temporadas simuladas en las que hay algún pago.
- Bajo los indicadores de **Pago Esperado** y **Prob. Activación** aparecen equivalencias en lenguaje cotidiano: promedio anual por cobertura y temporadas aproximadas por cada 50.
- **Evidencia Histórica en Piura:** cuenta en cuántas de las 45 temporadas CHIRPS se habría activado o completado el pago con los umbrales actuales, y muestra cuatro temporadas emblemáticas con su indemnización según la configuración.
- **Curva de indemnización:** eje horizontal = lluvia acumulada; eje vertical = pago. Antes de K el pago es cero; entre K y S aumenta en proporción; en S alcanza L (por hectárea y escalado por hectáreas). Las líneas verticales marcan K y S.
- **Curva con adaptación:** al activar una práctica, el gráfico muestra las curvas base y adaptada para comparar directamente el desplazamiento de K/S a Kₐ/Sₐ.
- **Con vs. Sin Adaptación:** compara K/S y primas de ambos contratos, e indica el descuento actuarial δ y el ahorro.
- **Regla clara del seguro:** calcula un punto medio entre K y S para ilustrar un pago parcial y una lluvia que alcanza S para mostrar el pago total; ambos ejemplos cambian al mover los controles o activar adaptación.
- **Resumen del Contrato Paramétrico:** resume índice, ventana diciembre–abril, K, S y modalidad de pago prevista.
- **Aviso de riesgo de base:** recuerda que el índice de una zona puede diferir de la lluvia o daño en una parcela concreta.

El resumen del contrato y el abono automático describen la propuesta; esta web no emite pólizas ni transfiere dinero.

### V2 · Simulador de Evento Climático

#### Selector de escenarios

Las pestañas seleccionan la lluvia estacional de referencia:

| Opción en pantalla | Lluvia usada | Lectura con K = 140 y S = 200 |
|---|---:|---|
| Normal | 89.47 mm | No llega a K; S/ 0 |
| Niño Débil · 2022–2023 | 205.73 mm | Supera S; pago máximo |
| Niño Fuerte · 2016–2017 | 281.44 mm | Supera S; pago máximo |
| Extraordinario · 1997–98 | 487.61 mm | Supera S; pago máximo |
| Personalizado | Slider de 0 a 900 mm, en pasos de 10 | Permite probar cualquier nivel de lluvia en la escala |

Para las tres temporadas de El Niño, la lluvia histórica supera S = 200 mm y activa el pago completo de **S/ 2,000/ha** con L = S/ 2,000/ha. A 1 ha coincide con el pago mostrado; si se cambian hectáreas, el pago total escala con ellas.

El selector refleja valores históricos incorporados. El ICEN se utiliza en la calibración por regímenes climáticos; la demo histórica no consulta un pronóstico en vivo.

La banda **Índice Oceánico ICEN y probabilidad de activación** resume la excedencia estimada de K = 140 mm en los tres regímenes: 3.15% en neutro/frío, 27.64% en cálido débil/moderado y 43.92% en cálido fuerte/extraordinario. Son probabilidades históricas estimadas, no pronósticos.

#### Reproducción, barra y gráfico

- **Reproducir Temporada:** recorre ocho puntos de una trayectoria acumulada ilustrativa entre diciembre y abril. La barra avanza respecto de K y S; el color cambia al cruzar el umbral y el límite.
- **Fecha del registro / Estado al corte:** muestran el punto seleccionado y si la acumulación todavía está bajo K, activó pago parcial o alcanzó el pago máximo.
- **Precipitación acumulada por fecha:** el gráfico de área muestra lluvia acumulada por fecha y líneas horizontales para los umbrales activos. Si hay adaptación, muestra Kₐ y Sₐ. Pase el cursor para ver fecha y milímetros.

La reproducción genera una trayectoria simplificada a partir del total de lluvia de escenario; no representa registros diarios observados.

#### Matriz y tarjetas de salida

- **Matriz de Escenarios Climáticos:** compara lluvia, pago por ha, pago total estimado para la cartera y estado (sin activación, parcial o total). El escenario seleccionado queda resaltado.
- **Desglose del pago:** la última columna explica por qué no se activa, cómo se calcula un pago parcial o cuándo corresponde la suma asegurada completa.
- **Con vs. Sin Adaptación:** compara K/S con Kₐ/Sₐ y las primas base y adaptada para la cartera configurada; también indica δ y el ahorro estimado.
- **Alerta de indemnización:** indica el pago calculado para el escenario y las hectáreas de la configuración compartida.
- **Impacto de la Cartera:** multiplica el pago del escenario por el número de pólizas configurado (por defecto, 1,000). El aviso destaca que un pago total puede requerir reaseguro.
- **Ver impacto en aseguradora (V3):** abre el dashboard financiero.

La tabla de escenarios calcula el pago conforme a K, S y L actuales; por eso los montos pueden diferir de la tabla anterior si se cambian esos parámetros.

### V3 · Dashboard de la Aseguradora

#### Indicadores de cartera

- **Primas Totales Recaudadas:** prima estimada por póliza multiplicada por el número de pólizas.
- **Siniestros Esperados:** pago promedio estimado multiplicado por el tamaño de cartera; incluye la razón de siniestros/primas (**Loss Ratio**).
- **Resultado Técnico Anual:** primas menos pagos esperados, costos fijos y costos variables. Es un resultado esperado del escenario, antes de reservas.
- **Punto de Equilibrio:** número estimado de pólizas necesario para cubrir costos fijos con la contribución unitaria vigente.

#### Controles de negocio

- **Número de pólizas vendidas:** 100–5,000, en pasos de 50. Aumentarlo amplía primas y pagos esperados de cartera.
- **Costos fijos anuales (F):** S/ 20,000–S/ 120,000, en pasos de S/ 5,000.
- **Costo variable por póliza (cᵥ):** S/ 5–S/ 50, en pasos de S/ 5.

Al moverlos, observe el resultado técnico, el punto de equilibrio y el estado frente a la meta. El punto de equilibrio aumenta si crecen los costos fijos y disminuye si mejora el margen unitario.

#### Desglose, estrés y gráficos

- **Desglose de la Prima Unitaria:** separa pago esperado, recargo de seguridad, gastos operativos y descuento por adaptación.
- **Prueba de Estrés: El Año Catastrófico:** compara primas recaudadas con el pago al 100% de la cartera y presenta el déficit estimado. Incluye una explicación de tres defensas propuestas: reaseguro stop-loss, reserva de estabilización y diversificación geográfica.
- **Distribución de pagos y riesgo:** el histograma muestra cuántas pólizas caerían en cada nivel de pago. Eje horizontal = monto de pago; eje vertical = número estimado de pólizas. Pase el cursor para consultar los valores.
- **Economía Unitaria y Punto de Equilibrio:** muestra el margen por póliza (`prima − pago esperado − costo variable`) y si el volumen actual supera el punto de equilibrio.

Los sliders de cartera afectan los totales y el punto de equilibrio, pero las métricas de riesgo proceden de una distribución simulada; no constituyen una cotización de reaseguro ni una proyección financiera auditada.

### V4 · Metodología, fórmulas y supuestos

La pantalla organiza la explicación en secciones y tarjetas:

1. **Función de pago y estructura actuarial de la prima:** explica la regla de indemnización y sus componentes.
2. **Fuentes de datos meteorológicos y satelitales:** describe CHIRPS y las cuatro estaciones SENAMHI usadas para contraste.
3. **Riesgo de base y limitaciones:** detalla falsos negativos y falsos positivos, y medidas propuestas para reducirlos.
4. **Calibración empírica real de Piura:** reúne indicadores de CHIRPS, validación SENAMHI, distribución de lluvia por regímenes ICEN y rendimiento de arroz cáscara reportado por MIDAGRI.
5. **Glosario oficial:** definiciones del proyecto en lenguaje directo.

En la sección empírica se destacan la media estacional CHIRPS (**89.47 mm**), P85/K (**137.03/140 mm**), P95/S (**200.71/200 mm**) y la comparación diaria CHIRPS–SENAMHI (**r = 0.2073**, **45,804 pares**, sesgo **0.48 mm/día**, RMSE **5.50 mm/día**). La tabla ICEN presenta tres regímenes agrupados; MIDAGRI reporta **9.07 t/ha** como rendimiento base de arroz cáscara en Piura. La pantalla es informativa, sin sliders.

## 4. Demo en vivo: cuatro temporadas de Piura

1. Abra **V2 · Simulador** desde la portada o la navegación.
2. Mantenga los parámetros de referencia **K = 140 mm**, **S = 200 mm** y **L = S/ 2,000/ha**, con las casillas de adaptación desactivadas. Si los modificó, use Restablecer valores o ajuste los controles en V1.
3. Seleccione cada pestaña y observe el estado, el pago por hectárea, el total de cartera y la curva temporal.

| Temporada de referencia | Lluvia estacional | Resultado con los parámetros base |
|---|---:|---|
| Año normal | 89.47 mm | No supera K; pago **S/ 0/ha** |
| Niño Costero 2022–23 | 205.73 mm | Supera S; pago **S/ 2,000/ha** |
| Niño Costero 2016–17 | 281.44 mm | Evento severo; pago **S/ 2,000/ha** |
| Niño extraordinario 1997–98 | 487.61 mm | Evento catastrófico; pago **S/ 2,000/ha** |

En un evento extremo, la regla paga como máximo la suma asegurada, no más. Si activa prácticas de adaptación, V2 aplica Kₐ/Sₐ y muestra la curva y el pago adaptados. La cifra de cartera depende del número de pólizas y del tamaño por póliza configurados.

## 5. Incentivo ambiental: menos riesgo, menor prima

La plataforma implementa una adaptación de **θ = 10%** al activar las dos prácticas: **Kₐ = 154 mm** y **Sₐ = 220 mm** desde la base K/S = 140/200 mm. Al requerir más lluvia para alcanzar el mismo nivel de pago, el riesgo esperado baja. En la cotización actual, la prima adaptada es **Πₐ = S/ 445.88/ha** y el descuento relativo es **δ = 13.14%** frente a la prima base.

La calibración también presenta una cartera ilustrativa con θ = 10%:

| Adopción de prácticas | Prima de cartera | Pagos esperados | Resultado anual esperado |
|---:|---:|---:|---:|
| 30% | S/ 493,145.82 | S/ 203,840.84 | S/ 209,304.98 |
| 60% | S/ 473,013.33 | S/ 193,157.29 | S/ 199,856.05 |

En la plataforma, cada casilla representa θ = 5%; al activar ambas se alcanza θ = 10% y se actualizan los umbrales, las curvas y la prima. Los porcentajes agregados de adopción del 30% y 60% son escenarios de cartera del análisis actuarial, distintos de las casillas que configuran una póliza individual.

El argumento ambiental es que un menor riesgo para el productor puede alinearse con una cartera más resiliente y con prácticas de gestión del agua. Para afirmar impactos logrados se necesitarían mediciones de adopción y resultados en campo.

## 6. Glosario rápido y preguntas frecuentes

### Glosario

- **Seguro paramétrico:** seguro que paga cuando una medición acordada —en este caso, lluvia— cruza un nivel definido; no espera una inspección individual del daño.
- **Umbral K:** la “línea de partida”. Por debajo no se activa el pago; al superarla comienza la indemnización.
- **Límite S:** el nivel de lluvia a partir del cual se alcanza el pago máximo.
- **Suma asegurada L:** el máximo que se puede recibir por hectárea cubierta.
- **Índice ICEN:** indicador usado para clasificar las condiciones cálidas o frías del Pacífico. En el proyecto ayuda a estudiar regímenes climáticos; no es un selector operativo de la web actual.
- **Riesgo de base:** diferencia entre lo que marca el índice de la zona y lo que realmente ocurrió en una parcela. Puede haber daño sin pago suficiente, o pago aunque el daño individual sea pequeño.
- **Prima:** precio que se paga por tener la cobertura durante una temporada.
- **Pago esperado:** promedio de pagos estimados en muchas temporadas simuladas; no es el pago garantizado a una persona.
- **Punto de equilibrio:** número aproximado de pólizas necesario para que los ingresos cubran los costos operativos del escenario.
- **Reaseguro:** protección financiera que una aseguradora contrata para compartir pérdidas muy grandes.
- **θ (theta):** porcentaje de adaptación aplicado a los umbrales de una póliza. En la calculadora, cada práctica activa suma 5%; ambas suman 10%. En escenarios de cartera, también se usa para describir la proporción de productores que adopta las prácticas.

### Preguntas frecuentes

**¿El seguro paga cada vez que llueve mucho en mi parcela?**  
No necesariamente. El contrato responde al índice y a la zona definidos, no a una inspección o medición individual de cada campo. Esa diferencia es el riesgo de base.

**¿El simulador usa datos meteorológicos en vivo?**  
No. Usa escenarios históricos codificados y un escenario personalizado que permite ajustar la lluvia manualmente.

**¿Puedo cambiar K y S en la página?**  
Sí. En V1, K se ajusta entre 80 y 300 mm y S entre K + 10 y 500 mm. Los valores de referencia son K = 140 mm y S = 200 mm.

**¿Cuál es la configuración de referencia?**  
Arroz cáscara en Piura — Valle Medio, con calibración de lluvia CHIRPS contrastada con estaciones SENAMHI.

**¿Cómo se aplica el incentivo de adaptación?**  
Cada casilla activa suma 5 puntos porcentuales de θ. Al marcar ambas, θ = 10%, Kₐ/Sₐ pasan a 154/220 mm y la cotización muestra la prima adaptada y el descuento δ.

**¿La web contrata el seguro o envía el pago?**  
No. Es un prototipo demostrativo que calcula y visualiza resultados; no emite pólizas ni realiza transacciones.

**¿El punto de equilibrio garantiza que el negocio será rentable?**  
No. Es una estimación dependiente de los supuestos de prima, pago esperado, volumen y costos. Eventos extremos, reservas, reaseguro, regulación y gastos reales pueden cambiar el resultado.

---

**Nota de alcance:** el pie de página identifica la calibración como empírica y preliminar, basada en 45 temporadas CHIRPS. Los indicadores describen el modelo y sus supuestos; no constituyen una oferta de seguro vigente ni asesoría financiera.
