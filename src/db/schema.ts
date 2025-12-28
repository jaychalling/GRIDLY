import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const mySchema = appSchema({
    version: 1,
    tables: [
        tableSchema({
            name: 'goals',
            columns: [
                { name: 'title', type: 'string' },
                { name: 'parent_id', type: 'string', isOptional: true },
                { name: 'type', type: 'string' }, // 'main' | 'sub'
                { name: 'created_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'actions',
            columns: [
                { name: 'goal_id', type: 'string' },
                { name: 'title', type: 'string' },
                { name: 'frequency', type: 'string' }, // 'daily', 'weekly', 'custom'
                { name: 'frequency_value', type: 'string', isOptional: true },
                { name: 'created_at', type: 'number' },
            ]
        }),
        tableSchema({
            name: 'logs',
            columns: [
                { name: 'action_id', type: 'string' },
                { name: 'date', type: 'string' }, // ISO date string YYYY-MM-DD
                { name: 'status', type: 'string' }, // 'done', 'pass', 'half'
                { name: 'created_at', type: 'number' },
            ]
        }),
    ]
})
