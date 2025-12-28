import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { useDraftStore } from '../../src/store/draftStore'

export default function Step1() {
    const router = useRouter()
    const { mainGoal, setMainGoal } = useDraftStore()

    const handleNext = () => {
        if (mainGoal.trim()) {
            router.push('/wizard/step2')
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>What is your ONE Main Goal?</Text>
            <TextInput
                style={styles.input}
                value={mainGoal}
                onChangeText={setMainGoal}
                placeholder="e.g. 2025 Success"
                placeholderTextColor="#666"
                autoFocus
            />
            <TouchableOpacity
                style={[styles.button, !mainGoal.trim() && styles.disabled]}
                onPress={handleNext}
                disabled={!mainGoal.trim()}
            >
                <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center' },
    label: { color: '#CCFF00', fontSize: 24, marginBottom: 20, fontWeight: 'bold' },
    input: { backgroundColor: '#333', color: '#fff', padding: 15, borderRadius: 10, fontSize: 18, marginBottom: 30 },
    button: { backgroundColor: '#CCFF00', padding: 15, borderRadius: 10, alignItems: 'center' },
    disabled: { opacity: 0.5 },
    buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
})
