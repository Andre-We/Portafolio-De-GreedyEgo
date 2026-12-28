# Arquitectura y diseño

Sitio estático de una página, implementado con HTML semántico, CSS responsive y JavaScript vanilla; sin servidor ni base de datos. La presentación tiene cinco paneles de navegación —Presentación, Experiencia, Habilidades, Pruebas y Contacto— controlados por una barra superior de pestañas: solo el panel activo se muestra, el estado se refleja en el hash y el historial del navegador, y las pestañas admiten navegación por teclado. En pantallas estrechas, la barra se desplaza horizontalmente para conservar todas las opciones. Los paneles mantienen los textos, tarjetas, enlaces y activos actuales; una vista extensa puede requerir desplazamiento dentro de esa vista.

La sección Pruebas presenta cinco tarjetas documentales con portada gráfica personalizada proporcionada por el usuario, descripción breve y enlace al documento original de Google Docs. El enlace duplicado se representa una vez. Las capturas independientes se muestran como elementos clicables sin descripciones añadidas. Los activos se guardan localmente en `assets/`; no se ofrecen controles públicos para cargar evidencias.

## Diseño

La estética editorial utiliza fondo borgoña profundo, tarjetas en tonos vino, acentos rojo carmesí y texto blanco/gris claro, inspirados en las portadas gráficas del propietario. Se mantienen las tipografías serif en titulares, sans-serif en párrafos y monoespaciada para IPs, además de bordes finos, tarjetas redondeadas y un estado activo visible en la barra superior. Las tarjetas de experiencia siguen en dos columnas en escritorio y una en móvil; las doce habilidades usan tarjetas compactas y la sección de documentos conserva su cuadrícula y enlaces originales.

## Vista previa de NameMC

Dentro de la tarjeta de perfil de la Presentación, debajo de la captura y los datos existentes, se muestra el rótulo “PERFIL DE NAMEMC” y una tarjeta externa clicable a NameMC. La vista previa usa el render PNG de la skin del UUID público del perfil, guardado localmente en `assets/profile-namemc.png`, para evitar depender de una imagen externa en cada carga. La tarjeta conserva la paleta borgoña y es responsive.

## Enlace de Discord

El botón Discord de la Presentación conserva su manejador de copia en `script.js`. El botón Discord de la pestaña Contacto es un enlace HTML externo al perfil de usuario indicado por Andrés, abierto en una pestaña nueva.

## Evidencias en imagen

Además de las cinco fichas documentales, la pestaña Pruebas muestra capturas de imagen como elementos visuales independientes, sin descripciones añadidas. Los archivos aportados se guardan localmente en `assets/evidence/` para no depender de enlaces externos temporales; las miniaturas preservan la proporción y se pueden abrir en tamaño completo.
