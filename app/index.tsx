import { Text, View, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
            <Text style={{ color: 'white', marginBottom: 20, fontSize: 24 }}>GRIDY</Text>
            <Link href="/wizard/step1" asChild>
                <TouchableOpacity style={{ backgroundColor: '#CCFF00', padding: 15, borderRadius: 10 }}>
                    <Text style={{ fontWeight: 'bold' }}>Start Architecting</Text>
                </TouchableOpacity>
            </Link>
        </View>
    );
}
