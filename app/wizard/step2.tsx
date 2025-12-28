import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { useDraftStore } from '../../src/store/draftStore'

export default function Step2() {
    const router = useRouter()
    const { subGoals, setSubGoal } = useDraftStore()

    const filledCount = subGoals.filter(g => g.title.trim()).length

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Break it down (Min 1)</Text>
            <ScrollView contentContainerStyle={styles.grid}>
                {subGoals.map((sub, index) => (
                    <View key={sub.id} style={styles.inputContainer}>
                        <Text style={styles.number}>{index + 1}</Text>
                        <TextInput
                            style={styles.input}
                            value={sub.title}
                            onChangeText={(text) => setSubGoal(sub.id, text)}
                            placeholder={`Sub Goal ${index + 1}`}
                            placeholderTextColor="#444"
                        />
                    </View>
                ))}
            </ScrollView>
            <TouchableOpacity
                style={[styles.button, filledCount === 0 && styles.disabled]}
                onPress={() => router.push('/wizard/step3')}
                disabled={filledCount === 0}
            >
                <Text style={styles.buttonText}>Next ({filledCount}/8)</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 20 },
    header: { color: '#fff', fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
    grid: { paddingBottom: 100 },
    inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    number: { color: '#CCFF00', width: 30, fontSize: 16, fontWeight: 'bold' },
    input: { flex: 1, backgroundColor: '#222', color: '#fff', padding: 12, borderRadius: 8, fontSize: 16 },
    button: { position: 'absolute', bottom: 30, left: 20, right: 20, backgroundColor: '#CCFF00', padding: 15, borderRadius: 10, alignItems: 'center' },
    disabled: { opacity: 0.5 },
    buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
})
