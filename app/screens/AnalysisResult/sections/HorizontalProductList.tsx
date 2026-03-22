import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SuggestedProductType } from 'app/types/suggestedProductType';
import * as Linking from 'expo-linking';
import Animated, {
  useSharedValue,
  useAnimatedRef,
  useDerivedValue,
  scrollTo,
  withTiming,
  Easing,
  withRepeat,
  cancelAnimation,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.45;
const SPACING = 16;
const ITEM_SIZE = CARD_WIDTH + SPACING;

type ProductCardType = {
  item: SuggestedProductType;
};

const ProductCard = ({ item }: ProductCardType) => {
  const shortTitle =
    (item.product_title?.length ?? 0) > 40
      ? `${item.product_title?.substring(0, 37)}...`
      : item.product_title;

  const handlePress = async () => {
    const url = item.product_url ?? '';
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className="mr-4 overflow-hidden rounded-2xl border border-border-primary bg-bg-secondary"
      style={{ width: CARD_WIDTH }}>
      <View className="bg-white p-2">
        <Image source={{ uri: item.product_photo }} className="h-32 w-full" resizeMode="contain" />
      </View>
      <View className="p-3">
        <Text numberOfLines={2} className="mb-2 text-sm font-medium leading-5 text-text-primary">
          {shortTitle}
        </Text>
        <View className="mt-auto flex-row items-center justify-between">
          <Text className="text-base font-bold text-accent-primary">
            {item.product_price || 'N/A'}
          </Text>
          {item.is_prime && (
            <View className="rounded-md bg-bg-tertiary px-2 py-0.5">
              <Text className="text-[10px] font-bold text-text-secondary">PRIME</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

type HorizontalProductListType = {
  suggestedProduct: { query: string; products: SuggestedProductType[] }[] | null;
};

export const HorizontalProductList = ({ suggestedProduct }: HorizontalProductListType) => {
  if (!suggestedProduct) return null;

  const original = suggestedProduct?.flatMap((item: any) => item.products) || [];
  // Triple the data to ensure seamless looping in both directions
  const data = [...original, ...original, ...original];
  const TOTAL_WIDTH = original.length * ITEM_SIZE;

  const ref = useAnimatedRef<Animated.FlatList<any>>();
  const scrollX = useSharedValue(TOTAL_WIDTH);
  const isInteracting = useSharedValue(false);

  // Function to start the animation
  const startAnimation = () => {
    'worklet';
    // We animate from current position to current + one full set of items
    scrollX.value = withRepeat(
      withTiming(scrollX.value + TOTAL_WIDTH, {
        duration: original.length * 2500, // Adjust for scroll speed
        easing: Easing.linear,
      }),
      -1,
      false
    );
  };

  useEffect(() => {
    startAnimation();
    return () => cancelAnimation(scrollX);
  }, [original.length]);

  // Handle manual interaction and seamless wrapping
  useDerivedValue(() => {
    // 1. Apply the scroll to the list
    scrollTo(ref, scrollX.value, 0, false);

    // 2. Seamless Loop logic:
    // If we scroll past the second set, jump back to the first set invisibly
    if (scrollX.value >= TOTAL_WIDTH * 2) {
      scrollX.value = scrollX.value - TOTAL_WIDTH;
    } else if (scrollX.value <= ITEM_SIZE) {
      // If user scrolls backwards manually
      scrollX.value = scrollX.value + TOTAL_WIDTH;
    }
  });

  const onTouchStart = () => {
    isInteracting.value = true;
    cancelAnimation(scrollX);
  };

  const onTouchEnd = () => {
    isInteracting.value = false;
    // Restart animation after a small delay once user lets go
    startAnimation();
  };

  return (
    <View className="my-5 gap-1">
      <View className="gap-1 px-5">
        <Text className="text-[10px] font-bold uppercase tracking-[3px] text-text-secondary">
          Suggested Products
        </Text>
        <Text className="text-xs text-text-secondary">
          Click a card to view the product on Amazon
        </Text>
      </View>

      <AnimatedFlatList
        ref={ref}
        data={data}
        renderItem={({ item }: any) => <ProductCard item={item} />}
        keyExtractor={(_, index) => `product-${index}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}
        // --- TOUCH DETECTION ---
        onScrollBeginDrag={onTouchStart}
        onScrollEndDrag={onTouchEnd}
        onMomentumScrollEnd={onTouchEnd}
      />
    </View>
  );
};
