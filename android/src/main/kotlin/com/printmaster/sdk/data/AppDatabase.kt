/**
 * Room Database for Printers and Templates (Kotlin)
 */
package com.printmaster.sdk.data

import androidx.room.*

@Entity(tableName = "printers")
data class PrinterEntity(
    @PrimaryKey val macAddress: String,
    val name: String,
    val type: String, // BLUETOOTH, IP, USB
    val ipAddress: String? = null,
    val port: Int = 9100,
    val isFavorite: Boolean = false
)

@Dao
interface PrinterDao {
    @Query("SELECT * FROM printers")
    fun getAll(): kotlinx.coroutines.flow.Flow<List<PrinterEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(printer: PrinterEntity)

    @Delete
    suspend fun delete(printer: PrinterEntity)
}

@Database(entities = [PrinterEntity::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun printerDao(): PrinterDao
}
