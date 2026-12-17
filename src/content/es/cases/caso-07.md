---
slug: caso-07-design-system
type: product
status: published
order: 1
featured: true
title: "Un design system instalable para dos líneas de producto"
seo:
  title: "Design system B2B y B2C | Caso de estudio"
  description: "Librería con tokens, specs y Storybook para pantallas B2B y B2C, desde una sola fuente de control, nombre y teclado."
summary:
  product: "Una librería instalable con tokens, specs y Storybook, para armar pantallas en B2B y B2C desde una sola fuente: qué control usar, cómo nombrarlo y qué teclado cumple."
  role: "Product Designer"
  team: "Diseño de producto"
  duration: "Hasta la versión 0.9.4"
  keyResult: "13 de 60 componentes previstos ya están en la versión 0.9.4, con Storybook publicado y cuatro guías."
  indexLine: "13 de 60 componentes, con Storybook y cuatro guías."
  cardTitle: "Design system B2B y B2C"
  cardLine: "Spec Kit, tokens en tres capas y 13 componentes en Storybook público."
  cardTags:
    - Design system
    - Storybook
    - Accesibilidad
  productType: "Design system"
  sector: "Design system"
  tags:
    - Spec-Driven Development
  kind: "Spec, componentes y documentación viva"
  screenUrl: "https://ximenaflorez.github.io/DesignSystem/"
  screenLabel: "Ver Storybook"
  specUrl: "https://github.com/Ximenaflorez/DesignSystem"
---

## 1. Problema inicial

_Tensión: ¿por qué importaba?_

Esto no es una app. Es la fuente de una librería. La plantilla con la que arrancó el proyecto no es la marca: la marca es Ximena Alvarez.

Primero van las cuatro guías, la base rectora: marca, voz, accesibilidad y patrones. Después vienen las foundations, la base de color, tipo y forma. El componente va al final y no inventa un color que esa base no tenga.

Hay dos productos y no se mezclan en la misma pantalla. B2B es el de siempre y usa verde azulado. B2C usa violeta. Cada uno tiene su versión clara y su versión oscura. El gris, el error y el éxito son los mismos en los dos. Cambian el color de la acción y el del foco.

El problema era armar eso desde cero. No había un producto al que le faltara un sistema: el experimento es el repositorio. Storybook es donde se ve. La spec es lo que se aprueba antes de construir cada pieza. Sin ese orden, el primer componente se habría escrito directo en código, sin guía, sin la base de color y sin una forma de decir si ya estaba listo.

## 2. Investigación y datos

_Lo que Storybook muestra al abrirse_

- **13** componentes construidos
- **47** siguen en el inventario
- **4** guías que toda spec declara

El orden al abrir Storybook es el mismo del sistema.

- **Guías.** Docs publica cuatro páginas con el mismo texto de la guía: marca, voz, accesibilidad y patrones.
- **Foundations.** Después van color, tipo y forma, leídos en vivo. El componente no inventa un color que esa base no tenga. La escala es una de esas páginas: el valor crudo y el rol que lo usa.
- **Componentes por uso.** El menú no los ordena por tamaño. Los agrupa por la tarea: Layout, Acciones, Formularios, Feedback, Navegación, Superposiciones y Contenido.

![Tabla de Storybook con la escala: el primitivo, el rol semántico, el valor en rem y px, y una muestra.](/casos/caso-07-escala.png "Escala en Foundations. Storybook la lee en vivo, no la copia.")

## 3. Arquitectura de la solución

_Decisión: ¿qué elegiste y qué descartaste?_

### Cómo opera la spec

Opera a través de la spec. La constitución ya puso las reglas, y las cuatro guías son rectoras para esa spec. El camino de cada pieza es otro: primero se ve, después la spec queda aprobada, y solo entonces vienen el plan, las tareas y la construcción. Sin Aprobada no se implementa: no entra al paquete, no tiene historia y no aparece en el registro de cambios.

1. **Previa.** Se ve el componente fuera de Storybook y se ajusta ahí. La spec no se aprueba sin esa vista.
2. **Spec aprobada.** El contrato declara marca, voz, accesibilidad y patrones. Si una guía tiene una decisión abierta, se corrige la guía.
3. **Plan y tareas.** Van después de aprobar. El plan dice cómo se construye. Las tareas lo parten. Implementar antes de la spec aprobada no está permitido.
4. **El sistema arma.** Queda en su carpeta, con historias, sale en el paquete instalable y se anota en el changelog.
5. **Pruebas.** Teclado, contraste, tipos y build. La revisión de accesibilidad sigue pendiente hasta una corrida real.

### La spec no arranca si las cuatro guías no caben

- **Marca.** Qué se reconoce como de este sistema. El color vive en un solo lugar. La spec no inventa logo ni un color nuevo.
- **Voz.** La etiqueta, el nombre accesible y el error se escriben en la spec. Un error dice qué pasó y qué puede hacer la persona.
- **Accesibilidad.** Primero el control que ya trae el navegador. Un rol extra solo cuando ese control no existe. Decir «cero errores» no basta si nadie corrió la revisión.
- **Patrones.** Las variantes y los tamaños son una lista cerrada. El espacio se nombra: columna, fila o grupo. Una medida suelta no es un patrón.

### Se construye por piezas y Storybook lo muestra por función

El sistema se construye de forma atómica: cada control es una pieza y las piezas se componen. Storybook no las enseña como átomo, molécula u organismo. Para encontrarla, el menú la expone por la función que cumple.

::par

Esas son las funciones del menú. Cada una es un grupo de Storybook, no una capa del código.

- **Layout.** Colocar las piezas: columna, fila, grupo.
- **Acciones.** Hacer algo en la pantalla: guardar, enviar, abrir.
- **Formularios.** Escribir o elegir un dato: campo, casilla, Select.
- **Feedback.** Informar qué pasó: aviso, etiqueta, carga.
- **Navegación.** Moverse entre vistas o secciones.
- **Superposiciones.** Algo que aparece encima de la pantalla: diálogo, menú.
- **Contenido.** Mostrar información: icono, título, texto.

### El inventario es el backlog

Storybook no tiene una lista escrita a mano. Cada vez que se abre, lee el repositorio y marca qué está construido. Para agregar o mover un componente se edita esa tabla, no la página.

De 60 previstos hay 13 construidos. El inventario los ordena en cuatro fases para construir primero lo que el resto va a usar.

::fases

### El botón, como quedó en la spec

::boton

### El switch, como quedó en la spec

::interruptor

**Decisiones clave:** La spec se aprueba antes de construir: primero se ve, después se declara Aprobada con las cuatro guías, y solo entonces vienen el plan, las tareas y el paquete. Storybook agrupa por la tarea, no por átomo ni molécula. El inventario construye primero la base, porque el resto de las piezas se apoya en ella.

## 4. Resultados y aprendizajes

_Impacto y reflexión_

Hacían falta las cuatro guías rectoras: marca, voz, accesibilidad y patrones. Sin ellas, cada spec podía cerrar una decisión que la guía todavía tenía abierta, o inventar una regla que la guía no tenía. Por eso una spec no se aprueba si no declara las cuatro, y Storybook tiene que mostrar el mismo texto.

También hizo falta parar y mirar tres cosas. La primera, si quien no usa el ratón puede usar el control. La segunda, la revisión de accesibilidad: estaba escrita como hecha, pero no se había corrido. La tercera, los nombres extra que solo se agregan cuando el navegador no trae ese control, como el switch. El checkbox no los necesita, porque el navegador ya sabe qué es.
