import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  ScrollView,
  StyleSheet,
  View,
  type TextInputInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fr } from '@/i18n/fr';
import { useSession } from '@/session/session-provider';
import { AppText } from '@/ui/app-text';
import { Button } from '@/ui/button';
import { TextField } from '@/ui/text-field';
import { colors, spacing } from '@/ui/tokens';

const t = fr.signIn;

// La page de réinitialisation appartient au site web : son adresse vient de la
// configuration, et le lien n'est pas affiché tant qu'elle n'est pas fournie.
const passwordResetUrl = process.env.EXPO_PUBLIC_PASSWORD_RESET_URL;

type FieldErrors = {
  email: string | undefined;
  password: string | undefined;
};

export default function SignInScreen() {
  const { signIn } = useSession();
  const passwordRef = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({ email: undefined, password: undefined });
  const [linkError, setLinkError] = useState<string>();

  function submit() {
    const next: FieldErrors = {
      email: email.trim() ? undefined : t.emailRequired,
      password: password ? undefined : t.passwordRequired,
    };
    setErrors(next);
    if (next.email || next.password) {
      return;
    }
    signIn();
    router.replace('/');
  }

  function openPasswordReset(url: string) {
    setLinkError(undefined);
    Linking.openURL(url).catch(() => setLinkError(t.forgotPasswordUnavailable));
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.spacer} />
          <AppText variant="display" accessibilityRole="header" style={styles.title}>
            {t.title}
            <AppText variant="display" color="primary">
              {t.titleHighlight}
            </AppText>
          </AppText>
          <View style={styles.fields}>
            <TextField
              label={t.email}
              placeholder={t.emailPlaceholder}
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setErrors((current) => ({ ...current, email: undefined }));
              }}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <TextField
              ref={passwordRef}
              label={t.password}
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setErrors((current) => ({ ...current, password: undefined }));
              }}
              error={errors.password}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={submit}
            />
          </View>
          {passwordResetUrl ? (
            <View style={styles.forgotPassword}>
              <Button
                variant="link"
                label={t.forgotPassword}
                accessibilityHint={t.forgotPasswordHint}
                onPress={() => openPasswordReset(passwordResetUrl)}
              />
              {linkError ? (
                <AppText color="alertText" accessibilityLiveRegion="polite">
                  {linkError}
                </AppText>
              ) : null}
            </View>
          ) : null}
          <View style={styles.submit}>
            <Button label={t.submit} onPress={submit} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxxl,
  },
  spacer: {
    flex: 1,
  },
  title: {
    marginBottom: spacing.xxxl,
  },
  fields: {
    gap: spacing.lg,
  },
  forgotPassword: {
    marginTop: spacing.sm,
  },
  submit: {
    marginTop: spacing.xxl,
  },
});
