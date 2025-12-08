import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '../../contexts/AuthContext';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

export const LoginScreen: React.FC = () => {
  const { login } = useAuth();
  const [patientId, setPatientId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!patientId || !password) {
      Alert.alert('Error', 'Please enter both Patient ID and Password');
      return;
    }

    setLoading(true);
    try {
      await login(patientId, password);
    } catch (error) {
      Alert.alert('Login Failed', 'Invalid Patient ID or Password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Logo/Header */}
          <View style={styles.header}>
            <Icon name="shield-star" size={80} color={VAColors.primary} />
            <Text style={styles.title}>VA Gourmet</Text>
            <Text style={styles.tagline}>Feeding Our Veterans with Pride and Style</Text>
          </View>

          {/* Login Form */}
          <View style={styles.form}>
            <Text style={styles.label}>Patient ID</Text>
            <TextInput
              style={styles.input}
              value={patientId}
              onChangeText={setPatientId}
              placeholder="Enter your Patient ID"
              placeholderTextColor={VAColors.textLight}
              autoCapitalize="characters"
              autoCorrect={false}
            />

            <Text style={styles.label}>Room Number or Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your room number or password"
              placeholderTextColor={VAColors.textLight}
              secureTextEntry
            />

            <TouchableOpacity
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={styles.loginButtonText}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            {/* Demo Credentials */}
            <View style={styles.demoContainer}>
              <Text style={styles.demoTitle}>Demo Credentials:</Text>
              <Text style={styles.demoText}>Patient ID: DEMO001</Text>
              <Text style={styles.demoText}>Password: password</Text>
            </View>
          </View>

          {/* Help Section */}
          <View style={styles.helpSection}>
            <Text style={styles.helpTitle}>Need Help?</Text>
            <TouchableOpacity style={styles.helpButton}>
              <Icon name="phone" size={20} color={VAColors.primary} />
              <Text style={styles.helpText}>Inside Campus: ext. 21022</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.helpButton}>
              <Icon name="phone" size={20} color={VAColors.primary} />
              <Text style={styles.helpText}>Outside Campus: 410-842-1022</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>Perry Point VA Medical Center</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: VAColors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: VASpacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: VASpacing.xxl,
  },
  title: {
    fontSize: VATypography.h1,
    fontWeight: VATypography.bold,
    color: VAColors.primary,
    marginTop: VASpacing.md,
  },
  tagline: {
    fontSize: VATypography.body,
    color: VAColors.textSecondary,
    textAlign: 'center',
    marginTop: VASpacing.sm,
  },
  form: {
    marginBottom: VASpacing.xl,
  },
  label: {
    fontSize: VATypography.body,
    fontWeight: VATypography.semibold,
    color: VAColors.textPrimary,
    marginBottom: VASpacing.sm,
    marginTop: VASpacing.md,
  },
  input: {
    backgroundColor: VAColors.surface,
    borderRadius: VABorderRadius.medium,
    padding: VASpacing.md,
    fontSize: VATypography.body,
    color: VAColors.textPrimary,
    borderWidth: 1,
    borderColor: VAColors.divider,
  },
  loginButton: {
    backgroundColor: VAColors.primary,
    borderRadius: VABorderRadius.medium,
    padding: VASpacing.md,
    alignItems: 'center',
    marginTop: VASpacing.xl,
    minHeight: 56,
    justifyContent: 'center',
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontSize: VATypography.button,
    fontWeight: VATypography.bold,
    color: VAColors.textWhite,
  },
  demoContainer: {
    backgroundColor: VAColors.surface,
    borderRadius: VABorderRadius.medium,
    padding: VASpacing.md,
    marginTop: VASpacing.lg,
    borderWidth: 1,
    borderColor: VAColors.info,
  },
  demoTitle: {
    fontSize: VATypography.caption,
    fontWeight: VATypography.semibold,
    color: VAColors.info,
    marginBottom: VASpacing.xs,
  },
  demoText: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    marginTop: 2,
  },
  helpSection: {
    marginTop: VASpacing.xl,
  },
  helpTitle: {
    fontSize: VATypography.h4,
    fontWeight: VATypography.semibold,
    color: VAColors.textPrimary,
    marginBottom: VASpacing.md,
    textAlign: 'center',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: VASpacing.sm,
    gap: VASpacing.sm,
  },
  helpText: {
    fontSize: VATypography.body,
    color: VAColors.primary,
  },
  footer: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    textAlign: 'center',
    marginTop: VASpacing.xl,
  },
});
