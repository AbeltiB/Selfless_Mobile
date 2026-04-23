import { QueueCategory } from '../types';

export interface CategoryMeta {
  key: QueueCategory;
  label: string;
  labelAm: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { key: 'bank', label: 'Bank', labelAm: 'ባንክ', icon: 'landmark', color: '#1A5C38', bgColor: '#EAF2EC' },
  { key: 'hospital', label: 'Hospital', labelAm: 'ሆስፒታል', icon: 'cross', color: '#D64535', bgColor: '#FDECEA' },
  { key: 'government', label: 'Govt', labelAm: 'መንግስት', icon: 'building-2', color: '#1A1A2E', bgColor: '#EEEEF5' },
  { key: 'telecom', label: 'Telecom', labelAm: 'ቴሌኮም', icon: 'signal', color: '#C8A435', bgColor: '#FBF5E0' },
  { key: 'immigration', label: 'Immigration', labelAm: 'ፍቃድ', icon: 'file-badge', color: '#4A6BBA', bgColor: '#EEF0FB' },
  { key: 'pharmacy', label: 'Pharmacy', labelAm: 'ፋርማሲ', icon: 'pill', color: '#2A9D8F', bgColor: '#E8F5F4' },
  { key: 'utility', label: 'Utility', labelAm: 'አገልግሎት', icon: 'zap', color: '#E76F51', bgColor: '#FDEEE9' },
  { key: 'restaurant', label: 'Restaurant', labelAm: 'ምግብ ቤት', icon: 'utensils', color: '#8B5E3C', bgColor: '#F5EDDF' },
];