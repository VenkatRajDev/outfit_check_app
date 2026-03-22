import { View, Text } from 'react-native';
import React from 'react';

const DashboardHeader = () => {
  return (
    <View className="p-5">
      <Text className="text-2xl font-semibold text-text-primary">WearWise</Text>
      <Text className="text-text-secondary">Your non nonjudgmental fasion partner 🫶🏼</Text>
    </View>
  );
};

export default DashboardHeader;
