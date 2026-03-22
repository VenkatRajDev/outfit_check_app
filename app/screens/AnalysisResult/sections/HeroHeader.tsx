import { AnalysisResultType } from 'app/types/analysisResultType';
import React from 'react';
import { View, Text, Image } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

const AnimatedText = Animated.Text;
const AnimatedView = Animated.View;

type HeroHeaderType = {
  uri: string | null;
  outfitAnalysis: AnalysisResultType | null;
};

export const HeroHeader = ({ uri, outfitAnalysis }: HeroHeaderType) => {
  if (!outfitAnalysis) return null;

  const title = outfitAnalysis?.styleCategory?.main ?? 'Normal Style';
  const [main, sub = 'Fit'] = title.split(' ');

  const overAllRating = outfitAnalysis.overallRating.score ?? 0;

  return (
    <View className="px-5 pb-10 pt-8">
      <View className="mt-2 flex-row items-end justify-between">
        <View className="flex-row gap-3">
          <View className="h-20 w-20">
            <Image className="h-full w-full rounded-lg" source={uri ? { uri } : undefined} />
          </View>
          <View>
            <AnimatedText
              entering={FadeInUp.duration(800)}
              className="text-4xl font-light text-text-primary">
              {main}
            </AnimatedText>
            {sub ? (
              <AnimatedText
                entering={FadeInUp.duration(500)}
                className="text-4xl font-bold italic text-text-primary">
                {sub}
              </AnimatedText>
            ) : null}
          </View>
        </View>
        <AnimatedView entering={FadeIn.duration(500)} className="items-center justify-center rounded-2xl border border-border-primary bg-surface-glass p-4">
          <Text className="text-2xl font-bold text-accent-primary">{overAllRating}</Text>
          <Text className="text-[8px] uppercase text-text-secondary">Score</Text>
        </AnimatedView>
      </View>
    </View>
  );
};
