import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Txt } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Colors, Spacing } from '../../constants/theme';

export default function QueueDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <ArrowLeft size={22} color={Colors.ink} />
      </TouchableOpacity>
      <View style={styles.content}>
        <Txt variant="heading2">Queue #{id}</Txt>
        <Txt variant="body" color={Colors.inkSecondary} style={{ marginTop: 4 }}>
          Queue details & services go here
        </Txt>
        <Button
          label="Join Queue — ወረፋ ያዝ"
          onPress={() => {}}
          variant="primary"
          fullWidth
          style={{ marginTop: Spacing['2xl'] }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  backBtn: { padding: Spacing.base },
  content: { flex: 1, padding: Spacing.base },
});