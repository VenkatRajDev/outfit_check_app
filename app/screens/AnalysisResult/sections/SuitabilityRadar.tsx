import React from 'react';
import { View, Text } from 'react-native';
import { AnalysisResultType } from 'app/types/analysisResultType';
import Animated, { FadeInDown, FadeInLeft, FadeInRight } from 'react-native-reanimated';

const AnimatedView = Animated.View;

export const SuitabilityRadar = ({
  outfitAnalysis,
}: {
  outfitAnalysis: AnalysisResultType | null;
}) => {
  if (!outfitAnalysis) return null;

  const scores = outfitAnalysis?.suitabilityScores ?? {};
  return (
    <View className="gap-2">
      <Text className="px-3 text-[10px] font-bold uppercase tracking-[3px] text-text-secondary">
        Style Compatibility
      </Text>
      <View className="flex-row flex-wrap justify-between">
        <AnimatedView
          entering={FadeInLeft.duration(500)}
          className="mb-4 w-[48%] rounded-[32px] bg-bg-tertiary p-5">
          <Text className="mb-3 text-[10px] font-bold uppercase text-text-secondary">
            Context Match
          </Text>
          {Object.entries(scores)
            .slice(0, 4)
            .map(([key, val], i) => (
              <View key={i} className="mb-2">
                <View className="mb-1 flex-row justify-between">
                  <Text className="text-[10px] capitalize text-text-primary">{key}</Text>
                  <Text className="text-[10px] font-bold text-accent-primary">{val}/10</Text>
                </View>
                <View className="h-1 overflow-hidden rounded-full bg-bg-primary">
                  <View className="h-full bg-accent-primary" style={{ width: `${val * 10}%` }} />
                </View>
              </View>
            ))}
        </AnimatedView>

        <View className="w-[48%] gap-4">
          <AnimatedView
            entering={FadeInRight.duration(500)}
            className="flex-1 justify-center rounded-[28px] border border-border-primary bg-surface-glass p-5">
            <Text className="text-[10px] font-bold uppercase text-text-secondary">
              Recommended Age
            </Text>
            <Text className="mt-1 text-xl font-bold text-text-primary">
              {outfitAnalysis?.ageSuitability.recommendedAgeRange}
            </Text>
            <Text className="text-[10px] italic text-status-neutral">
              {outfitAnalysis?.ageSuitability.versatility}
            </Text>
          </AnimatedView>
          <AnimatedView
            entering={FadeInDown.duration(500)}
            className="rounded-[28px] border border-border-primary bg-bg-secondary p-5">
            <Text className="mb-2 text-[10px] font-bold uppercase text-text-secondary">
              Primary Palette
            </Text>
            <View className="flex-row gap-2">
              {outfitAnalysis?.detectedColors.palette.map((color, i) => (
                <View
                  key={i}
                  style={{ backgroundColor: color }}
                  className="h-6 w-6 rounded-full border border-border-primary"
                />
              ))}
            </View>
          </AnimatedView>
        </View>
      </View>
    </View>
  );
};
