/**
 * AIDL Definition for Inter-Process Communication (IPC)
 * This allows OTHERS apps to print using your service.
 */
// IPrinterService.aidl
package com.printmaster.sdk;

interface IPrinterService {
    /**
     * Prints a raw byte array (ESC/POS commands)
     */
    void printRaw(in byte[] data);

    /**
     * Prints a template by name with a map of data
     */
    void printTemplate(String templateName, in Map data);

    /**
     * Returns the current printer status
     */
    int getStatus();
}

/**
 * Foreground Service implementation (Kotlin)
 */
package com.printmaster.sdk.service

import android.app.Service
import android.content.Intent
import android.os.IBinder
import com.printmaster.sdk.IPrinterService

class ThermalPrintService : Service() {

    private val binder = object : IPrinterService.Stub() {
        override fun printRaw(data: ByteArray) {
            // Lógica de impresión asíncrona usando Coroutines
        }

        override fun printTemplate(templateName: String, data: Map<*, *>) {
            // Cargar de Room y procesar
        }

        override fun getStatus(): Int = 1 // 1: Ready, 0: Error
    }

    override fun onBind(intent: Intent): IBinder = binder
}
