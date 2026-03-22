import 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from 'app/screens/dashboard/Dashboard';
import { RootNavigationType } from './types/RootNavigationType';
import AnalysisResultScreen from 'app/screens/AnalysisResult/AnalysisResultScreen';

const ROOT_STACK = createNativeStackNavigator<RootNavigationType>();

const RootNavigation = () => {
  return (
    <ROOT_STACK.Navigator screenOptions={{ headerShown: false }}>
      <ROOT_STACK.Screen name="dashboard" component={Dashboard} />
      <ROOT_STACK.Screen name="analysisResult" component={AnalysisResultScreen} />
    </ROOT_STACK.Navigator>
  );
};

export default RootNavigation;
