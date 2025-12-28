import { create } from 'zustand'

export type GoalDraft = {
    id: string
    title: string
}

export type ActionDraft = {
    id: string
    subGoalId: string
    title: string
    frequency: 'daily' | 'weekly' | 'custom'
    frequencyValue: string[]
}

interface DraftState {
    mainGoal: string
    subGoals: GoalDraft[]
    actions: ActionDraft[]

    setMainGoal: (title: string) => void
    setSubGoal: (id: string, title: string) => void
    addAction: (action: ActionDraft) => void
    removeAction: (id: string) => void
    reset: () => void
}

export const useDraftStore = create<DraftState>((set) => ({
    mainGoal: '',
    subGoals: Array.from({ length: 8 }, (_, i) => ({ id: `sub_${i}`, title: '' })),
    actions: [],

    setMainGoal: (title) => set({ mainGoal: title }),

    setSubGoal: (id, title) => set((state) => ({
        subGoals: state.subGoals.map((g) => g.id === id ? { ...g, title } : g)
    })),

    addAction: (action) => set((state) => ({
        actions: [...state.actions, action]
    })),

    removeAction: (id) => set((state) => ({
        actions: state.actions.filter((a) => a.id !== id)
    })),

    reset: () => set({ mainGoal: '', subGoals: [], actions: [] })
}))
