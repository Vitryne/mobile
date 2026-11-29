import { useCartCount } from "@/Customer/Hooks/useCartCount";
import { useStoreProducts } from "@/Customer/Hooks/useStoreProducts";
import { useStoreProfile } from "@/Customer/Hooks/useStoreProfile";
import type { CustomerStackParamList } from "@/Customer/Types/navigation";
import type { StoreProfileTab } from "@/Customer/Types/storeProfile";
import { AppRefreshControl } from "@/Shared/Components/AppRefreshControl";
import { useRefresh } from "@/Shared/Hooks/useRefresh";
import { colors, commonStyles } from "@/Shared/Styles/commonStyles";
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { StoreAboutTab } from "../Components/StoreAboutTab";
import { StoreHeader } from "../Components/StoreHeader";
import { StoreProductsTab } from "../Components/StoreProductsTab";
import { StoreReviewsTab } from "../Components/StoreReviewsTab";
import { StoreTabs } from "../Components/StoreTabs";
import { MOCK_REVIEWS, MOCK_REVIEWS_SUMMARY } from "../Data/mockReviews";
import { styles } from "./styles";

export function StoreProfile() {
  const navigation =
    useNavigation<NativeStackNavigationProp<CustomerStackParamList>>();
  const route = useRoute<RouteProp<CustomerStackParamList, "StoreProfile">>();
  const { storeId, store: initialStore } = route.params;

  const {
    store,
    loading,
    error,
    notFound,
    reload,
    refresh: refreshStore,
    initials,
    deliveryRadiusText,
    preparationText,
    openingHours,
  } = useStoreProfile(storeId, initialStore);

  const {
    products,
    categories,
    selectedCategory,
    selectCategory,
    filteredProducts,
    loading: isLoadingProducts,
    error: productsError,
    reload: reloadProducts,
    refresh: refreshProducts,
  } = useStoreProducts(storeId);

  const { cartCount } = useCartCount();

  const { refreshing, onRefresh } = useRefresh(() =>
    Promise.all([refreshStore(), refreshProducts()]),
  );

  const [activeTab, setActiveTab] = useState<StoreProfileTab>("products");
  const [favorites, setFavorites] = useState<Record<number, boolean>>({});

  function handleBack() {
    navigation.goBack();
  }

  function handleGoToCart() {
    navigation.navigate("Cart");
  }

  function handleOpenProduct(productId: number) {
    navigation.navigate("Product", { productId });
  }

  function handleToggleFavorite(productId: number) {
    setFavorites((previous) => ({
      ...previous,
      [productId]: !previous[productId],
    }));
  }

  if (loading) {
    return (
      <View style={[commonStyles.screen, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!store) {
    return (
      <View style={[commonStyles.screen, styles.center]}>
        <Text style={styles.error_text}>
          {notFound
            ? "Loja não encontrada."
            : (error ?? "Não foi possível carregar a loja.")}
        </Text>

        {!notFound ? (
          <TouchableOpacity
            style={styles.retry_button}
            activeOpacity={0.8}
            onPress={reload}
          >
            <Text style={styles.retry_text}>Tentar novamente</Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity activeOpacity={0.8} onPress={handleBack}>
          <Text style={styles.back_text}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={commonStyles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll_content}
        refreshControl={
          <AppRefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <StoreHeader
          store={store}
          initials={initials}
          deliveryRadiusText={deliveryRadiusText}
          preparationText={preparationText}
          rating={MOCK_REVIEWS_SUMMARY.rating}
          reviewCount={MOCK_REVIEWS_SUMMARY.total}
          cartCount={cartCount}
          onBack={handleBack}
          onGoToCart={handleGoToCart}
        />

        <StoreTabs
          activeTab={activeTab}
          productCount={products.length}
          reviewCount={MOCK_REVIEWS_SUMMARY.total}
          onChange={setActiveTab}
        />

        <View style={styles.tab_content}>
          {activeTab === "products" ? (
            <StoreProductsTab
              products={filteredProducts}
              totalCount={products.length}
              categories={categories}
              selectedCategory={selectedCategory}
              loading={isLoadingProducts}
              error={productsError}
              favorites={favorites}
              onSelectCategory={selectCategory}
              onToggleFavorite={handleToggleFavorite}
              onOpenProduct={handleOpenProduct}
              onReload={reloadProducts}
            />
          ) : null}

          {activeTab === "about" ? (
            <StoreAboutTab store={store} openingHours={openingHours} />
          ) : null}

          {activeTab === "reviews" ? (
            <StoreReviewsTab
              summary={MOCK_REVIEWS_SUMMARY}
              reviews={MOCK_REVIEWS}
            />
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}
