import { View, Text, Pressable, Image } from 'react-native';
import React, { useCallback, useState } from 'react';
import Icon from 'app/components/Icon';
import * as ImagePicker from 'expo-image-picker';
import { selectedImageType } from '../types/selectedImageType';

type ImageUploadCardType = {
  inputImage: selectedImageType;
  setInputImage: React.Dispatch<React.SetStateAction<selectedImageType>>;
};

const ImageUploadCard = ({ inputImage, setInputImage }: ImageUploadCardType) => {
  const [cameraPermission, requestCameraPermission] = ImagePicker.useCameraPermissions();
  const [libraryPermission, requestLibraryPermission] = ImagePicker.useMediaLibraryPermissions();

  const pickImage = async () => {
    // check permission
    if (!libraryPermission?.granted) {
      await requestLibraryPermission();
    }

    // lanuch user galary to pick image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
      base64: true,
    });

    // save image in local state
    if (!result.canceled) {
      setInputImage((prev) => ({
        ...prev,
        uri: result?.assets[0]?.uri || null,
        base64: result?.assets[0]?.base64 || null,
      }));
    }
    console.log(`image is picked successfully`);
  };

  const openCamera = async () => {
    // check permission
    if (!cameraPermission?.granted) {
      await requestCameraPermission();
    }

    // lanuch camera
    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
      base64: true,
    });

    // save image local state
    if (!result.canceled) {
      setInputImage((prev) => ({
        ...prev,
        uri: result?.assets[0]?.uri || null,
        base64: result?.assets[0]?.base64 || null,
      }));
    }
    console.log(`image is captured sucessfully`);
  };

  const clearInputImage = () => {
    setInputImage({ uri: null, base64: null });
  };

  return (
    <View className="gap-1 p-5">
      <Text className="text-lg font-medium text-text-primary">Upload your adorable pic</Text>
      <Text className="text-sm font-normal text-text-secondary">
        Make sure your clothes are clearly visible and the photo has good lighting
      </Text>

      <View
        className="mt-3.5 h-80 w-full items-center
        justify-center gap-5 rounded-xl border-2 border-dotted border-white">
        {inputImage.uri || inputImage.base64 ? (
          <View className="items-center gap-7">
            <View className="h-52 w-52">
              <Image
                className="h-full w-full rounded-lg"
                source={inputImage.uri ? { uri: inputImage.uri } : undefined}
                resizeMode="cover"
              />
            </View>

            <Pressable onPress={clearInputImage} className="flex-row items-center gap-1">
              <Icon name="x-circle" color="red" size={15} />
              <Text className="text-sm font-medium text-text-primary">Clear</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View className="items-center gap-5">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-bg-secondary">
                <Icon name="upload" />
              </View>
              <View className="items-center gap-2">
                <Text onPress={pickImage} className="font-medium text-accent-primary">
                  Tap to upload photo
                </Text>
                <Text className="font-normal text-text-secondary">
                  PNG, JPG OR JPEG (max 800x400px)
                </Text>
              </View>
            </View>

            <Text className="text-text-primary">Or</Text>

            <Pressable onPress={openCamera} className="rounded-md bg-accent-primary p-3">
              <Text className="font-medium text-bg-primary">Open camera</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
};

export default ImageUploadCard;
