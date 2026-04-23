import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Clock, Users, MapPin, Star } from 'lucide-react-native';
import { Txt } from '../../components/ui/Typography';
import { Badge } from '../../components/ui/Badge';
import { Colors, Radius, Spacing, Shadows } from '../../constants/theme';
import { Queue } from '../../types';
import { formatWaitTime, formatDistance } from '../../utils/formatters';
import { CATEGORIES } from '../../constants/categories';

interface NearbyQueueCardProps {
  queue: Queue;
  onPress: () => void;
}

export function NearbyQueueCard({ queue, onPress }: NearbyQueueCardProps) {
  const cat = CATEGORIES.find((c) => c.key === queue.business.category);
  const occupancyRatio = queue.totalWaiting / queue.maxCapacity;
  const isBusy = occupancyRatio > 0.7;
  const isModerate = occupancyRatio > 0.4 && !isBusy;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.88} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.logoContainer, { backgroundColor: cat?.bgColor ?? Colors.borderLight }]}>
          <Txt variant="heading2" align="center">
            {queue.business.name.charAt(0)}
          </Txt>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Txt variant="heading3" color={Colors.ink} numberOfLines={1} style={{ flex: 1 }}>
              {queue.business.name}
            </Txt>
            {queue.business.isVerified && (
              <Badge label="✓ Verified" variant="primary" size="sm" style={{ marginLeft: 6 }} />
            )}
          </View>
          <View style={styles.metaRow}>
            <Star size={11} color={Colors.gold} fill={Colors.gold} />
            <Txt variant="caption" color={Colors.inkSecondary} style={{ marginLeft: 3 }}>
              {queue.business.rating.toFixed(1)}
            </Txt>
            {queue.business.distanceMeters !== undefined && (
              <>
                <View style={styles.dot} />
                <MapPin size={11} color={Colors.inkTertiary} />
                <Txt variant="caption" color={Colors.inkSecondary} style={{ marginLeft: 2 }}>
                  {formatDistance(queue.business.distanceMeters)}
                </Txt>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Queue name */}
      <Txt variant="label" color={Colors.inkSecondary} style={{ marginBottom: Spacing.sm }}>
        {queue.name}
      </Txt>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Clock size={14} color={Colors.primary} />
          <Txt variant="label" color={Colors.ink} style={{ marginLeft: 5 }}>
            {formatWaitTime(queue.avgWaitMinutes)}
          </Txt>
          <Txt variant="caption" color={Colors.inkTertiary} style={{ marginLeft: 2 }}>
            wait
          </Txt>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Users size={14} color={Colors.primary} />
          <Txt variant="label" color={Colors.ink} style={{ marginLeft: 5 }}>
            {queue.totalWaiting}
          </Txt>
          <Txt variant="caption" color={Colors.inkTertiary} style={{ marginLeft: 2 }}>
            waiting
          </Txt>
        </View>
        <View style={styles.statDivider} />
        <Badge
          label={isBusy ? 'Busy' : isModerate ? 'Moderate' : 'Available'}
          variant={isBusy ? 'red' : isModerate ? 'gold' : 'success'}
          size="sm"
        />
      </View>

      {/* Occupancy bar */}
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            {
              width: `${Math.min(occupancyRatio * 100, 100)}%` as `${number}%`,
              backgroundColor: isBusy ? Colors.red : isModerate ? Colors.gold : Colors.primary,
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.sm,
    ...Shadows.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  logoContainer: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.inkTertiary,
    marginHorizontal: 5,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  stat: { flexDirection: 'row', alignItems: 'center' },
  statDivider: {
    width: 1,
    height: 14,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.sm,
  },
  barTrack: {
    height: 3,
    backgroundColor: Colors.borderLight,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
});