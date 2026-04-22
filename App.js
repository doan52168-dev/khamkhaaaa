import { Provider } from 'react-redux';
import store from './store/store'
import SanPhamScreen from './Screen/SanPhamScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AddSanPham from './Screen/AddSanPham';
import EditSanPham from './Screen/EditSanPham';

const Stack = createStackNavigator()
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='SanPham'>
          <Stack.Screen name='SanPham' component={SanPhamScreen}></Stack.Screen>
          <Stack.Screen name='AddSanPham' component={AddSanPham}></Stack.Screen>
          <Stack.Screen name='editSanPham' component={EditSanPham}></Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
