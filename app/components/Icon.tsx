import { View, Text } from 'react-native';
import React from 'react';
import { Feather } from '@expo/vector-icons';

type IconNameType = keyof typeof Feather.glyphMap;

type IconType = {
  name: IconNameType;
  size?: number;
  color?: string;
};

const Icon = ({ name, size = 20, color = 'white' }: IconType) => {
  return <Feather name={name} size={size} color={color} />;
};

export default Icon;
