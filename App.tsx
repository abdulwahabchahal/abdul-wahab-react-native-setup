import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type User = {
  fullName: string;
  email: string;
  password: string;
  birthDate: string;
  phone: string;
};

type FormInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  onToggleVisibility?: () => void;
  accessory?: string;
};

function FormInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  onToggleVisibility,
  accessory,
}: FormInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputShell}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {onToggleVisibility ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={secureTextEntry ? 'Show password' : 'Hide password'}
            onPress={onToggleVisibility}
            style={styles.inputAccessory}>
            <Text style={styles.accessoryText}>◉</Text>
          </Pressable>
        ) : accessory ? (
          <Text style={styles.inputAccessoryText}>{accessory}</Text>
        ) : null}
      </View>
    </View>
  );
}

type ActionButtonProps = {
  title: string;
  onPress: () => void;
};

function ActionButton({ title, onPress }: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        pressed && styles.actionButtonPressed,
      ]}>
      <Text style={styles.actionButtonText}>{title}</Text>
    </Pressable>
  );
}

function AppContent() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const register = () => {
    const normalizedEmail = signupEmail.trim().toLowerCase();
    if (!fullName.trim() || !normalizedEmail || !signupPassword) {
      Alert.alert('Missing details', 'Please complete all fields to continue.');
      return;
    }

    setUsers(currentUsers => [
      ...currentUsers,
      {
        fullName: fullName.trim(),
        email: normalizedEmail,
        password: signupPassword,
        birthDate: birthDate.trim(),
        phone: phone.trim(),
      },
    ]);
    setLoginEmail(normalizedEmail);
    setLoginPassword('');
    setFullName('');
    setBirthDate('');
    setPhone('');
    setSignupEmail('');
    setSignupPassword('');
    setScreen('login');
  };

  const login = () => {
    const normalizedEmail = loginEmail.trim().toLowerCase();
    const user = users.find(
      savedUser =>
        savedUser.email === normalizedEmail &&
        savedUser.password === loginPassword,
    );

    if (user) {
      Alert.alert('Welcome back', 'User login successfully');
    } else {
      Alert.alert('Login failed', 'User not found');
    }
  };

  const isSignup = screen === 'signup';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoidingView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            {isSignup ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Back to login"
                onPress={() => setScreen('login')}
                style={styles.backButton}>
                <Text style={styles.backArrow}>←</Text>
              </Pressable>
            ) : (
              <View style={styles.brandRow}>
                <View style={styles.brandIcon}>
                  <Text style={styles.brandCheck}>✦</Text>
                </View>
                <Text style={styles.brandName}>Logoipsum</Text>
              </View>
            )}

            <View style={styles.heading}>
              <Text style={styles.title}>
                {isSignup ? 'Sign up' : 'Sign in to your\nAccount'}
              </Text>
              <Text style={styles.subtitle}>
                {isSignup
                  ? 'Create an account to continue!'
                  : 'Enter your email and password to log in'}
              </Text>
            </View>

            <View style={styles.form}>
              {isSignup ? (
                <>
                  <FormInput
                    label="FullName"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChangeText={setFullName}
                    autoCapitalize="words"
                  />
                  <FormInput
                    label="Email"
                    placeholder="Enter your email"
                    value={signupEmail}
                    onChangeText={setSignupEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <FormInput
                    label="Birth of date"
                    placeholder="DD/MM/YYYY"
                    value={birthDate}
                    onChangeText={setBirthDate}
                    keyboardType="numbers-and-punctuation"
                    accessory="▦"
                  />
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Phone Number</Text>
                    <View style={styles.inputShell}>
                      <Text style={styles.countryCode}>🇺🇸  +1</Text>
                      <TextInput
                        style={[styles.input, styles.phoneInput]}
                        placeholder="(000) 000-0000"
                        placeholderTextColor={colors.muted}
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                      />
                    </View>
                  </View>
                  <FormInput
                    label="Set Password"
                    placeholder="Enter your password"
                    value={signupPassword}
                    onChangeText={setSignupPassword}
                    secureTextEntry={!showSignupPassword}
                    onToggleVisibility={() =>
                      setShowSignupPassword(visible => !visible)
                    }
                    autoCapitalize="none"
                  />
                  <ActionButton title="Register" onPress={register} />
                </>
              ) : (
                <>
                  <FormInput
                    label="Email"
                    placeholder="Enter your email"
                    value={loginEmail}
                    onChangeText={setLoginEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <FormInput
                    label="Password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChangeText={setLoginPassword}
                    secureTextEntry={!showLoginPassword}
                    onToggleVisibility={() =>
                      setShowLoginPassword(visible => !visible)
                    }
                    autoCapitalize="none"
                  />
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      Alert.alert('Forgot password?', 'Password reset is not available in this demo.')
                    }
                    style={styles.forgotButton}>
                    <Text style={styles.forgotText}>Forgot Password ?</Text>
                  </Pressable>
                  <ActionButton title="Log In" onPress={login} />
                  <View style={styles.orRow}>
                    <View style={styles.orRule} />
                    <Text style={styles.orText}>Or</Text>
                    <View style={styles.orRule} />
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      Alert.alert('Continue with Google', 'Social sign-in is not available in this demo.')
                    }
                    style={styles.socialButton}>
                    <Text style={styles.googleMark}>G</Text>
                    <Text style={styles.socialText}>Continue with Google</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      Alert.alert('Continue with Facebook', 'Social sign-in is not available in this demo.')
                    }
                    style={styles.socialButton}>
                    <Text style={styles.facebookMark}>f</Text>
                    <Text style={styles.socialText}>Continue with Facebook</Text>
                  </Pressable>
                </>
              )}
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>
                {isSignup ? 'Already have an account?' : "Don't have an account?"}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setScreen(isSignup ? 'login' : 'signup')}
                hitSlop={8}>
                <Text style={styles.switchAction}>
                  {isSignup ? ' Login' : ' Sign Up'}
                </Text>
              </Pressable>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const colors = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  ink: '#171717',
  muted: '#8D8D8D',
  accent: '#2869E8',
  line: '#EAEAEA',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 18,
  },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  backButton: {
    width: 32,
    height: 32,
    marginBottom: 14,
    justifyContent: 'center',
  },
  backArrow: {
    color: '#222222',
    fontSize: 22,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  brandIcon: {
    width: 19,
    height: 19,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  brandCheck: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 16,
  },
  brandName: {
    marginLeft: 6,
    color: '#202020',
    fontSize: 13,
    fontWeight: '700',
  },
  heading: {
    marginBottom: 22,
  },
  title: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: -0.6,
    lineHeight: 31,
  },
  subtitle: {
    marginTop: 7,
    color: '#777777',
    fontSize: 11,
    lineHeight: 16,
  },
  form: {
    gap: 11,
  },
  inputGroup: {
    gap: 5,
  },
  inputLabel: {
    color: '#777777',
    fontSize: 10,
    fontWeight: '400',
  },
  inputShell: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 9,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    height: 38,
    paddingHorizontal: 0,
    color: colors.ink,
    fontSize: 11,
  },
  inputAccessory: {
    width: 24,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accessoryText: {
    color: '#A8A8A8',
    fontSize: 13,
  },
  inputAccessoryText: {
    paddingHorizontal: 3,
    color: '#9B9B9B',
    fontSize: 14,
  },
  countryCode: {
    marginRight: 9,
    color: '#333333',
    fontSize: 11,
  },
  phoneInput: {
    borderLeftWidth: 1,
    borderLeftColor: colors.line,
    paddingLeft: 10,
  },
  actionButton: {
    minHeight: 44,
    marginTop: 1,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  actionButtonPressed: {
    opacity: 0.86,
  },
  actionButtonText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '500',
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -4,
  },
  forgotText: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: '500',
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 3,
  },
  orRule: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEEEEE',
  },
  orText: {
    color: '#777777',
    fontSize: 10,
  },
  socialButton: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  googleMark: {
    marginRight: 8,
    color: '#4285F4',
    fontSize: 15,
    fontWeight: '700',
  },
  facebookMark: {
    width: 14,
    height: 14,
    marginRight: 8,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: '#1877F2',
    color: colors.surface,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  socialText: {
    color: '#252525',
    fontSize: 11,
    fontWeight: '600',
  },
  switchRow: {
    marginTop: 26,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchText: {
    color: '#777777',
    fontSize: 10,
  },
  switchAction: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: '600',
  },
});

export default App;
