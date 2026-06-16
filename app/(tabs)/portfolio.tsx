import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { ComponentProps, useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Linking,
  ListRenderItemInfo,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


type IoniconsName = ComponentProps<typeof Ionicons>['name'];
type FM = Record<string, TextStyle>;

interface SkillItem {
  label: string;
  icon: IoniconsName;
}
interface SkillCategory {
  category: string;
  items: SkillItem[];
}
interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  icon: IoniconsName;
  url: string;
}
interface ContactItem {
  id: string;
  icon: IoniconsName;
  label: string;
  value: string;
  url: string;
}

const C = {
  pageBg:    '#F2ECE6',   
  surface:   '#FFFFFF',   
  aboutBg:   '#9E8C7C',   
  accent:    '#8A7767',  
  accentSoft:'#C4B8AD',   
  dark:      '#2A1E14',   
  body:      '#6B5C4E',   
  onDark:    '#FFFFFF',   
  onDarkSub: 'rgba(255,255,255,0.80)',
  border:    '#DDD6CE',   
  tag:       '#EDE6DE',   
  overlay:   'rgba(0,0,0,0.40)',
  dot:       '#C4B8AD',
} as const;


const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend / Web Development',
    items: [
      { label: 'React',        icon: 'logo-react' },
      { label: 'TypeScript',   icon: 'code-slash-outline' },
      { label: 'JavaScript',   icon: 'logo-javascript' },
      { label: 'HTML / CSS',   icon: 'logo-html5' },
      { label: 'Vue.js',       icon: 'layers-outline' },
      { label: 'Tailwind CSS', icon: 'color-palette-outline' },
      { label: 'Vite',         icon: 'flash-outline' },
    ],
  },
  {
    category: 'Mobile Development',
    items: [
      { label: 'React Native', icon: 'logo-react' },
      { label: 'Expo',         icon: 'planet-outline' },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { label: 'Node.js',   icon: 'logo-nodejs' },
      { label: 'PHP',       icon: 'terminal-outline' },
      { label: 'Java',      icon: 'cafe-outline' },
      { label: 'Python',    icon: 'code-outline' },
      { label: 'C++',       icon: 'code-slash-outline' },
      { label: 'REST APIs', icon: 'globe-outline' },
    ],
  },
  {
    category: 'Databases / Data Layer',
    items: [
      { label: 'MySQL',  icon: 'server-outline' },
      { label: 'SQLite', icon: 'save-outline' },
    ],
  },
  {
    category: 'Version Control / Collaboration',
    items: [
      { label: 'Git',    icon: 'git-branch-outline' },
      { label: 'GitHub', icon: 'logo-github' },
    ],
  },
  {
    category: 'UI / UX Design',
    items: [{ label: 'Figma', icon: 'brush-outline' }],
  },
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'SKILLHIVE',
    description:
      'Internship & employment platform that connects students with opportunities based on their skills and qualifications.',
    tags: ['PHP', 'Web'],
    icon: 'briefcase-outline',
    url: 'https://github.com/kristine9030/SKILLHIVE',
  },
  {
    id: 2,
    title: 'RACO',
    description:
      'A web-based data cleaning and transformation tool for structured datasets.',
    tags: ['JavaScript', 'Web'],
    icon: 'filter-outline',
    url: 'https://github.com/kristine9030/RACO',
  },
  {
    id: 3,
    title: 'Agrivet-MS',
    description:
      'Agrivet management system for veterinary clinic operations and record keeping.',
    tags: ['Java', 'MySQL'],
    icon: 'leaf-outline',
    url: 'https://github.com/kristine9030/Agrivet-MS',
  },
  {
    id: 4,
    title: 'BIS',
    description:
      'Barangay Information System — digital management of barangay residents and records.',
    tags: ['Java'],
    icon: 'business-outline',
    url: 'https://github.com/kristine9030/BIS',
  },
  {
    id: 5,
    title: 'DIS',
    description:
      'Dormitory Information System for managing tenants, rooms, and billing.',
    tags: ['Java'],
    icon: 'home-outline',
    url: 'https://github.com/kristine9030/DIS',
  },
  {
    id: 6,
    title: 'Auto-Parts Sales System',
    description:
      'Sales and inventory management system for an auto-parts store.',
    tags: ['Java'],
    icon: 'car-outline',
    url: 'https://github.com/kristine9030/2102_APS_2425',
  },
];

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: number;
}

