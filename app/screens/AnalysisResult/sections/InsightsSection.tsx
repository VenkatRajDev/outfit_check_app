import React from 'react';
import { View, Text } from 'react-native';
import { AnalysisResultType } from 'app/types/analysisResultType';
import Animated, { FadeInUp } from 'react-native-reanimated';

const AnimatedView = Animated.View

export const InsightsSection = ({
  outfitAnalysis,
}: {
  outfitAnalysis: AnalysisResultType | null;
}) => {
  if (!outfitAnalysis) return null;
  return (
    <View className="gap-2">
      <Text className="px-3 text-[10px] font-bold uppercase tracking-[3px] text-text-secondary">
        Style Feedback & Enhancements
      </Text>
      <View className="gap-4">
        <AnimatedView entering={FadeInUp.duration(500)} className="rounded-3xl border border-accent-primary/20 bg-accent-primary/5 p-5">
          <Text className="mb-3 font-bold italic text-accent-primary">Visual Assessment</Text>
          {outfitAnalysis?.visualAssessment.looksGood.map((point, i) => (
            <Text key={i} className="mb-2 text-sm text-text-primary">
              • {point}
            </Text>
          ))}
        </AnimatedView>

        <AnimatedView entering={FadeInUp.duration(700)} className="rounded-3xl border border-border-primary bg-status-neutral/10 p-5">
          <Text className="mb-3 font-bold text-text-primary">Refinement Needed</Text>
          {outfitAnalysis?.improvementTips.map((tip, i) => (
            <View key={i} className="mb-3 flex-row items-start">
              <Text className="mr-2 font-bold text-accent-primary">→</Text>
              <Text className="flex-1 text-xs leading-4 text-text-secondary">{tip}</Text>
            </View>
          ))}
        </AnimatedView>
      </View>
    </View>
  );
};
