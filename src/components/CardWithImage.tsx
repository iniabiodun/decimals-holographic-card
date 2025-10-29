import React from 'react';
import { SimpleCard } from './SimpleCard';
import susanaImage from '../assets/Susana-card-dark.png';

export const CardWithImage: React.FC = () => {
  return <SimpleCard imageUrl={susanaImage} />;
};