const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: 'IT Specialist: Databases',
    issuer: 'CertNexus · Certiport',
    date: 'May 14, 2025',
    image: require('@/assets/images/cert_it_databases.png'),
  },
  {
    id: 2,
    title: 'IT Specialist: Device Config & Management',
    issuer: 'CertNexus · Certiport',
    date: 'Dec 15, 2025',
    image: require('@/assets/images/cert_device_config.png'),
  },
  {
    id: 3,
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'May 16, 2025',
    image: require('@/assets/images/cert_data_analytics.png'),
  },
  {
    id: 4,
    title: 'CCNA: Switching, Routing & Wireless',
    issuer: 'Cisco Networking Academy',
    date: 'Jul 15, 2025',
    image: require('@/assets/images/cert_ccna.png'),
  },
  {
    id: 5,
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco Networking Academy',
    date: 'Oct 25, 2025',
    image: require('@/assets/images/cert_apply_ai.png'),
  },
  {
    id: 6,
    title: 'Introduction to Packet Tracer',
    issuer: 'Cisco Networking Academy',
    date: 'Sep 03, 2024',
    image: require('@/assets/images/cert_packet_tracer.png'),
  },
];

const CONTACTS: ContactItem[] = [
  {
    id: 'phone',
    icon: 'call-outline',
    label: 'Phone',
    value: '0967-397-5425',
    url: 'tel:09673975425',
  },
  {
    id: 'email',
    icon: 'mail-outline',
    label: 'Email',
    value: 'detorreskristine58@gmail.com',
    url: 'mailto:detorreskristine58@gmail.com',
  },
  {
    id: 'github',
    icon: 'logo-github',
    label: 'GitHub',
    value: 'github.com/kristine9030',
    url: 'https://github.com/kristine9030',
  },
  {
    id: 'linkedin',
    icon: 'logo-linkedin',
    label: 'LinkedIn',
    value: 'Kristine De Torres',
    url: 'https://www.linkedin.com/in/kristine-de-torres-9a0346240/',
  },
  {
    id: 'facebook',
    icon: 'logo-facebook',
    label: 'Facebook',
    value: 'Kristine P. De Torres',
    url: 'https://www.facebook.com/share/17MaGY9WXN/?mibextid=wwXIfr',
  },
];


function SectionHeader({
  title,
  fm,
  light = false,
}: {
  title: string;
  fm: FM;
  light?: boolean;
}): React.JSX.Element {
  return (
    <View style={sh.row}>
      <Text style={[sh.text, fm.semiBold, light && sh.textLight]}>{title}</Text>
    </View>
  );
}

