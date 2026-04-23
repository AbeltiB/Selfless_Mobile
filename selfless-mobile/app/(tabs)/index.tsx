import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Animated as RNAnimated,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Bell, MapPin, ChevronDown } from 'lucide-react-native';

import { Txt } from '@/components/ui/Typography';
import { SearchBar } from '@/components/home/SearchBar';
import { CategoryFilter } from '@/components/home/CategoryFilter';
import { ActiveTicketBanner } from '@/components/home/ActiveTicketBanner';
import { NearbyQueueCard } from '@/components/home/NearbyQueueCard';
import { Colors, Spacing, Shadows } from '@/constants/theme';
import { QueueCategory, Queue, Ticket } from '@/types';

// ─── Mock data (replace with real API calls) ─────────────────────────────────
const MOCK_ACTIVE_TICKET: Ticket = {
  id: 't1',
  ticketNumber: 'CB042',
  queueId: 'q1',
  userId: 'u1',
  position: 4,
  estimatedWaitMinutes: 22,
  status: 'waiting',
  joinedAt: new Date().toISOString(),
  queue: {
    id: 'q1',
    businessId: 'b1',
    name: 'General Banking',
    nameAm: 'አጠቃላይ ባንክ',
    currentServing: 38,
    totalWaiting: 12,
    avgWaitMinutes: 18,
    maxCapacity: 50,
    isActive: true,
    business: {
      id: 'b1',
      name: 'Commercial Bank of Ethiopia',
      nameAm: 'የኢትዮጵያ ንግድ ባንክ',
      category: 'bank',
      address: 'Bole Road, Addis Ababa',
      city: 'Addis Ababa',
      latitude: 9.005401,
      longitude: 38.763611,
      rating: 4.2,
      totalReviews: 1840,
      isVerified: true,
      openHours: '8:30 AM – 5:30 PM',
      isOpen: true,
      distanceMeters: 340,
    },
  },
};

