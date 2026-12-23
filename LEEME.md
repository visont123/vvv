# Pincha PES 6 · sitio con panel de admin

Qué hay en esta carpeta
- `public/` la página (index.html) y las fotos de los trofeos.
- `netlify/functions/liga.mjs` la API que lee y guarda los datos.
- `netlify/lib/logic.mjs` las reglas: cargar resultado, editar tabla, goleadores, títulos y terminar temporada.
- `netlify.toml` y `package.json` configuración de Netlify.

## Cómo subirla a Netlify

Una carpeta con funciones no se publica bien arrastrándola a Netlify Drop, porque la función necesita instalar su dependencia (@netlify/blobs). Usá uno de estos dos caminos.

### Camino A: con GitHub (el más simple de mantener)
1. Creá un repositorio en GitHub y subí el contenido de esta carpeta (que `netlify.toml` quede en la raíz del repositorio).
2. En Netlify: Add new site > Import an existing project > elegí el repositorio. No hace falta tocar nada del build, ya está en `netlify.toml`.
3. Seguí con "Poner la contraseña".

### Camino B: con la terminal
1. Instalá Node.js y después `npm install -g netlify-cli`.
2. En esta carpeta: `npm install`, luego `netlify login` y `netlify deploy --prod` (la primera vez te deja crear el sitio).
3. Seguí con "Poner la contraseña".

## Poner la contraseña (obligatorio)
1. En Netlify, entrá al sitio: Site configuration > Environment variables > Add a variable.
2. Nombre: `ADMIN_PASSWORD`. Valor: la contraseña que quieras (larga, y que no uses en otro lado).
3. Volvé a publicar el sitio (Deploys > Trigger deploy) para que la tome.

La contraseña vive solo en Netlify. No está en ningún archivo de la página.

## Cómo se usa el panel
- Abajo de todo, en el bloque rojo, hay un link chico que dice "Admin". También se abre entrando a `tu-sitio.netlify.app/#admin`.
- Ahí podés cargar resultados, corregir la tabla, cargar goleadores por edición, editar los títulos y terminar la temporada.
- Los resultados de liga suman en la tabla (3 puntos por victoria, 1 por empate). Copa, supercopa y amistoso no la tocan.
- "Último partido" se actualiza solo cuando juega Estudiantes.
- "Cargar resultado" sirve para cualquier partido, también entre otros equipos: la tabla se actualiza sola.
- "Próximo partido" publica un anuncio arriba de la página con el rival, el torneo y la fecha. Se borra solo cuando cargás el resultado de ese partido, o con "Quitar anuncio".
- "Terminar temporada" archiva la tabla como edición terminada y arranca la siguiente en cero con los mismos equipos. Pide confirmar con un segundo toque.

## Datos iniciales
La primera vez que se abre el sitio muestra las 4 ediciones anteriores, los goleadores, los títulos y el partido de la Supercopa que me pasaste. Desde el primer cambio que hagas en el panel, los datos pasan a guardarse en Netlify Blobs y quedan ahí entre publicaciones.
