import { Model } from '@nozbe/watermelondb'
import { field, text, relation, date, json } from '@nozbe/watermelondb/decorators'
import Goal from './Goal'

const sanitizeFrequencyValue = (raw: any) => {
    return Array.isArray(raw) ? raw : []
}

export default class Action extends Model {
    static table = 'actions'

    static associations = {
        goals: { type: 'belongs_to', key: 'goal_id' },
    } as const

    @text('title') title!: string
    @text('frequency') frequency!: 'daily' | 'weekly' | 'custom'
    @json('frequency_value', sanitizeFrequencyValue) frequencyValue!: string[]
    @date('created_at') createdAt!: Date

    @relation('goals', 'goal_id') goal!: any
}
