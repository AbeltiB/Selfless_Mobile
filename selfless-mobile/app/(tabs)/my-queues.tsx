import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Txt } from '../../components/ui/Typography';
import { Colors, Spacing } from '../../constants/theme';

export default function MyQueuesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Txt variant="heading2" color={Colors.ink}>My Queues</Txt>
        <Txt variant="body" color={Colors.inkSecondary} style={{ marginTop: 4 }}>
          ወረፋዬ
        </Txt>
      </View>
      {/* Active & history tickets go here */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: Colors.border },
});