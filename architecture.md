# Arquitectura y diseño

Sitio estático de una página, HTML semántico, CSS responsive y JavaScript vanilla; sin servidor ni base de datos. El contenido personal permanece fiel a las capturas. La sección Evidencias presenta cuatro tarjetas con miniaturas, descripciones breves y enlaces externos al original de Google Docs. Tres miniaturas muestran la primera página; ScreenShare usa una portada informativa neutral para no exponer directamente detalles técnicos en la vista del portafolio. El enlace original se conserva. El enlace duplicado se representa una vez. Se mantiene la selección opcional de imágenes en memoria local; los PDFs completos no se guardan dentro del directorio público.

## Diseño

Se conserva la estética editorial oscura y dorada: fondo carbón, acentos dorados, marfil cálido, serif en titulares, sans-serif en párrafos, monoespaciada para IPs, bordes finos y tarjetas redondeadas. Las tarjetas de experiencia son una cuadrícula de dos columnas en escritorio y una columna en móvil; cada tarjeta dispone el logo a la izquierda, nombre/fecha/cargo/dominio a la derecha y descripción en una fila inferior. Las seis habilidades usan tarjetas compactas en dos columnas para escritorio y una columna en móvil. La sección de documentos usa previsualizaciones claras sobre tarjetas oscuras, con el enlace al original claramente visible. Los textos de las capturas no se reescriben. No se almacenan PDFs completos dentro del directorio público.

## Vista previa de NameMC

Dentro de la tarjeta de perfil de la portada, debajo de la captura y los datos existentes, se incorpora el rótulo “PERFIL DE NAMEMC” y una tarjeta externa clicable a NameMC. La vista previa usa el render PNG de la skin del UUID público del perfil, guardado localmente en `assets/profile-namemc.png`, para evitar depender de una imagen externa en cada carga. La tarjeta conserva el estilo oscuro/dorado y es responsive.

## Enlace de Discord

El botón Discord de la portada conserva su manejador de copia en `script.js`. El botón Discord de la sección Contacto es un enlace HTML externo al perfil de usuario indicado por Andres, abierto en una pestaña nueva.

## Evidencias en imagen

Además de las cuatro fichas documentales, la sección Evidencias puede mostrar capturas de imagen como elementos visuales independientes, sin descripciones añadidas. Los archivos aportados se guardan localmente en `assets/evidence/` para no depender de enlaces externos temporales; las miniaturas preservan la proporción y se pueden abrir en tamaño completo.
