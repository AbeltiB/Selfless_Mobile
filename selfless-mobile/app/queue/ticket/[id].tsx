import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import { Txt } from '../../../components/ui/Typography';
import { Colors, Spacing } from '../../../constants/theme';

export default function TicketScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <Txt variant="heading1" color={Colors.white} align="center">
          Your Ticket
        </Txt>
        <Txt variant="display" color={Colors.gold} align="center" style={{ marginTop: Spacing.lg }}>
          CB-042
        </Txt>
        <Txt variant="body" color="rgba(255,255,255,0.7)" align="center" style={{ marginTop: Spacing.sm }}>
          Position #4 · ~22 min wait
        </Txt>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.base },
});