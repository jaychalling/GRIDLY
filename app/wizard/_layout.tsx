import { Stack } from 'expo-router'

export default function WizardLayout() {
    return (
        <Stack screenOptions={{
            headerShown: true,
            headerStyle: { backgroundColor: '#121212' },
            headerTintColor: '#fff',
            contentStyle: { backgroundColor: '#121212' }
        }}>
            <Stack.Screen name="step1" options={{ title: 'Main Goal' }} />
            <Stack.Screen name="step2" options={{ title: 'Sub Goals' }} />
            <Stack.Screen name="step3" options={{ title: 'Action Plans' }} />
        </Stack>
    )
}
