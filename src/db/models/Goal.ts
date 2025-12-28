import { Model } from '@nozbe/watermelondb'
import { field, text, children, date } from '@nozbe/watermelondb/decorators'
import Action from './Action'

export default class Goal extends Model {
    static table = 'goals'

    static associations = {
        goals: { type: 'has_many', foreignKey: 'parent_id' },
        actions: { type: 'has_many', foreignKey: 'goal_id' },
    } as const

    @text('title') title!: string
    @text('parent_id') parentId!: string | null
    @text('type') type!: 'main' | 'sub'
    @date('created_at') createdAt!: Date

    @children('goals') subGoals!: any // Self-referencing children
    @children('actions') actions!: any // Actions belonging to this goal
}
