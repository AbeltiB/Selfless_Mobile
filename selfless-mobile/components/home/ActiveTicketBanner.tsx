import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { ChevronRight, Timer } from 'lucide-react-native';
import { Txt } from '../../components/ui/Typography';
import { Colors, Radius, Spacing } from '../../constants/theme';
import { Ticket } from '../../types';
import { formatWaitTime, formatPosition } from '../../utils/formatters';

interface ActiveTicketBannerProps {
  ticket: Ticket;
  onPress: () => void;
}

export function ActiveTicketBanner({ ticket, onPress }: ActiveTicketBannerProps) {
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1.05, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: pulse.value * 0.8 + 0.2,
  }));

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.92} style={styles.wrapper}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        {/* Decorative geometric pattern */}
        <View style={styles.decor1} />
        <View style={styles.decor2} />

        <View style={styles.left}>
          <View style={styles.statusRow}>
            <Animated.View style={[styles.liveDot, dotStyle]} />
            <Txt variant="captionBold" color="rgba(255,255,255,0.75)" style={{ letterSpacing: 1 }}>
              ACTIVE TICKET
            </Txt>
          </View>
          <Txt variant="heading2" color={Colors.white} style={{ marginTop: 2 }}>
            {ticket.queue.business.name}
          </Txt>
          <View style={styles.infoRow}>
            <Timer size={13} color={Colors.goldLight} />
            <Txt variant="caption" color={Colors.goldLight} style={{ marginLeft: 4 }}>
              {formatWaitTime(ticket.estimatedWaitMinutes)} wait
            </Txt>
          </View>
        </View>

        <View style={styles.right}>
          <Txt variant="captionBold" color="rgba(255,255,255,0.6)" style={{ textAlign: 'center' }}>
            POSITION
          </Txt>
          <Txt
            variant="display"
            color={Colors.gold}
            style={{ textAlign: 'center', lineHeight: 44 }}
          >
            {ticket.position}
          </Txt>
          <ChevronRight size={16} color="rgba(255,255,255,0.5)" />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: Spacing.base,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    minHeight: 110,
  },
  decor1: {
    position: 'absolute',
    top: -30,
    right: 80,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  decor2: {
    position: 'absolute',
    bottom: -20,
    right: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  left: { flex: 1 },
  right: { alignItems: 'center', paddingLeft: Spacing.lg },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.gold,
    marginRight: 6,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
});