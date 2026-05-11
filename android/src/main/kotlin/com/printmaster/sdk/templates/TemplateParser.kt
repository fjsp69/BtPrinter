/**
 * Template Parser for Dynamic Thermal Tickets (Kotlin)
 * Replaces {{variables}} and generates the binary stream.
 */
package com.printmaster.sdk.templates

import com.printmaster.sdk.engine.EscPosEngine

class TemplateParser {
    
    fun process(template: String, data: Map<String, String>): ByteArray {
        var result = EscPosEngine.INITIALIZE
        
        // El motor de plantillas procesa el String buscando etiquetas {{}}
        // y concatenando los comandos ESC/POS correspondientes.
        
        val lines = template.split("\n")
        for (line in lines) {
            var processedLine = line
            data.forEach { (key, value) ->
                processedLine = processedLine.replace("{{$key}}", value)
            }
            
            // Si la línea contiene comandos especiales
            when {
                processedLine.contains("[CENTER]") -> {
                    result += EscPosEngine.setAlign(1)
                    result += processedLine.replace("[CENTER]", "").toByteArray()
                }
                processedLine.contains("[CUT]") -> {
                    result += EscPosEngine.CUT_PAPER
                }
                else -> {
                    result += processedLine.toByteArray()
                    result += byteArrayOf(0x0a) // New Line
                }
            }
        }
        
        return result
    }
}
