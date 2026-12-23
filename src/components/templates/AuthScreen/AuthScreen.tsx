import type { PropsWithChildren } from 'react';

import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';
import winterBackground from '@/theme/assets/images/auth/winter-auth.webp';

import { Button, Logo } from '@/components/atoms';
import InputError from '@/components/atoms/InputError';
import { AuthDivider, GoogleSignInButton } from '@/components/molecules';

import SafeScreen from '../SafeScreen/SafeScreen';
import AuthArtwork from './AuthArtwork';

const sky = '#66DDFC';
const titleInk = '#0A1C3F';
const mutedInk = '#36527A';

// Keep the village and all the companions in the lower slice of the shared art.
const artwork = {
  height: 1727,
  sceneEnd: 0.96,
  sceneStart: 0.68,
  width: 911,
};
const sceneFraction = artwork.sceneEnd - artwork.sceneStart;
const fullPercent = 100;

function percent(value: number): `${number}%` {
  return `${value * fullPercent}%`;
}

const sizes = {
  buttonHeight: 49,
  cardBottom: 8,
  cardGap: 17,
  cardPadding: 18,
  compactCardBottom: 6,
  fieldGap: 14,
  gutter: 26,
  logoSize: 51,
  maxArtworkWidth: 600,
  maxContentWidth: 484,
  maxTitle: 32,
  minTitle: 23,
  narrowWidth: 360,
  registerButtonHeight: 46,
  registerFieldGap: 8,
  registerSubmitGap: 12,
  sceneGap: 5,
  shortCardGap: 12,
  shortHeight: 720,
  shortTopPadding: 8,
  smallCardPadding: 14,
  smallGutter: 16,
  smallLogoSize: 44,
  titleLineHeight: 1.2,
  titleRatio: 0.073,
  topPadding: 16,
};

const styles = StyleSheet.create({
  authRegion: {
    alignItems: 'center',
    flexGrow: 1,
    overflow: 'hidden',
    width: '100%',
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  card: {
    backgroundColor: 'rgba(249, 254, 255, 0.95)',
    borderColor: '#E2F4FC',
    borderRadius: 24,
    borderWidth: 1,
  },
  compactBrandRow: {
    marginBottom: 8,
  },
  compactSwitch: {
    marginTop: 0,
    paddingTop: 0,
  },
  content: {
    width: '100%',
  },
  forgot: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    minHeight: 44,
  },
  google: {
    backgroundColor: '#FCFEFF',
    borderColor: '#5074B8',
  },
  image: {
    position: 'absolute',
    width: '100%',
  },
  scene: {
    flexShrink: 0,
    overflow: 'hidden',
  },
  sceneImage: {
    height: percent(1 / sceneFraction),
    top: percent(-artwork.sceneStart / sceneFraction),
  },
  screen: {
    backgroundColor: sky,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
  },
  skyBackdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    overflow: 'hidden',
  },
  skyImage: {
    height: percent(1 / artwork.sceneStart),
    top: 0,
  },
  submit: {
    backgroundColor: '#084C92',
    borderColor: '#1B67B1',
    borderWidth: 1,
  },
  subtitle: {
    color: mutedInk,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 4,
  },
  switchMode: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 4,
    minHeight: 44,
    paddingHorizontal: 4,
    paddingTop: 4,
  },
  title: {
    color: titleInk,
    includeFontPadding: false,
    letterSpacing: -0.6,
  },
});

type Props = PropsWithChildren<{
  readonly error?: string;
  readonly googleBusy: boolean;
  readonly mode: 'login' | 'register';
  readonly onForgotPassword?: () => void;
  readonly onGoogle: () => void;
  readonly onSubmit: () => void;
  readonly onSwitch: () => void;
  readonly submitting: boolean;
}>;

