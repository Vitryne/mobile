import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { colors } from "../../Shared/Styles/commonStyles";
import type { CustomerStackParamList } from "../Types/navigation";

import { CustomerSessionProvider } from "../Context/customerSessionContext";
import { AddressForm } from "../Screens/AddressForm";
import { AddressList } from "../Screens/AddressList";
import { Cart } from "../Screens/Cart";
import { Loading } from "../Screens/Loading/index";
import { Login } from "../Screens/Login";
import { OrderConfirmed } from "../Screens/OrderConfirmed/Screens";
import { OrderDetails } from "../Screens/OrderDetails/Screens";
import { Payment } from "../Screens/Payment";
import { PaymentCardScreen } from "../Screens/PaymentCard";
import { PaymentMethods } from "../Screens/PaymentMethods";
import { PaymentPIX } from "../Screens/PaymentPIX/Screens";
import { Product } from "../Screens/Product/index";
import { RegisterAddressData } from "../Screens/Register/Screens/RegisterAddressData";
import { RegisterAuthenticator } from "../Screens/Register/Screens/RegisterAuthenticator";
import { RegisterConfirmData } from "../Screens/Register/Screens/RegisterConfirmData";
import { RegisterPersonalData } from "../Screens/Register/Screens/RegisterPersonalData";
import { Starter } from "../Screens/Starter";
import { StoreProfile } from "../Screens/StoreProfile";
import { MainTabs } from "./tabs";

const Stack = createNativeStackNavigator<CustomerStackParamList>();

export function CustomerRoutes() {
  return (
    <CustomerSessionProvider>
      <Stack.Navigator
        initialRouteName="Loading"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: "600",
          },
          headerTitleAlign: "left",
          headerShadowVisible: false,
          headerBackVisible: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Loading"
          component={Loading}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Starter"
          component={Starter}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterPersonalData"
          component={RegisterPersonalData}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterAuthenticator"
          component={RegisterAuthenticator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterAddressData"
          component={RegisterAddressData}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterConfirmData"
          component={RegisterConfirmData}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Product"
          component={Product}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="StoreProfile"
          component={StoreProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Cart"
          component={Cart}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Payment"
          component={Payment}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PaymentCard"
          component={PaymentCardScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PaymentMethods"
          component={PaymentMethods}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PaymentPIX"
          component={PaymentPIX}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OrderConfirmed"
          component={OrderConfirmed}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OrderDetails"
          component={OrderDetails}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddressList"
          component={AddressList}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddressForm"
          component={AddressForm}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </CustomerSessionProvider>
  );
}
