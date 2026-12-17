import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import KarsilamaEkrani from './screens/KarsilamaEkrani';
import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import TakimimEkrani from './screens/TakimimEkrani';
import renkler from './constants/renkler';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tum ekranlarin ust basligi
const baslikStili = {
  headerStyle: { backgroundColor: renkler.arkaPlan },
  headerTintColor: renkler.yazi,
};

// Karakterler sekmesinin icindeki Stack: Liste -> Detay
function KarakterlerStack() {
  return (
    <Stack.Navigator screenOptions={baslikStili}>
      <Stack.Screen name="Liste" component={ListeEkrani} options={{ title: 'Karakterler' }} />
      <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Detay' }} />
    </Stack.Navigator>
  );
}

// Alt sekmeler: Karakterler ve Takimim
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikStili,
        tabBarStyle: { backgroundColor: renkler.sekmeCubugu, borderTopColor: renkler.cerceve },
        tabBarActiveTintColor: renkler.vurgu,
        tabBarInactiveTintColor: renkler.pasifSekme,
      }}
    >
      <Tab.Screen
        name="KarakterlerSekmesi"
        component={KarakterlerStack}
        options={{
          title: 'Karakterler',
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Takimim"
        component={TakimimEkrani}
        options={{
          title: 'Takımım',
          tabBarIcon: ({ color, size }) => <Ionicons name="shield" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Karsilama" component={KarsilamaEkrani} />
        <Stack.Screen name="Ana" component={Sekmeler} />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
