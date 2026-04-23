import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Txt } from '../../components/ui/Typography';
import { CATEGORIES } from '../../constants/categories';
import { Colors, Radius, Spacing } from '../../constants/theme';
import { QueueCategory } from '../../types';

interface CategoryFilterProps {
  selected: QueueCategory | null;
  onSelect: (cat: QueueCategory | null) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      <CategoryChip
        label="All"
        icon="✦"
        isSelected={selected === null}
        onPress={() => onSelect(null)}
        bg={Colors.ink}
      />
      {CATEGORIES.map((cat) => (
        <CategoryChip
          key={cat.key}
          label={cat.label}
          isSelected={selected === cat.key}
          onPress={() => onSelect(selected === cat.key ? null : cat.key)}
          bg={cat.color}
          activeBg={cat.bgColor}
        />
      ))}
    </ScrollView>
  );
}

function CategoryChip({
  label,
  icon,
  isSelected,
  onPress,
  bg,
  activeBg,
}: {
  label: string;
  icon?: string;
  isSelected: boolean;
  onPress: () => void;
  bg: string;
  activeBg?: string;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.chip,
        isSelected
          ? { backgroundColor: bg }
          : { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
      ]}
    >
      {icon && (
        <Txt
          variant="captionBold"
          color={isSelected ? Colors.white : Colors.inkSecondary}
          style={{ marginRight: 4 }}
        >
          {icon}
        </Txt>
      )}
      <Txt
        variant="captionBold"
        color={isSelected ? Colors.white : Colors.inkSecondary}
        style={{ letterSpacing: 0.3 }}
      >
        {label.toUpperCase()}
      </Txt>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
});