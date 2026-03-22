import React, { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootNavigationType } from 'app/navigation/types/RootNavigationType';
import { API_CONFIG } from 'app/api/apiConfig';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeroHeader } from './sections/HeroHeader';
import { WardrobeSpecs } from './sections/WardrobeSpecs';
import { SuitabilityRadar } from './sections/SuitabilityRadar';
import { InsightsSection } from './sections/InsightsSection';
import { SuggestionsFooter } from './sections/SuggestionsFooter';
import { AnalysisResultType } from 'app/types/analysisResultType';
import { SuggestedProductType } from 'app/types/suggestedProductType';
import { HorizontalProductList } from './sections/HorizontalProductList';
import { CountdownLoader } from 'app/components/CountDownLoader';

type analysisResultScreenPropType = NativeStackScreenProps<RootNavigationType, 'analysisResult'>;

const AnalysisResultScreen = ({ route }: analysisResultScreenPropType) => {
  const { uri, base64 } = route.params;
  const [outfitAnalysis, setOutfitAnalysis] = useState<AnalysisResultType>();
  const [suggestedProduct, setSuggestedProduct] =
    useState<{ query: string; products: SuggestedProductType[] }[]>();

  const [outfitAnalysisLoading, setOutfitAnalysisLoading] = useState(false);
  const [suggestedProductLoading, setSuggestedProductLoading] = useState(false);

  console.log(`final requested output`);
  console.log(outfitAnalysis);
  console.log(suggestedProduct);

  useEffect(() => {
    const fetchAnalysisResult = async () => {
      const raw = JSON.stringify({
        user_app_id: {
          user_id: API_CONFIG.USER_ID,
          app_id: API_CONFIG.APP_ID,
        },
        inputs: [
          {
            data: {
              image: {
                base64: base64,
              },
              text: {
                raw: API_CONFIG.PROMPT,
              },
            },
          },
        ],
      });

      const requestOptions = {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Key ' + process.env.EXPO_PUBLIC_PAT,
        },
        body: raw,
      };

      setOutfitAnalysisLoading(true);
      try {
        console.log(`api is begin`);
        const response = await fetch(
          'https://api.clarifai.com/v2/models/' +
            API_CONFIG.MODAL_ID +
            '/versions/' +
            API_CONFIG.MODAL_VERSION_ID +
            '/outputs',
          requestOptions
        );

        if (response.ok) {
          const actual_data = await response.json();

          const rawText = actual_data?.outputs?.[0]?.data?.text?.raw;

          // 🔥 clean JSON
          const cleaned = rawText
            ?.slice(rawText.indexOf('{'), rawText.lastIndexOf('}') + 1)
            .replace(/,\s*}/g, '}')
            .replace(/,\s*]/g, ']');

          // ❗ direct parse (outer try/catch handle pannum)
          const parsedData = JSON.parse(cleaned);

          console.log('✅ FINAL DATA:', parsedData);

          setOutfitAnalysis(parsedData);
        }

        console.log(`api is end`);
      } catch (error) {
        console.log(`error happen`);
        console.log(error);
        setOutfitAnalysisLoading(false);
      } finally {
        setOutfitAnalysisLoading(false);
      }
    };
    fetchAnalysisResult();
  }, [base64]);

  useEffect(() => {
    const queries = Object.values(outfitAnalysis?.matchingSuggestions ?? {})
      .map((arr) => arr[0])
      .filter(Boolean);

    const fetchProducts = async () => {
      const results: { query: string; products: SuggestedProductType[] }[] = [];

      setSuggestedProductLoading(true);
      for (const query of queries) {
        try {
          const res = await fetch(
            `https://real-time-amazon-data.p.rapidapi.com/search?query=${encodeURIComponent(query)}&country=IN`,
            {
              headers: {
                'X-RapidAPI-Key': process.env.EXPO_PUBLIC_AMAZON_API_KEY,
                'X-RapidAPI-Host': 'real-time-amazon-data.p.rapidapi.com',
                'Content-Type': 'application/json',
              },
            }
          );

          const data = await res.json();

          const top3 = data?.data?.products?.slice(0, 3) || [];

          results.push({
            query,
            products: top3,
          });
        } catch (error) {
          console.error(`Error fetching for ${query}:`, error);
          setSuggestedProductLoading(false);

          // still push empty so structure stays consistent
          results.push({
            query,
            products: [],
          });
        } finally {
          setSuggestedProductLoading(false);
        }
      }

      setSuggestedProduct(results);
      console.log('see if we have porper data for product fetching');
      console.log(JSON.stringify(results, null, 2));
    };

    fetchProducts();
  }, [outfitAnalysis]);

  return outfitAnalysisLoading || suggestedProductLoading ? (
    <CountdownLoader />
  ) : (
    <SafeAreaView className="flex-1 bg-bg-primary">
      <HeroHeader uri={uri} outfitAnalysis={outfitAnalysis ?? null} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}>
        {/* 1. Category & Overall Score */}

        <View className="gap-5 px-4">
          {/* 2. Detailed Clothing Breakdown (Attributes & Confidence) */}
          <WardrobeSpecs outfitAnalysis={outfitAnalysis ?? null} />

          {/* 3. Occasion Scores & Age Suitability */}
          <SuitabilityRadar outfitAnalysis={outfitAnalysis ?? null} />

          {/* 4. Visual Assessment & Tips */}
          <InsightsSection outfitAnalysis={outfitAnalysis ?? null} />

          {/* 5. Matching Items (Shoes, Belts, Accessories) */}
          <SuggestionsFooter outfitAnalysis={outfitAnalysis ?? null} />
        </View>

        <HorizontalProductList suggestedProduct={suggestedProduct ?? null} />

        <Text className="mt-5 text-center text-[10px] uppercase tracking-widest text-text-secondary">
          Analyzed by {outfitAnalysis?.metadata.aiModel} • 2024
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AnalysisResultScreen;
