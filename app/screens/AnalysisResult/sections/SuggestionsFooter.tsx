import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AnalysisResultType } from 'app/types/analysisResultType';

export const SuggestionsFooter = ({
  outfitAnalysis,
}: {
  outfitAnalysis: AnalysisResultType | null;
}) => {
  if (!outfitAnalysis) return null;
  const suggestions = outfitAnalysis?.matchingSuggestions;
  return (
    <View className="rounded-[40px] border border-border-primary bg-bg-secondary p-6">
      <Text className="mb-5 text-lg font-bold text-text-primary">Complete the Look</Text>

      <View className="gap-6">
        {Object.entries(suggestions ?? {}).map(([category, items], index) => (
          <View key={index}>
            <Text className="mb-3 text-[10px] uppercase tracking-widest text-text-secondary">
              {category}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {items?.map((item, i) => (
                <View
                  key={i}
                  className="mr-3 rounded-2xl border border-border-primary bg-bg-tertiary px-5 py-3">
                  <Text className="text-xs font-medium text-accent-secondary">{item}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        ))}
      </View>
    </View>
  );
};
