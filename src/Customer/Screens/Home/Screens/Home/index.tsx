import { Feather } from "@expo/vector-icons";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import {
  useNavigation,
  type CompositeNavigationProp,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";

import CatalogSearch from "../../../../../Customer/Components/CatalogSearch";
import { SearchBar } from "../../../../../Customer/Components/SearchBar";
import { AppRefreshControl } from "../../../../../Shared/Components/AppRefreshControl";
import { useRefresh } from "../../../../../Shared/Hooks/useRefresh";
import { colors } from "../../../../../Shared/Styles/commonStyles";
import { useAddresses } from "../../../../Hooks/useAddresses";
import { useCartCount } from "../../../../Hooks/useCartCount";
import { useProducts } from "../../../../Hooks/useProducts";
import { useRevealOnScrollUp } from "../../../../Hooks/useRevealOnScrollUp";
import { useStores } from "../../../../Hooks/useStores";
import type {
  CustomerStackParamList,
  CustomerTabParamList,
} from "../../../../Types/navigation";
import type { Store } from "../../../../Types/store";

import { HomeHeader } from "../../Components/Header";
import { ProductCard } from "../../Components/ProductCard";
import { StoreCard } from "../../Components/StoreCard";

import {
  BANNERS,
  CATEGORIES,
  type HomeBanner,
  type HomeCategory,
} from "../../Data/data";

import { BANNER_GAP, PRODUCT_GAP, SCREEN_PADDING, styles } from "./styles";

const SEARCH_AREA_HEIGHT = 62;
const BANNER_AUTOPLAY_MS = 3000;

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<CustomerTabParamList, "Home">,
  NativeStackNavigationProp<CustomerStackParamList>
>;

type SectionHeaderProps = {
  title: string;
  inlineLink?: boolean;
  onPressLink?: () => void;
};

function SectionHeader({
  title,
  inlineLink = false,
  onPressLink,
}: SectionHeaderProps) {
  return (
    <View
      style={[
        styles.section_header,
        inlineLink
          ? styles.section_header_inline
          : styles.section_header_spread,
      ]}
    >
      <Text style={styles.section_title}>{title}</Text>

      <Pressable onPress={onPressLink} hitSlop={8} accessibilityRole="link">
        <Text style={styles.section_link}>Ver mais</Text>
      </Pressable>
    </View>
  );
}

type CategoryItemProps = {
  item: HomeCategory;
  selected: boolean;
  onPress: (item: HomeCategory) => void;
};

function CategoryItem({ item, selected, onPress }: CategoryItemProps) {
  return (
    <Pressable
      style={styles.category_item}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <View
        style={[
          styles.category_ring,
          selected && styles.category_ring_selected,
        ]}
      >
        <Image
          source={item.image}
          style={styles.category_image}
          resizeMode="cover"
        />
      </View>

      <Text
        style={[
          styles.category_label,
          selected && styles.category_label_selected,
        ]}
        numberOfLines={1}
      >
        {item.label}
      </Text>
    </Pressable>
  );
}

type PromoBannerProps = {
  item: HomeBanner;
  width: number;
};

function PromoBanner({ item, width }: PromoBannerProps) {
  return (
    <ImageBackground
      source={item.image}
      style={[styles.banner_card, { width, marginRight: BANNER_GAP }]}
      imageStyle={styles.banner_image}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.62)", "rgba(0,0,0,0.25)", "rgba(0,0,0,0)"]}
        locations={[0, 0.55, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.banner_gradient}
      >
        <View style={styles.banner_tag}>
          <Text style={styles.banner_tag_text}>{item.tag}</Text>
        </View>

        <Text style={styles.banner_title}>{item.title}</Text>

        <Pressable style={styles.banner_button} accessibilityRole="button">
          <Text style={styles.banner_button_text}>{item.cta}</Text>

          <Feather name="arrow-right" size={14} color={colors.white} />
        </Pressable>
      </LinearGradient>
    </ImageBackground>
  );
}

type BannerDotsProps = {
  total: number;
  activeIndex: number;
  width: number;
};

// Fica fora dos slides, por cima da lista, para não andar com a imagem
function BannerDots({ total, activeIndex, width }: BannerDotsProps) {
  return (
    <View pointerEvents="none" style={[styles.banner_dots, { width }]}>
      {Array.from({ length: total }, (_, index) => (
        <View
          key={index}
          style={[
            styles.banner_dot,
            index === activeIndex && styles.banner_dot_active,
          ]}
        />
      ))}
    </View>
  );
}

const searchStyles = StyleSheet.create({
  touch_area: {
    height: 48,
    justifyContent: "center",
    position: "relative",
  },

  touch_overlay: {
    ...StyleSheet.absoluteFill,
  },
});

export function Home() {
  const navigation = useNavigation<HomeNavigation>();

  const { width: windowWidth } = useWindowDimensions();

  const {
    products,
    isLoading: isLoadingProducts,
    errorMessage: productsError,
    reload: reloadProducts,
    refresh: refreshProducts,
  } = useProducts();

  const {
    stores,
    loading: isLoadingStores,
    error: storesError,
    reload: reloadStores,
    refresh: refreshStores,
    loadMore: loadMoreStores,
  } = useStores();

  const { cartCount } = useCartCount();

  const {
    selectedAddress,
    loading: isLoadingAddress,
    refresh: refreshAddresses,
  } = useAddresses();

  const { refreshing, onRefresh } = useRefresh(() =>
    Promise.all([refreshStores(), refreshProducts(), refreshAddresses()]),
  );

  const deliveryAddressLabel = selectedAddress
    ? [selectedAddress.neighborhood, selectedAddress.city]
        .filter(Boolean)
        .join(", ")
    : isLoadingAddress
      ? "Carregando..."
      : "Selecione um endereço";

  const [searchVisible, setSearchVisible] = useState(false);

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    CATEGORIES[0].id,
  );

  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerResumeKey, setBannerResumeKey] = useState(0);
  const bannerListRef = useRef<FlatList<HomeBanner>>(null);
  const bannerDraggingRef = useRef(false);

  const [favorites, setFavorites] = useState<Record<number, boolean>>({});

  const contentWidth = windowWidth - SCREEN_PADDING * 2;

  const productWidth = (contentWidth - PRODUCT_GAP) / 2;

  const { onScroll, translateY } = useRevealOnScrollUp();

  function handleOpenSearch() {
    setSearchVisible(true);
  }

  function handleCloseSearch() {
    setSearchVisible(false);
  }

  function handleToggleFavorite(id: number) {
    setFavorites((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  }

  function handleSelectCategory(category: HomeCategory) {
    setSelectedCategoryId(category.id);

    navigation.navigate("Category", {
      categoryId: category.id,
      categoryName: category.label,
    });
  }

  function handleOpenAddresses() {
    navigation.navigate("AddressList");
  }

  function handleOpenProduct(productId: number) {
    setSearchVisible(false);

    navigation.navigate("Product", {
      productId,
    });
  }

  // Cada página = card + espaço; a lista tem essa mesma largura,
  // então o pagingEnabled (inclusive no web) para certinho em cada card
  const bannerPageWidth = contentWidth + BANNER_GAP;

  const handleBannerScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(
        event.nativeEvent.contentOffset.x / bannerPageWidth,
      );

      setBannerIndex((previous) => (previous === index ? previous : index));
    },
    [bannerPageWidth],
  );

  function handleBannerDragStart() {
    bannerDraggingRef.current = true;
  }

  function handleBannerDragEnd() {
    bannerDraggingRef.current = false;
    // Reinicia a contagem mesmo se o usuário voltar para o mesmo banner
    setBannerResumeKey((key) => key + 1);
  }

  // Avança sozinho; a contagem recomeça a cada troca de banner
  useEffect(() => {
    if (BANNERS.length < 2) return;

    const timer = setTimeout(() => {
      if (bannerDraggingRef.current) return;

      const next = (bannerIndex + 1) % BANNERS.length;

      bannerListRef.current?.scrollToOffset({
        offset: next * bannerPageWidth,
        animated: true,
      });
    }, BANNER_AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [bannerIndex, bannerPageWidth, bannerResumeKey]);

  const renderCategory = ({ item }: ListRenderItemInfo<HomeCategory>) => (
    <CategoryItem
      item={item}
      selected={item.id === selectedCategoryId}
      onPress={handleSelectCategory}
    />
  );

  const renderBanner = ({ item }: ListRenderItemInfo<HomeBanner>) => (
    <PromoBanner item={item} width={contentWidth} />
  );

  function handleOpenStore(store: Store) {
    navigation.navigate("StoreProfile", { storeId: store.id, store });
  }

  const renderStore = ({ item }: ListRenderItemInfo<Store>) => (
    <StoreCard store={item} onPress={() => handleOpenStore(item)} />
  );

  return (
    <View style={styles.container}>
      <HomeHeader
        address={deliveryAddressLabel}
        cartCount={cartCount}
        onPressAddress={handleOpenAddresses}
      />

      <View style={styles.body}>
        <Animated.ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scroll_content,
            {
              paddingTop: SEARCH_AREA_HEIGHT,
            },
          ]}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={onScroll}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <AppRefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              progressViewOffset={SEARCH_AREA_HEIGHT}
            />
          }
        >
          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            renderItem={renderCategory}
            extraData={selectedCategoryId}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontal_list}
            contentContainerStyle={styles.category_list_content}
          />

          <View style={styles.banner_section}>
            <FlatList
              ref={bannerListRef}
              data={BANNERS}
              keyExtractor={(item) => item.id}
              renderItem={renderBanner}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              onScroll={handleBannerScroll}
              onScrollBeginDrag={handleBannerDragStart}
              onScrollEndDrag={handleBannerDragEnd}
              onTouchStart={handleBannerDragStart}
              onTouchEnd={handleBannerDragEnd}
              style={[styles.horizontal_list, { width: bannerPageWidth }]}
            />

            <BannerDots
              total={BANNERS.length}
              activeIndex={bannerIndex}
              width={contentWidth}
            />
          </View>

          <SectionHeader title="Lojas perto de você" inlineLink />

          {isLoadingStores ? (
            <View style={styles.stores_feedback}>
              <ActivityIndicator color={colors.primary} />
            </View>
          ) : storesError ? (
            <View style={styles.stores_feedback}>
              <Text
                style={[styles.products_message, styles.products_message_error]}
              >
                {storesError}
              </Text>

              <Pressable
                onPress={reloadStores}
                hitSlop={8}
                accessibilityRole="button"
              >
                <Text style={styles.section_link}>Tentar novamente</Text>
              </Pressable>
            </View>
          ) : stores.length === 0 ? (
            <View style={styles.stores_feedback}>
              <Text style={styles.products_message}>
                Nenhuma loja disponível no momento
              </Text>
            </View>
          ) : (
            <FlatList
              data={stores}
              keyExtractor={(item) => String(item.id)}
              renderItem={renderStore}
              horizontal
              showsHorizontalScrollIndicator={false}
              onEndReached={loadMoreStores}
              onEndReachedThreshold={0.5}
              style={styles.horizontal_list}
              contentContainerStyle={styles.store_list_content}
            />
          )}

          <SectionHeader title="Recomendados para você" />

          {isLoadingProducts ? (
            <View style={styles.products_feedback}>
              <Text style={styles.products_message}>
                Carregando produtos...
              </Text>
            </View>
          ) : null}

          {productsError ? (
            <View style={styles.products_feedback}>
              <Text
                style={[styles.products_message, styles.products_message_error]}
              >
                {productsError}
              </Text>

              <Pressable
                onPress={reloadProducts}
                hitSlop={8}
                accessibilityRole="button"
              >
                <Text style={styles.section_link}>Tentar novamente</Text>
              </Pressable>
            </View>
          ) : null}

          {!isLoadingProducts && !productsError && products.length === 0 ? (
            <View style={styles.products_feedback}>
              <Text style={styles.products_message}>
                Nenhum produto disponível no momento.
              </Text>
            </View>
          ) : null}

          <View style={styles.product_grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                store={product.type}
                price={product.finalPrice}
                oldPrice={product.onSale ? product.price : undefined}
                discount={
                  product.discountPercent > 0
                    ? product.discountPercent
                    : undefined
                }
                image={
                  product.photoUrls[0]
                    ? {
                        uri: product.photoUrls[0],
                      }
                    : undefined
                }
                favorite={!!favorites[product.id]}
                onToggleFavorite={() => handleToggleFavorite(product.id)}
                onPress={() => handleOpenProduct(product.id)}
                style={{
                  width: productWidth,
                }}
              />
            ))}
          </View>
        </Animated.ScrollView>

        <Animated.View
          style={[
            styles.search_area,
            {
              height: SEARCH_AREA_HEIGHT,
              paddingTop: 4,
              paddingBottom: 10,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={searchStyles.touch_area}>
            <SearchBar
              value=""
              onChangeText={handleOpenSearch}
              onPressFilter={handleOpenSearch}
            />

            <Pressable
              style={searchStyles.touch_overlay}
              onPress={handleOpenSearch}
              accessibilityRole="button"
              accessibilityLabel="Abrir pesquisa"
            />
          </View>
        </Animated.View>
      </View>

      <CatalogSearch
        visible={searchVisible}
        products={products}
        onClose={handleCloseSearch}
        onOpenProduct={handleOpenProduct}
      />
    </View>
  );
}
