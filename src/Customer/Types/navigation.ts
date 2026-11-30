import type { NavigatorScreenParams } from "@react-navigation/native";
import type { Store } from "./store";

export type AddressData = {
  cep: string;
  city: string;
  state: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
};

export type CustomerTabParamList = {
  Home: undefined;
  Category: {
    categoryId: string;
    categoryName: string;
  };
  Orders: undefined;
  Profile: undefined;
};

export type CustomerStackParamList = {
  Loading: undefined;
  Starter: undefined;
  Login: undefined;
  MainTabs: NavigatorScreenParams<CustomerTabParamList>;
  Product: { productId: number };
  StoreProfile: { storeId: number; store?: Store };
  PaymentCard: undefined;
  PaymentMethods: undefined;
  Cart: undefined;
  Payment: undefined;

  PaymentPIX: {
    amount: number;
    reviewToken: string;
  };

  OrderConfirmed: {
    protocol: string;
    total: number;
    orderCount: number;
  };

  OrderDetails: {
    orderId: string;
  };

  AddressList: { mode?: "manage" | "order" } | undefined;

  AddressForm: { addressId?: number } | undefined;

  RegisterPersonalData:
    | {
        editMode?: boolean;
        fullName?: string;
        cpf?: string;
        email?: string;
        Address?: AddressData;
      }
    | undefined;

  RegisterAuthenticator: {
    fullName: string;
    cpf: string;
    email: string;
  };

  RegisterAddressData: {
    editMode?: boolean;
    fullName: string;
    cpf: string;
    email: string;
    initialAddress?: AddressData;
  };

  RegisterConfirmData: {
    fullName: string;
    cpf: string;
    email: string;
  } & AddressData;
};
