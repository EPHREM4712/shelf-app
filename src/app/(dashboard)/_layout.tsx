
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Tabs } from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import UserOnly from '@/components/Useronly';

const colors = {
  light: {
    background: '#ffffff',
    border: '#e5e5e5',
    primary: '#007aff',
    text: '#666666',
  },
  dark: {
    background: '#121212',
    border: '#333333',
    primary: '#0a84ff',
    text: '#cccccc',
  },
};

const DashboardLayout = () => {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? 'light'] ?? colors.light;

  return (
    <UserOnly>
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border,
          paddingTop: 10,
          height: 90,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.text,
      }}
    >
       <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({focused}) => <Ionicons name={focused ? 'person' : 'person-outline'} size={24} /> }} />
      <Tabs.Screen name="books" options={{ title: 'Books', tabBarIcon: ({focused}) => <Ionicons name={focused ? 'book' : 'book-outline'} size={24} /> }} />
      <Tabs.Screen name="create" options={{ title: 'Create', tabBarIcon: ({focused}) => <Ionicons name={focused ? 'add' : 'add-outline'} size={24} /> }} />
     
    </Tabs>
    </UserOnly>
  );
};

export default DashboardLayout;