const sh = StyleSheet.create({
  row:         { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  diamond:     { width: 10, height: 10, backgroundColor: C.accent, borderRadius: 3, transform: [{ rotate: '45deg' }] },
  diamondLight:{ backgroundColor: 'rgba(255,255,255,0.70)' },
  text:        { fontSize: 12, letterSpacing: 2.5, color: C.dark },
  textLight:   { color: C.onDark },
});


export default function PortfolioScreen(): React.JSX.Element {
  const { width } = useWindowDimensions();
  const isTablet  = width >= 768;
  const hPad      = isTablet ? 40 : 22;
  const photoSize = Math.min(width * 0.40, 165);

  const [modalVisible, setModalVisible]     = useState<boolean>(false);
  const [certIndex, setCertIndex]           = useState<number>(0);
  const [selectedCert, setSelectedCert]     = useState<Certification | null>(null);

  const certCardWidth = width - hPad * 2 - 28;

  const onViewRef = useRef(
    ({ viewableItems }: { viewableItems: { index: number | null }[] }) => {
      if (viewableItems[0]?.index != null) setCertIndex(viewableItems[0].index);
    },
  );
  const viewConfig = useRef({ itemVisiblePercentThreshold: 50 });

  const openURL = (url: string): void => {
    Linking.openURL(url).catch(() => undefined);
  };

  const fm: FM = {
    regular:   {},
    semiBold:  { fontWeight: '600' as const },
    bold:      { fontWeight: '700' as const },
    extraBold: { fontWeight: '800' as const },
  };

  const renderCert = useCallback(
    ({ item }: ListRenderItemInfo<Certification>) => (
      <TouchableOpacity
        style={[styles.certCard, { width: certCardWidth }]}
        activeOpacity={0.88}
        onPress={() => setSelectedCert(item)}
      >
        <Image
          source={item.image}
          style={[styles.certImage, { width: certCardWidth }]}
          resizeMode="cover"
        />
        <View style={styles.certInfo}>
          <Text style={[styles.certTitle, fm.bold]} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={[styles.certIssuer, fm.regular]} numberOfLines={1}>
            {item.issuer}
          </Text>
          <View style={styles.certDateRow}>
            <Ionicons name="calendar-outline" size={11} color={C.accent} />
            <Text style={[styles.certDate, fm.semiBold]}>{item.date}</Text>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [certCardWidth, fm],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />

      {/* ── Cert Full-View Modal ── */}
      <Modal
        visible={selectedCert !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedCert(null)}
      >
        <Pressable style={styles.certOverlay} onPress={() => setSelectedCert(null)}>
          {selectedCert && (
            <Image
              source={selectedCert.image}
              style={styles.certFullImage}
              resizeMode="contain"
            />
          )}
          <TouchableOpacity
            style={styles.certCloseBtn}
            onPress={() => setSelectedCert(null)}
          >
            <Ionicons name="close" size={20} color="#fff" />
          </TouchableOpacity>
        </Pressable>
      </Modal>

      {/* ── Contact Modal ── */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
          <Pressable style={styles.modalSheet} onPress={() => undefined}>
            <View style={styles.sheetHandle} />
            <Text style={[styles.sheetTitle, fm.bold]}>Get in Touch</Text>
            <Text style={[styles.sheetSub, fm.regular]}>
              Tap any channel to reach out.
            </Text>

            {CONTACTS.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.contactRow,
                  idx === CONTACTS.length - 1 && styles.contactRowLast,
                ]}
                activeOpacity={0.7}
                onPress={() => openURL(item.url)}
              >
                <View style={styles.contactIcon}>
                  <Ionicons name={item.icon} size={20} color={C.accent} />
                </View>
                <View style={styles.contactText}>
                  <Text style={[styles.contactLabel, fm.regular]}>{item.label}</Text>
                  <Text style={[styles.contactValue, fm.semiBold]} numberOfLines={1}>
                    {item.value}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={C.body} style={{ opacity: 0.4 }} />
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.closeBtn}
              activeOpacity={0.85}
              onPress={() => setModalVisible(false)}
            >
              <Text style={[styles.closeBtnText, fm.semiBold]}>Close</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>


{/* ── Scroll ── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* ════════════ HERO ════════════ */}
        <View style={[styles.hero, { paddingHorizontal: hPad }]}>

          {/* Left column */}
          <View style={styles.heroLeft}>
            <Text style={[styles.greeting, fm.regular]}>{"Hello, I'm"}</Text>
            <Text style={[styles.heroName, fm.extraBold]}>
              {'Kristine P.\nDe Torres'}
            </Text>
            <Text style={[styles.heroRole, fm.semiBold]}>SOFTWARE ENGINEER</Text>
            {/* Meta info */}
            <View style={styles.metaCol}>
              <View style={styles.metaRow}>
                <Ionicons name="location-outline" size={13} color={C.body} />
                <Text style={[styles.metaText, fm.regular]}>Nasugbu, Batangas, Philippines</Text>
              </View>
              <View style={styles.metaRow}>
                <Ionicons name="school-outline" size={13} color={C.body} />
                <Text style={[styles.metaText, fm.regular]}>BatStateU – ARASOF Nasugbu</Text>
              </View>
              <View style={styles.metaRow}>
                <Ionicons name="bar-chart-outline" size={13} color={C.body} />
                <Text style={[styles.metaText, fm.regular]}>BS IT · Business Analytics</Text>
              </View>
            </View>

            {/* ── Filled Contact Me button ── */}
            <TouchableOpacity
              style={styles.heroBtn}
              activeOpacity={0.82}
              onPress={() => setModalVisible(true)}
            >
              <Ionicons name="mail-outline" size={14} color={C.onDark} />
              <Text style={[styles.heroBtnText, fm.semiBold]}>CONTACT ME</Text>
            </TouchableOpacity>
          </View>

          {/* Right column — photo + decorative dots */}
          <View style={[styles.heroRight, { width: photoSize + 10 }]}>
            <View
              style={[
                styles.dotsGrid,
                { width: photoSize * 0.6, height: photoSize * 0.5 },
              ]}
            >
              {Array.from({ length: 40 }).map((_, i) => (
                <View key={i} style={styles.dot} />
              ))}
            </View>
            <Image
              source={require('@/assets/images/PICTURE.png')}
              style={[
                styles.heroAvatar,
                {
                  width: photoSize,
                  height: photoSize,
                  borderRadius: photoSize / 2,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.sectionDivider} />

        {/* ════════════ ABOUT ME ════════════ */}
        <View style={styles.aboutSection}>
          <View style={styles.aboutContent}>
            <Text style={[styles.aboutTitle, fm.extraBold]}>ABOUT ME</Text>
            <Text style={[styles.aboutSubtitle, fm.semiBold]}>
              KRISTINE DE TORRES — SOFTWARE ENGINEER
            </Text>
            <Text style={[styles.aboutText, fm.regular]}>
              A dedicated IT student specializing in Business Analytics at
              BatStateU – ARASOF-Nasugbu. Experienced in web and mobile
              development, machine learning, data analytics, and project
              management. Passionate about building clean, user-friendly apps
              that solve real-world problems.
            </Text>
            <View style={styles.aboutIconRow}>
              {(
                [
                  { icon: 'logo-github'   as IoniconsName, url: 'https://github.com/kristine9030' },
                  { icon: 'mail-outline'  as IoniconsName, url: 'mailto:detorreskristine58@gmail.com' },
                  { icon: 'logo-linkedin' as IoniconsName, url: 'https://www.linkedin.com/in/kristine-de-torres-9a0346240/' },
                  { icon: 'logo-facebook' as IoniconsName, url: 'https://www.facebook.com/share/17MaGY9WXN/?mibextid=wwXIfr' },
                ] as { icon: IoniconsName; url: string }[]
              ).map((item) => (
                <TouchableOpacity
                  key={item.icon}
                  onPress={() => openURL(item.url)}
                  style={styles.aboutIconBtn}
                  activeOpacity={0.7}
                >
                  <Ionicons name={item.icon} size={18} color={C.onDark} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* ════════════ TECHNICAL SKILLS ════════════ */}
        <View style={[styles.section, { paddingHorizontal: hPad }]}>
          <SectionHeader title="TECHNICAL SKILLS" fm={fm} />
          {SKILLS.map((group) => (
            <View key={group.category} style={styles.skillGroup}>
              <Text style={[styles.skillCat, fm.semiBold]}>{group.category}</Text>
              <View style={styles.chipsWrap}>
                {group.items.map((skill) => (
                  <View key={skill.label} style={styles.chip}>
                    <Ionicons name={skill.icon} size={13} color={C.accent} />
                    <Text style={[styles.chipText, fm.regular]}>{skill.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* ════════════ FEATURED PROJECTS ════════════ */}
        <View style={[styles.section, styles.altBg, { paddingHorizontal: hPad }]}>
          <SectionHeader title="FEATURED PROJECTS" fm={fm} />
          {PROJECTS.map((project) => (
            <View key={project.id} style={styles.projectCard}>
              <View style={styles.projectIconBox}>
                <Ionicons name={project.icon} size={26} color={C.accent} />
              </View>
              <View style={styles.projectInfo}>
                <Text style={[styles.projectTitle, fm.bold]}>{project.title}</Text>
                <Text style={[styles.projectDesc, fm.regular]}>{project.description}</Text>
                <View style={styles.tagRow}>
                  {project.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={[styles.tagText, fm.regular]}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <TouchableOpacity
                style={styles.arrowBtn}
                activeOpacity={0.7}
                onPress={() => openURL(project.url)}
              >
                <Ionicons name="arrow-forward" size={15} color={C.onDark} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* ════════════ CERTIFICATIONS ════════════ */}
        <View style={[styles.section, styles.altBg]}>
          <View style={{ paddingHorizontal: hPad }}>
            <SectionHeader title="CERTIFICATIONS" fm={fm} />
          </View>
          <FlatList
            data={CERTIFICATIONS}
            horizontal
            keyExtractor={(item) => String(item.id)}
            renderItem={renderCert}
            showsHorizontalScrollIndicator={false}
            snapToInterval={certCardWidth + 14}
            snapToAlignment="start"
            decelerationRate="fast"
            contentContainerStyle={[styles.certStrip, { paddingHorizontal: hPad }]}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfig.current}
          />
          {/* Dot indicators */}
          <View style={styles.certDots}>
            {CERTIFICATIONS.map((_, i) => (
              <View
                key={i}
                style={[styles.certDot, i === certIndex && styles.certDotActive]}
              />
            ))}
          </View>
        </View>

        {/* ════════════ FOOTER ════════════ */}
        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            <Text style={[styles.footerTitle, fm.bold]}>{"Let's work together!"}</Text>
            <Text style={[styles.footerSub, fm.regular]}>
              {"I'm open to new opportunities and exciting projects"}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.footerBtn}
            activeOpacity={0.85}
            onPress={() => setModalVisible(true)}
          >
            <Text style={[styles.footerBtnText, fm.semiBold]}>CONTACT ME</Text>
            <Ionicons name="arrow-forward" size={13} color={C.accent} />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

/* ─── Styles ─────────────────────────────────────────────── */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.pageBg,
  },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },

  /* ── Top Header ── */
  topHeader: {
    backgroundColor: C.accent,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
  topHeaderText: {
    fontSize: 14,
    letterSpacing: 1.5,
    color: C.onDark,
  },

  /* ── Hero ── */
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    paddingTop: 36,
    paddingBottom: 36,
    gap: 14,
  },
  heroLeft: { flex: 1 },
  greeting: {
    fontSize: 14,
    color: C.body,
    marginBottom: 2,
  },
  heroName: {
    fontSize: 27,
    lineHeight: 34,
    color: C.accent,
    marginBottom: 6,
  },
  heroRole: {
    fontSize: 10,
    letterSpacing: 2.5,
    color: C.dark,
    marginBottom: 12,
  },
  heroTagline: {
    fontSize: 12,
    color: C.body,
    lineHeight: 20,
    marginBottom: 20,
  },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: C.accent,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
    marginTop: 14,
    marginBottom: 10,
  },
  heroBtnText: {
    fontSize: 10,
    letterSpacing: 1.8,
    color: C.onDark,
  },
  metaCol: { gap: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 11, color: C.body },
  heroRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  dotsGrid: {
    position: 'absolute',
    top: -12,
    right: -6,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    zIndex: 0,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.dot,
    opacity: 0.5,
  },
  heroAvatar: {
    zIndex: 1,
    borderWidth: 3,
    borderColor: C.pageBg,
  },

  sectionDivider: {
    height: 1,
    backgroundColor: C.border,
  },

  /* ── About ── */
  aboutSection: {
    flexDirection: 'row',
    backgroundColor: C.dark,
  },
  aboutPhotoWrap: {
    width: 110,
    alignSelf: 'stretch',
  },
  aboutPhoto: {
    width: '100%',
    height: '100%',
  },
  aboutContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  aboutTitle: {
    fontSize: 22,
    color: C.onDark,
    marginBottom: 4,
  },
  aboutSubtitle: {
    fontSize: 9,
    color: C.accentSoft,
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 11,
    color: C.onDarkSub,
    lineHeight: 18,
    marginBottom: 16,
  },
  aboutIconRow: {
    flexDirection: 'row',
    gap: 18,
  },
  aboutIconBtn: {
    opacity: 0.8,
  },
  aboutMeta: {
    gap: 6,
    marginBottom: 14,
  },

  /* ── Generic Section ── */
  section: {
    paddingVertical: 30,
    backgroundColor: C.pageBg,
  },
  altBg: {
    backgroundColor: C.surface,
  },
  darkBg: {
    backgroundColor: C.dark,
  },

  /* ── Skills ── */
  skillGroup: { marginBottom: 16 },
  skillCat: {
    fontSize: 11,
    color: C.accent,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: C.accentSoft,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 11,
    backgroundColor: C.surface,
  },
  chipText: {
    fontSize: 11,
    color: C.dark,
  },

  /* ── Projects ── */
  projectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    padding: 14,
    marginBottom: 12,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  projectIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: C.pageBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectInfo: { flex: 1 },
  projectTitle: {
    fontSize: 14,
    color: C.dark,
    marginBottom: 4,
  },
  projectDesc: {
    fontSize: 11,
    color: C.body,
    lineHeight: 17,
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: C.tag,
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 9,
  },
  tagText: {
    fontSize: 10,
    color: C.accent,
  },
  arrowBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Certifications ── */
  certStrip: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 4,
  },
  certCard: {
    width: 200,
    backgroundColor: C.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  certImage: {
    width: 200,
    height: 130,
    backgroundColor: C.pageBg,
  },
  certInfo: {
    padding: 12,
    gap: 3,
  },
  certTitle: {
    fontSize: 12,
    color: C.dark,
    lineHeight: 17,
  },
  certIssuer: {
    fontSize: 10,
    color: C.body,
  },
  certDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  certDate: {
    fontSize: 10,
    color: C.accent,
  },

  certDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
    paddingBottom: 4,
  },
  certDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.accentSoft,
  },
  certDotActive: {
    width: 18,
    backgroundColor: C.accent,
  },
  certOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  certFullImage: {
    width: '100%',
    height: '75%',
    borderRadius: 12,
  },
  certCloseBtn: {
    marginTop: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Footer ── */
  footer: {
    backgroundColor: C.dark,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 22,
    gap: 12,
  },
  footerLeft: { flex: 1 },
  footerTitle: {
    fontSize: 14,
    color: C.onDark,
    marginBottom: 3,
  },
  footerSub: {
    fontSize: 11,
    color: C.onDarkSub,
  },
  footerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.surface,
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  footerBtnText: {
    fontSize: 10,
    color: C.accent,
    letterSpacing: 1.2,
  },

  /* ── Modal ── */
  overlay: {
    flex: 1,
    backgroundColor: C.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: C.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 36,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.border,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 20,
    color: C.dark,
    marginBottom: 4,
  },
  sheetSub: {
    fontSize: 13,
    color: C.body,
    marginBottom: 20,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  contactRowLast: { borderBottomWidth: 0 },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.pageBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactText: { flex: 1 },
  contactLabel: {
    fontSize: 11,
    color: C.body,
    opacity: 0.7,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 13,
    color: C.dark,
  },
  closeBtn: {
    marginTop: 20,
    backgroundColor: C.accent,
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  closeBtnText: {
    color: C.onDark,
    fontSize: 14,
  },
});
