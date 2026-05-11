# Guía de Compilación y Publicación - PrintMaster Pro

Como Arquitecto, te guiaré para llevar este proyecto a producción.

## 1. Generar el APK de Prueba
En Android Studio:
1. Ve a `Build` > `Build Bundle(s) / APK(s)` > `Build APK(s)`.
2. El archivo se generará en `app/build/outputs/apk/debug/app-debug.apk`.

## 2. Generar App Bundle (AAB) para Google Play
1. `Build` > `Generate Signed Bundle / APK`.
2. Selecciona `Android App Bundle`.
3. Crea un nuevo Keystore (llave de firma) y guárdala en un lugar seguro.
4. Selecciona el tipo de variante `release`.
5. El archivo `.aab` resultante estará en `app/release/`.

## 3. Integración desde otra App (Ejemplo de Código)

Para que otra aplicación use este SDK, debe hacer lo siguiente:

```kotlin
// En la App Cliente
val intent = Intent("com.printmaster.sdk.PRINT_SERVICE")
intent.setPackage("com.printmaster.pro")
bindService(intent, serviceConnection, Context.BIND_AUTO_CREATE)

// Usando la interfaz AIDL
printerService?.printTemplate("Invoice_Template", mapOf(
    "total" to "$150.00",
    "items" to "Product A, Product B"
))
```

## 4. Tips para Impresoras Chinas (Genéricas)
*   **Encodings:** Muchas impresoras genéricas usan `CP850` o `GBK` (para chino). Asegúrate de convertir el String con el charset correcto: `content.toByteArray(Charset.forName("CP850"))`.
*   **Buffer Overflow:** No envíes imágenes gigantes de una sola vez. Divide la imagen en tiras de 24 pixeles de alto para evitar que la impresora se bloquee.
*   **Bluetooth LE:** Las impresoras BLE a veces requieren que escribas en una característica específica (UUID). Busca siempre el manual del fabricante para confirmar el `Write Characteristic`.
