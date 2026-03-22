import { View, Text } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import DashboardHeader from './sections/DashboardHeader';
import { StatusBar } from 'expo-status-bar';
import ImageUploadCard from './sections/ImageUploadCard';
import ConfirmUpload from './sections/ConfirmUpload';
import { selectedImageType } from './types/selectedImageType';

const Dashboard = () => {
  const [inputImage, setInputImage] = useState<selectedImageType>({ uri: null, base64: null });
  return (
    <SafeAreaView className="flex-1 bg-bg-primary">
      <DashboardHeader />
      <ImageUploadCard inputImage={inputImage} setInputImage={setInputImage} />
      <ConfirmUpload inputImage={inputImage} />
      <StatusBar style="light" />
    </SafeAreaView>
  );
};

export default Dashboard;
