import { database } from '../index'
import Goal from '../models/Goal'
import Action from '../models/Action'
import { GoalDraft, ActionDraft } from '../../store/draftStore'

export const saveFullMandalart = async (
    mainGoalTitle: string,
    subGoals: GoalDraft[],
    actions: ActionDraft[]
) => {
    await database.write(async () => {
        const batchOperations = []

        // 1. Create Main Goal
        const mainGoal = database.collections.get<Goal>('goals').prepareCreate((goal) => {
            goal.title = mainGoalTitle
            goal.type = 'main'
            goal.parentId = null
            goal.createdAt = new Date()
        })
        batchOperations.push(mainGoal)

        // 2. Create Sub Goals & Actions
        // We map subGoal draft ID to the actual WatermelonDB Model ID to link actions later
        const subGoalMap: Record<string, Goal> = {}

        subGoals.forEach((draftSub) => {
            if (!draftSub.title.trim()) return // Skip empty sub-goals

            const subGoal = database.collections.get<Goal>('goals').prepareCreate((goal) => {
                goal.title = draftSub.title
                goal.type = 'sub'
                goal.parentId = mainGoal.id
                goal.createdAt = new Date()
            })

            batchOperations.push(subGoal)
            subGoalMap[draftSub.id] = subGoal
        })

        // 3. Create Actions
        actions.forEach((draftAction) => {
            const parentSubGoal = subGoalMap[draftAction.subGoalId]
            if (!parentSubGoal) return // Skip if parent sub-goal wasn't created

            const action = database.collections.get<Action>('actions').prepareCreate((act) => {
                act.goal.set(parentSubGoal)
                act.title = draftAction.title
                act.frequency = draftAction.frequency
                act.frequencyValue = draftAction.frequencyValue
                act.createdAt = new Date()
            })

            batchOperations.push(action)
        })

        // Execute batch
        await database.batch(...batchOperations)
    })
}
