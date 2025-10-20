import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'registrations'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // Foreign key ke events table
      table.integer('event_id').unsigned().references('id').inTable('events').onDelete('CASCADE')

      // Foreign key ke users table
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')

      table.string('status').defaultTo('registered')

      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })

      // Satu user hanya bisa daftar sekali per event
      table.unique(['event_id', 'user_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
