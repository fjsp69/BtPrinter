/**
 * Connection Manager for Bluetooth and TCP/IP (Kotlin)
 * Handles scanning, connecting, and writing to devices.
 */
package com.printmaster.sdk.connection

import android.bluetooth.BluetoothDevice
import java.net.InetSocketAddress
import java.net.Socket
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class PrinterConnectionManager {
    
    // Conexión por Bluetooth Classic
    suspend fun connectBluetooth(device: BluetoothDevice): Boolean = withContext(Dispatchers.IO) {
        return@withContext try {
            val uuid = java.util.UUID.fromString("00001101-0000-1000-8000-00805f9b34fb")
            val socket = device.createRfcommSocketToServiceRecord(uuid)
            socket.connect()
            true
        } catch (e: Exception) {
            false
        }
    }

    // Conexión por TCP/IP (Red Local)
    suspend fun connectTcp(ip: String, port: Int = 9100, timeout: Int = 3000): Socket? = withContext(Dispatchers.IO) {
        return@withContext try {
            val socket = Socket()
            socket.connect(InetSocketAddress(ip, port), timeout)
            socket
        } catch (e: Exception) {
            null
        }
    }
}
