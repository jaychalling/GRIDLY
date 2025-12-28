import { Slot } from 'expo-router';
import { DatabaseProvider } from '@nozbe/watermelondb/DatabaseProvider';
import { database } from '../src/db';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
    return (
        <DatabaseProvider database={database}>
            <SafeAreaProvider>
                <Slot />
            </SafeAreaProvider>
        </DatabaseProvider>
    );
}
