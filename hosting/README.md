# Alojamiento opcional de EGEL Plus COMPU

## Qué recibe cada estudiante

Cada estudiante inicia sesión y recupera su práctica con el identificador de su cuenta. La aplicación guarda en SQLite el historial de sesiones, el repaso espaciado, la práctica pendiente y la caché de explicaciones de esa cuenta. Al abrir la página en otro dispositivo se recupera el último avance confirmado en la cabecera. El modo personal sigue disponible abriendo `index.html`.

La versión compartida permite usar un equipo común. La sesión web es una cookie opaca, segura y de acceso exclusivo para HTTP. Los tokens de acceso y renovación se mantienen en memoria del servidor. Reiniciar esa instancia requiere volver a entrar y conserva el archivo de progreso. Cerrar la sesión mediante el botón de la cabecera revoca la sesión de EGEL. Para migrar el progreso personal, el estudiante puede exportar su respaldo desde la versión local e importarlo en su propia cuenta. El respaldo actual incluye el historial, el repaso y el simulacro en curso. Al importarlo se reemplazan esos tres elementos. También se aceptan respaldos antiguos de historial, que conservan el simulacro en curso de la cuenta de destino.

El guardado usa la cuenta autenticada y una revisión de SQLite. Si dos pestañas escriben sobre versiones distintas, la aplicación conserva la última versión confirmada en el servidor y muestra qué hacer con la práctica de la otra pestaña. Al volver a una pestaña, la aplicación comprueba quién está conectado antes de mostrar el historial. Si la cuenta cambió mientras había respuestas pendientes, la persona que inició el ejercicio puede volver a entrar para recuperarlas. El aviso de salida protege los cambios en memoria mientras haya un guardado pendiente. Para terminar una sesión, espera a leer «Avance guardado en tu cuenta».

## Servicios que necesita el operador

* El adaptador de inicio de sesión incluido usa SARA ID como proveedor de identidad. Requiere un cliente público OAuth con código de autorización, PKCE S256 y callback HTTPS exacto. El servicio comprueba el UUID activo mediante introspección para la audiencia registrada. El adaptador usa las rutas `/authorize`, `/oauth/token`, `/auth/introspect`, `/auth/refresh` y `/auth/logout/refresh`.
* Un gateway compatible con `GET /v1/models` y `POST /v1/chat/completions` por streaming. El operador asigna una credencial exclusiva al tutor y selecciona el modelo. Cada consulta se envía directamente al tutor. El navegador recibe texto y referencias del material curado. El catálogo y la selección del modelo se gestionan exclusivamente en el servidor. Para monitoreo autenticado, `/api/status` devuelve únicamente el indicador booleano `online`. El buscador local y los reactivos siguen disponibles si el gateway está fuera de servicio.
* HTTPS mediante un proxy o un túnel hasta el puerto de loopback de Compose. El endpoint `/salud` responde al monitoreo. El resto del contenido de estudio y las API requieren sesión. El proxy debe permitir respuestas progresivas y omitir los parámetros del callback en los logs.
* Un directorio de datos con propietario `10001:10001`, permisos `0700` y respaldo consistente de SQLite. La biblioteca incluida en la imagen se construye a partir de las guías del repositorio. Para añadir PDFs, el operador debe tener permiso para compartirlos con todos los usuarios y agregarlos explícitamente al contexto de construcción e índice.

## Configuración

Prepara un archivo privado en el host, fuera del repositorio, con permisos `0600`. Los nombres de red y de servicio de la tabla son ejemplos.

| Variable dentro del contenedor | Para qué sirve |
| --- | --- |
| `EGEL_ORIGIN` | Origen HTTPS del sitio, por ejemplo `https://practica.example.org`. El callback es ese origen seguido por `/auth/callback`. |
| `SARA_PORTAL_URL` | Origen público del portal de acceso. |
| `SARA_IDENTITY_URL` | Origen de Identity accesible desde el contenedor. |
| `SARA_CLIENT_ID`, `SARA_AUDIENCE` | Cliente y audiencia registrados para EGEL. |
| `LLM_GATEWAY_BASE_URL` | URL base del gateway, por ejemplo `http://gateway:8000/v1`. |
| `LLM_GATEWAY_API_KEY`, `EGEL_CHAT_MODEL` | Credencial del servidor e identificador de un modelo de chat publicado por el gateway. |
| `EGEL_PROGRESS_DB` | Ruta del archivo de avance. Por defecto `/data/progreso.sqlite3`. |

En un segundo archivo para interpolación de Compose define `RELEASE` (por ejemplo el SHA del commit), `EGEL_CONFIG` (ruta absoluta al archivo privado), `EGEL_DATA` (directorio persistente), `EGEL_PORT` (puerto del host) y `EGEL_IDENTITY_NETWORK` y `EGEL_GATEWAY_NETWORK` (redes Docker externas existentes).

Desde la raíz del repositorio:

```sh
docker compose --env-file /ruta/privada/compose.env -f hosting/compose.yml up -d --build --wait
```

Comprueba la salud por loopback y abre el sitio por HTTPS para recorrer el acceso. La consulta anónima al progreso debe devolver 401. Con dos cuentas de prueba, completa una sesión con la primera, abre la segunda en un navegador distinto y vuelve a la primera para verificar el historial. Para revertir una versión, conserva el directorio de datos, selecciona la imagen anterior y recrea únicamente el servicio web. El esquema inicial de progreso se crea al arrancar.

## Pruebas y alcance del material

```sh
node _test.js
python -m unittest discover -s hosting -p 'test_*.py'
```

La suite de la interfaz cubre los recorridos de práctica. Las pruebas del servicio usan identidades ficticias y un gateway simulado para verificar el aislamiento entre cuentas, el flujo de autorización y las interrupciones de generación. La calificación que ve el alumno es el porcentaje de aciertos de esta práctica. La revisión editorial fue por muestra. Para interpretar el instrumento y sus tiempos consulta la [guía de Ceneval de diciembre de 2026](https://online.flippingbook.com/view/246392391/10/).
