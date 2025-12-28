import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native'
import { useRouter } from 'expo-router'
import { useDraftStore, ActionDraft } from '../../src/store/draftStore'
import { saveFullMandalart } from '../../src/db/actions/createMandalart'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Step3() {
    const router = useRouter()
    const { mainGoal, subGoals, actions, addAction, removeAction, reset } = useDraftStore()

    // Local state for the "Active" sub-goal we are adding actions to
    // For simplicity, we just list them all or use a focused view. 
    // Let's use a list of sub-goals and expand them.

    const [loading, setLoading] = useState(false)

    const handleSave = async () => {
        setLoading(true)
        try {
            await saveFullMandalart(mainGoal, subGoals, actions)
            Alert.alert('Success', 'Your Mandalart has been architecture!', [
                {
                    text: 'Let\'s Go', onPress: () => {
                        reset()
                        router.replace('/dashboard')
                    }
                }
            ])
        } catch (e) {
            console.error(e)
            Alert.alert('Error', 'Failed to save Mandalart')
        } finally {
            setLoading(false)
        }
    }

    // Helper to add a quick daily action
    const addQuickAction = (subGoalId: string, title: string) => {
        if (!title.trim()) return
        const newAction: ActionDraft = {
            id: Math.random().toString(), // Temp ID
            subGoalId,
            title,
            frequency: 'daily',
            frequencyValue: []
        }
        addAction(newAction)
    }

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.header}>Action Plans</Text>
                <TouchableOpacity onPress={handleSave} disabled={loading} style={styles.saveHeaderBtn}>
                    <Text style={styles.saveHeaderText}>{loading ? 'Saving...' : 'Finish'}</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scroll}>
                {subGoals.filter(g => g.title).map((sub) => {
                    const myActions = actions.filter(a => a.subGoalId === sub.id)

                    return (
                        <View key={sub.id} style={styles.card}>
                            <Text style={styles.subTitle}>{sub.title}</Text>

                            {/* List Actions */}
                            {myActions.map((action) => (
                                <View key={action.id} style={styles.actionRow}>
                                    <Text style={styles.actionText}>• {action.title} ({action.frequency})</Text>
                                    <TouchableOpacity onPress={() => removeAction(action.id)}>
                                        <Text style={styles.removeText}>X</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}

                            {/* Simple Input for new action */}
                            <ActionInput onSubmit={(title) => addQuickAction(sub.id, title)} />
                        </View>
                    )
                })}
            </ScrollView>
        </View>
    )
}

function ActionInput({ onSubmit }: { onSubmit: (text: string) => void }) {
    const [text, setText] = useState('')
    return (
        <View style={styles.inputRow}>
            <TextInput
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholder="Add Action (Daily)"
                placeholderTextColor="#666"
            />
            <TouchableOpacity onPress={() => { onSubmit(text); setText('') }} style={styles.addBtn}>
                <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
    header: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
    saveHeaderBtn: { backgroundColor: '#CCFF00', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
    saveHeaderText: { color: '#000', fontWeight: 'bold' },
    scroll: { padding: 20, paddingBottom: 100 },
    card: { backgroundColor: '#222', borderRadius: 10, padding: 15, marginBottom: 20 },
    subTitle: { color: '#CCFF00', fontSize: 18, marginBottom: 10, fontWeight: 'bold' },
    actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    actionText: { color: '#fff', fontSize: 14 },
    removeText: { color: '#FF007F', fontWeight: 'bold' },
    inputRow: { flexDirection: 'row', marginTop: 10 },
    input: { flex: 1, backgroundColor: '#333', color: '#fff', borderRadius: 5, padding: 8, marginRight: 10 },
    addBtn: { backgroundColor: '#444', justifyContent: 'center', alignItems: 'center', width: 40, borderRadius: 5 },
    addBtnText: { color: '#CCFF00', fontSize: 20 }
})