const MOCK_QUEUES: Queue[] = [
  {
    id: 'q2',
    businessId: 'b2',
    name: 'Outpatient Department',
    nameAm: 'ውጭ ህሙማን',
    currentServing: 15,
    totalWaiting: 28,
    avgWaitMinutes: 45,
    maxCapacity: 60,
    isActive: true,
    business: {
      id: 'b2',
      name: 'St. Pauls Hospital',
      nameAm: 'ቅዱስ ጳውሎስ ሆስፒታል',
      category: 'hospital',
      address: 'Swaziland St, Addis Ababa',
      city: 'Addis Ababa',
      latitude: 9.0,
      longitude: 38.75,
      rating: 4.5,
      totalReviews: 2300,
      isVerified: true,
      openHours: '24/7',
      isOpen: true,
      distanceMeters: 1200,
    },
  },
  {
    id: 'q3',
    businessId: 'b3',
    name: 'SIM Registration & Replacement',
    nameAm: 'ሲም ምዝገባ',
    currentServing: 7,
    totalWaiting: 5,
    avgWaitMinutes: 8,
    maxCapacity: 30,
    isActive: true,
    business: {
      id: 'b3',
      name: 'Ethio Telecom',
      nameAm: 'ኢትዮ ቴሌኮም',
      category: 'telecom',
      address: 'Meskel Square, Addis Ababa',
      city: 'Addis Ababa',
      latitude: 9.01,
      longitude: 38.76,
      rating: 3.8,
      totalReviews: 980,
      isVerified: true,
      openHours: '8:00 AM – 6:00 PM',
      isOpen: true,
      distanceMeters: 650,
    },
  },
  {
    id: 'q4',
    businessId: 'b4',
    name: 'Passport & ID Services',
    nameAm: 'ፓስፖርት አገልግሎት',
    currentServing: 82,
    totalWaiting: 41,
    avgWaitMinutes: 110,
    maxCapacity: 80,
    isActive: true,
    business: {
      id: 'b4',
      name: 'Immigration Authority',
      nameAm: 'ኢሚግሬሽን ቢሮ',
      category: 'immigration',
      address: 'CMC Road, Addis Ababa',
      city: 'Addis Ababa',
      latitude: 9.02,
      longitude: 38.80,
      rating: 3.1,
      totalReviews: 560,
      isVerified: true,
      openHours: '8:00 AM – 4:00 PM',
      isOpen: true,
      distanceMeters: 3400,
    },
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<QueueCategory | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new RNAnimated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setRefreshing(false);
  }, []);

  const filteredQueues = MOCK_QUEUES.filter((q) => {
    const matchCat = selectedCategory ? q.business.category === selectedCategory : true;
    const matchSearch = search
      ? q.business.name.toLowerCase().includes(search.toLowerCase()) ||
        q.name.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchCat && matchSearch;
  });

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      {/* Sticky translucent header on scroll */}
      <RNAnimated.View style={[styles.stickyHeader, { opacity: headerOpacity }]}>
        <SafeAreaView edges={['top']} style={{ backgroundColor: Colors.surface }} />
      </RNAnimated.View>

      <RNAnimated.ScrollView
        onScroll={RNAnimated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* ── Green header hero ── */}
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDark]}
          style={styles.hero}
        >
          {/* Decorative circles */}
          <View style={styles.heroDeco1} />
          <View style={styles.heroDeco2} />

          <SafeAreaView edges={['top']}>
            <View style={styles.heroInner}>
              {/* Top bar */}
              <View style={styles.topBar}>
                <TouchableOpacity style={styles.locationBtn} activeOpacity={0.8}>
                  <MapPin size={14} color={Colors.gold} />
                  <Txt variant="label" color={Colors.white} style={{ marginHorizontal: 4 }}>
                    Addis Ababa
                  </Txt>
                  <ChevronDown size={13} color="rgba(255,255,255,0.5)" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.notifBtn} activeOpacity={0.8}>
                  <Bell size={20} color={Colors.white} />
                  <View style={styles.notifDot} />
                </TouchableOpacity>
              </View>

              {/* Greeting */}
              <View style={styles.greetingBlock}>
                <Txt variant="caption" color="rgba(255,255,255,0.6)" style={{ letterSpacing: 1 }}>
                  GOOD MORNING
                </Txt>
                <Txt variant="heading1" color={Colors.white} style={{ marginTop: 2 }}>
                  Skip the Line.
                </Txt>
                <View style={styles.amharicRow}>
                  <View style={styles.goldBar} />
                  <Txt variant="body" color={Colors.gold} style={{ fontFamily: 'PlusJakartaSans_500Medium' }}>
                    ወረፋዎን ያስያዙ
                  </Txt>
                </View>
              </View>

              {/* Search */}
              <View style={styles.searchWrapper}>
                <SearchBar
                  value={search}
                  onChangeText={setSearch}
                  onFilterPress={() => {}}
                />
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>

        {/* ── Active Ticket Banner ── */}
        <View style={styles.sectionGap}>
          <ActiveTicketBanner
            ticket={MOCK_ACTIVE_TICKET}
            onPress={() => router.push(`/queue/ticket/${MOCK_ACTIVE_TICKET.id}`)}
          />
        </View>

        {/* ── Categories ── */}
        <View style={styles.sectionHeader}>
          <Txt variant="heading3" color={Colors.ink}>
            Browse by Service
          </Txt>
        </View>
        <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

        {/* ── Nearby Queues ── */}
        <View style={[styles.sectionHeader, { marginTop: Spacing['2xl'] }]}>
          <Txt variant="heading3" color={Colors.ink}>
            {selectedCategory ? 'Filtered Results' : 'Nearby Queues'}
          </Txt>
          <Txt variant="label" color={Colors.inkTertiary}>
            {filteredQueues.length} found
          </Txt>
        </View>

        {filteredQueues.length === 0 ? (
          <View style={styles.emptyState}>
            <Txt variant="heading2" align="center">
              🔍
            </Txt>
            <Txt variant="body" color={Colors.inkSecondary} align="center" style={{ marginTop: Spacing.sm }}>
              No queues match your search.
            </Txt>
          </View>
        ) : (
          filteredQueues.map((queue) => (
            <NearbyQueueCard
              key={queue.id}
              queue={queue}
              onPress={() => router.push(`/queue/${queue.id}`)}
            />
          ))
        )}
      </RNAnimated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    ...Shadows.sm,
  },
  hero: {
    paddingBottom: Spacing['2xl'],
  },
  heroDeco1: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  heroDeco2: {
    position: 'absolute',
    bottom: 20,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(200,164,53,0.08)',
  },
  heroInner: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gold,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  greetingBlock: {
    marginBottom: Spacing.lg,
  },
  amharicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: Spacing.sm,
  },
  goldBar: {
    width: 3,
    height: 16,
    backgroundColor: Colors.gold,
    borderRadius: 2,
  },
  searchWrapper: {
    marginBottom: -Spacing.sm,
  },
  sectionGap: {
    marginTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    paddingHorizontal: Spacing['2xl'],
  },
});