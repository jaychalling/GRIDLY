import { View, Text, StyleSheet } from 'react-native'

export default function Dashboard() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Dashboard (Under Construction)</Text>
            <Text style={styles.subtext}>Your Mandalart is saved!</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' },
    text: { color: '#CCFF00', fontSize: 24, fontWeight: 'bold' },
    subtext: { color: '#fff', fontSize: 16, marginTop: 10 }
})