export default function AuthScreen({
  children = undefined,
  error = undefined,
  googleBusy,
  mode,
  onForgotPassword = undefined,
  onGoogle,
  onSubmit,
  onSwitch,
  submitting,
}: Props) {
  const { components, fonts, layout } = useTheme();
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const contentWidth = Math.min(
    width - insets.left - insets.right,
    sizes.maxContentWidth,
  );
  const artworkWidth = Math.min(width, sizes.maxArtworkWidth);
  const registering = mode === 'register';
  const short = height < sizes.shortHeight;
  const compact = registering || short;
  const narrow = contentWidth < sizes.narrowWidth;
  const gutter = narrow ? sizes.smallGutter : sizes.gutter;
  const cardPadding =
    compact || narrow ? sizes.smallCardPadding : sizes.cardPadding;
  const sceneHeight =
    (artworkWidth * artwork.height * sceneFraction) / artwork.width;
  const titleSize = Math.min(
    sizes.maxTitle,
    Math.max(sizes.minTitle, contentWidth * sizes.titleRatio),
  );
  const buttonHeight = registering
    ? sizes.registerButtonHeight
    : sizes.buttonHeight;
  const busy = submitting || googleBusy;

  return (
    <SafeScreen edges={[]} style={styles.screen}>
      <StatusBar backgroundColor={sky} barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={layout.flex_1}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.authRegion}>
            <View
              importantForAccessibility="no-hide-descendants"
              pointerEvents="none"
              style={styles.skyBackdrop}
            >
              <Image
                accessible={false}
                resizeMode="stretch"
                source={winterBackground}
                style={[styles.image, styles.skyImage, { width: artworkWidth }]}
              />
            </View>
            <View
              style={[
                styles.content,
                {
                  maxWidth: contentWidth,
                  paddingBottom: sizes.sceneGap,
                  paddingHorizontal: gutter,
                  paddingTop:
                    insets.top +
                    (compact ? sizes.shortTopPadding : sizes.topPadding),
                },
              ]}
            >
              <View
                style={[styles.brandRow, compact && styles.compactBrandRow]}
              >
                <Logo
                  size={
                    compact || narrow ? sizes.smallLogoSize : sizes.logoSize
                  }
                  variant="winter"
                />
                <AuthArtwork compact={compact || narrow} />
              </View>
              <Text
                accessibilityRole="header"
                style={[
                  fonts.weight_800,
                  styles.title,
                  {
                    fontSize: titleSize,
                    lineHeight: titleSize * sizes.titleLineHeight,
                  },
                ]}
              >
                {registering ? 'Tạo tài khoản' : 'Chào mừng bạn trở lại!'}
              </Text>
              <Text style={styles.subtitle}>
                {registering
                  ? 'Bắt đầu hành trình học tiếng Trung của bạn.'
                  : 'Đăng nhập để tiếp tục học tiếng Trung.'}
              </Text>
              <View
                style={[
                  styles.card,
                  {
                    marginTop: compact ? sizes.shortCardGap : sizes.cardGap,
                    paddingBottom: compact
                      ? sizes.compactCardBottom
                      : sizes.cardBottom,
                    paddingHorizontal: cardPadding,
                    paddingTop: cardPadding,
                  },
                ]}
              >
                <View
                  style={{
                    rowGap: registering
                      ? sizes.registerFieldGap
                      : sizes.fieldGap,
                  }}
                >
                  {children}
                </View>
                <InputError message={error} />
                {onForgotPassword ? (
                  <TouchableOpacity
                    accessibilityRole="link"
                    disabled={busy}
                    onPress={onForgotPassword}
                    style={styles.forgot}
                  >
                    <Text style={[components.authLink, { fontSize: 14 }]}>
                      Quên mật khẩu?
                    </Text>
                  </TouchableOpacity>
                ) : undefined}
                <Button
                  accessibilityRole="button"
                  accessibilityState={{ busy: submitting, disabled: busy }}
                  disabled={googleBusy}
                  fullWidth
                  loading={submitting}
                  onPress={onSubmit}
                  style={[
                    !googleBusy && styles.submit,
                    {
                      borderRadius: 12,
                      marginTop: registering ? sizes.registerSubmitGap : 0,
                      minHeight: buttonHeight,
                    },
                  ]}
                  title={registering ? 'Đăng ký' : 'Đăng nhập'}
                  titleStyle={{ fontSize: 17, fontWeight: '700' }}
                />
                <AuthDivider compact={registering} />
                <GoogleSignInButton
                  disabled={busy}
                  loading={googleBusy}
                  minHeight={buttonHeight}
                  onPress={onGoogle}
                  style={styles.google}
                />
                <TouchableOpacity
                  accessibilityRole="link"
                  disabled={busy}
                  onPress={onSwitch}
                  style={[styles.switchMode, compact && styles.compactSwitch]}
                >
                  <Text
                    style={[
                      fonts.alignCenter,
                      { color: mutedInk, fontSize: 14 },
                    ]}
                  >
                    {registering ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? '}
                    <Text style={[components.authLink, { fontSize: 14 }]}>
                      {registering ? 'Đăng nhập' : 'Đăng ký'}
                    </Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View
            importantForAccessibility="no-hide-descendants"
            pointerEvents="none"
            style={[
              styles.scene,
              {
                height: sceneHeight,
                marginBottom: insets.bottom,
                width: artworkWidth,
              },
            ]}
          >
            <Image
              accessible={false}
              resizeMode="contain"
              source={winterBackground}
              style={[styles.image, styles.sceneImage]}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeScreen>
  );
}
