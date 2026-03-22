import { View, Text, Pressable } from 'react-native';
import React from 'react';
import { selectedImageType } from '../types/selectedImageType';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootNavigationType } from 'app/navigation/types/RootNavigationType';
import { useNavigation } from '@react-navigation/native';

type confirmUploadType = {
  inputImage: selectedImageType;
};

type useNavigationType = NativeStackNavigationProp<RootNavigationType, 'dashboard'>;

const ConfirmUpload = ({ inputImage }: confirmUploadType) => {
  const navigation = useNavigation<useNavigationType>();

  return (
    <View className="p-5">
      <Pressable
        onPress={() => navigation.navigate('analysisResult', inputImage)}
        style={{ opacity: !inputImage.uri && !inputImage.base64 ? 0.75 : 1 }}
        disabled={!inputImage.uri && !inputImage.base64}
        className="items-center rounded-md bg-accent-primary p-2.5 ">
        <Text className="text-lg font-medium text-bg-primary">Process</Text>
      </Pressable>
    </View>
  );
};

export default ConfirmUpload;
