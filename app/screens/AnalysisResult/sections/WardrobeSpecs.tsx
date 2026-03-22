import React from 'react';
import { View, Text } from 'react-native';
import { AnalysisResultType } from 'app/types/analysisResultType';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeInUp,
  FadeOutDown,
  SlideInUp,
} from 'react-native-reanimated';

const AnimatedView = Animated.View;

// Assuming outfitAnalysis is imported or passed as a prop
export const WardrobeSpecs = ({
  outfitAnalysis,
}: {
  outfitAnalysis: AnalysisResultType | null;
}) => {
  if (!outfitAnalysis) return null;
  const clothingItems = outfitAnalysis?.detectedClothing ?? [];

  const topSortedItems = [...clothingItems]?.sort((a, b) => b.confidence - a.confidence);

  return (
    <View className="mt-2">
      {/* Header Section */}
      <View
        className="mb-2 flex-row items-end justify-between px-3">
        <Text className="text-[10px] font-bold uppercase tracking-[3px] text-text-secondary">
          Outfit Breakdown
        </Text>
      </View>

      {/* List Section */}
      <View className="gap-5">
        {topSortedItems.map((item, index) => {
          const percentage = (item.confidence * 100).toFixed(0);

          // const lastIndex = (topSortedItems.length - 1) - index

          return (
            <AnimatedView
              entering={FadeInUp.duration(index * 500)}
              key={index}
              className="relative overflow-hidden rounded-[32px] border border-border-primary bg-bg-secondary p-5">
              {/* Subtle Rank Indicator (01, 02, 03) */}
              <Text className="absolute -bottom-2 -right-2 text-6xl font-bold text-bg-tertiary opacity-20">
                0{index + 1}
              </Text>

              <View className="z-10 flex-row items-start justify-between">
                <View className="flex-1">
                  <View className="flex-row items-center">
                    <Text className="text-lg font-bold capitalize text-text-primary">
                      {item?.type}
                    </Text>
                  </View>
                  <Text className="mt-1 text-xs leading-4 text-text-secondary">
                    {item?.description}
                  </Text>
                </View>

                {/* Percentage Circular Badge style */}
                <View className="h-14 w-14 items-center justify-center rounded-2xl border border-border-primary bg-bg-primary">
                  <Text className="text-sm font-bold text-accent-primary">{percentage}%</Text>
                  <Text className="text-[7px] font-medium uppercase text-text-secondary">
                    Conf.
                  </Text>
                </View>
              </View>

              {/* Attributes Row */}
              <View className="mt-6 flex-row flex-wrap gap-4 border-t border-border-primary/40 pt-4">
                {Object.entries(item?.attributes).map(([key, value], i) => (
                  <View key={i} className="mb-1">
                    <Text className="text-[8px] font-bold uppercase tracking-tighter text-text-secondary">
                      {key}
                    </Text>
                    <Text className="text-[11px] font-medium capitalize text-text-primary">
                      {value}
                    </Text>
                  </View>
                ))}
              </View>
            </AnimatedView>
          );
        })}
      </View>
    </View>
  );
};
