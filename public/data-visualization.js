// Banco de preguntas de Data Visualization.
// Fuentes y adaptaciones: README.md. `answer` es el índice de la opción correcta dentro de `options`.

const DV_TOPICS = [
  { id: 1, name: 'Tema 1 · Fundamentos de la visualización y semiótica' },
  { id: 2, name: 'Tema 2 · Percepción visual, color y principios Gestalt' },
  { id: 3, name: 'Tema 3 · Mapas y proyecciones' },

];

const DV_QUESTIONS = [
  // ---------- Tema 1 ----------
  { id: 'dv1-01', topic: 1, q: 'What is semiotics?',
    options: ['Study of symbols and how they convey meaning.', 'Study of human perception.', 'Study of structure and meaning of language.', 'None of the above.'], answer: 0,
    explain: 'La semiótica estudia los símbolos (signos) y cómo transmiten significado.' },
  { id: 'dv1-02', topic: 1, q: 'Sensory representations tend to be stable across individuals, cultures, and time.',
    options: TF, answer: 0,
    explain: 'Las representaciones sensoriales se apoyan en el procesamiento perceptivo innato del cerebro, así que funcionan igual entre individuos, culturas y épocas.' },
  { id: 'dv1-03', topic: 1, q: 'Words are considered arbitrary representations.',
    options: TF, answer: 0,
    explain: 'Las palabras son el ejemplo clásico de representación arbitraria (convencional): nada en la palabra «dog» se parece a un perro.' },
  { id: 'dv1-04', topic: 1, q: 'Which of the following is an advantage of data visualization?',
    options: ['Ability to comprehend huge amounts of data.', 'Allows the perception of emergent properties that were not anticipated.', 'Enables problems with the data itself to become immediately apparent.', 'All of the above'], answer: 3,
    explain: 'Las tres son ventajas que enumera Ware, junto con facilitar la comprensión a varias escalas y ayudar a formular hipótesis.' },
  { id: 'dv1-05', topic: 1, q: 'Which of the following is a characteristic of arbitrary representation?',
    options: ['Its interpretation depends on culture identified with the reader.', 'It is hard to forget.', 'It has high sensory immediacy.', 'Can be understood without training.'], answer: 0,
    explain: 'Su interpretación depende de la cultura del lector. Las otras tres describen representaciones sensoriales: las arbitrarias se olvidan fácilmente, tienen poca inmediatez sensorial y requieren aprendizaje.' },
  { id: 'dv2-01', topic: 2, q: 'Which color is associated with the least numerous type of cone in the human retina?',
    options: ['Blue.', 'Green.', 'Red.'], answer: 0,
    explain: 'Los conos S, sensibles a las longitudes de onda cortas asociadas al azul, son menos numerosos que los conos M y L. Su menor número no implica que toda percepción del azul sea menos sensible en cualquier condición.' },
  { id: 'dv2-02', topic: 2, q: 'Which of the following was introduced later as a Gestalt grouping principle?',
    options: ['Connectedness.', 'Proximity.', 'Figure-ground.', 'Closure.'], answer: 0,
    explain: 'La conectividad se incorporó después de los principios clásicos de la Gestalt. También es un principio de agrupación visual: los elementos conectados se perciben como una unidad.' },
  { id: 'dv2-03', topic: 2, q: 'Which Gestalt principle helps enclosed shapes in Euler diagrams to be perceived as sets?',
    options: ['Closure.', 'Proximity.', 'Similarity.', 'Continuity.'], answer: 0,
    explain: 'El cierre permite percibir una figura delimitada como una unidad. En los diagramas de Euler, las regiones cerradas representan conjuntos y delimitan sus elementos.' },
  { id: 'dv2-04', topic: 2, q: 'In a bubble plot, which aspect of each bubble should be proportional to the quantity represented?',
    options: ['Area.', 'Radius.', 'Diameter.', 'Circumference.'], answer: 0,
    explain: 'El área de cada burbuja debe ser proporcional al valor representado. Como el área es πr², el radio debe variar con la raíz cuadrada del valor; escalar el radio directamente exageraría las diferencias.' },
  { id: 'dv2-05', topic: 2, q: 'A CIE chromaticity diagram represents hue, saturation, and luminance.',
    options: TF, answer: 1,
    explain: 'Un diagrama de cromaticidad CIE representa la cromaticidad (relacionada con el tono y la saturación), pero no la luminancia. En el espacio CIE xyY, la luminancia se conserva por separado en Y.' },
  // ---------- Tema 3: preguntas adaptadas de las respuestas de la conversación ----------
  { id: 'dv3-01', topic: 3, q: 'Which map uses symbols of different sizes to represent quantitative values at individual locations?',
    options: ['Proportional symbol map.', 'Choropleth map.', 'Point distribution map.', 'Heatmap.'], answer: 0,
    explain: 'Un mapa de símbolos proporcionales representa valores cuantitativos mediante símbolos cuyo tamaño varía con el valor.' },
  { id: 'dv3-02', topic: 3, q: 'Which map type can show the geographic locations of individual hospitals across Illinois?',
    options: ['Point distribution map.', 'Choropleth map.', 'Cartogram.', 'Flow map.'], answer: 0,
    explain: 'Un mapa de distribución de puntos puede mostrar la ubicación de cada hospital mediante un punto.' },
  { id: 'dv3-03', topic: 3, q: 'The Mercator projection preserves local angles.',
    options: TF, answer: 0,
    explain: 'La proyección de Mercator es conforme: conserva los ángulos localmente, aunque distorsiona las áreas.' },
  { id: 'dv3-04', topic: 3, q: 'Choropleth maps are generally best suited to displaying raw counts rather than normalized values.',
    options: TF, answer: 1,
    explain: 'Los mapas coropléticos suelen ser más adecuados para valores normalizados, como tasas, porcentajes o densidades, que para recuentos absolutos.' },
  { id: 'dv3-05', topic: 3, q: 'A heatmap and a choropleth map represent geographic data in the same way.',
    options: TF, answer: 1,
    explain: 'Un mapa de calor usa color para mostrar intensidad o densidad; un mapa coroplético colorea áreas geográficas definidas según sus valores.' },
];

SUBJECTS.push({ id: 'dv', name: 'Data Visualization', topics: DV_TOPICS, questions: DV_QUESTIONS });
