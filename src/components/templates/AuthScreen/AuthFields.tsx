import { StyleSheet } from 'react-native';

import type { useAuthForm } from '@/hooks/useAuthForm';

import { InputField } from '@/components/molecules';

const styles = StyleSheet.create({
  compactField: {
    minHeight: 44,
  },
  field: {
    backgroundColor: '#DFF1FC',
    borderRadius: 12,
    minHeight: 48,
  },
});

type Props = {
  readonly busy: boolean;
  readonly field: ReturnType<typeof useAuthForm>['field'];
  readonly mode: 'login' | 'register';
  readonly onSubmit: () => void;
};

export function AuthFields({ busy, field, mode, onSubmit }: Props) {
  const registering = mode === 'register';
  const common = {
    autoCapitalize: 'none',
    autoCorrect: false,
    compact: registering,
    editable: !busy,
    style: StyleSheet.compose(
      styles.field,
      registering ? styles.compactField : undefined,
    ),
  } as const;
  const submit = { onSubmitEditing: onSubmit, returnKeyType: 'done' } as const;
  return (
    <>
      {registering ? (
        <InputField
          {...common}
          {...field('username')}
          autoComplete="username-new"
          iconType="user"
          label="Tên người dùng"
          placeholder="Nhập tên người dùng"
        />
      ) : undefined}
      <InputField
        {...common}
        {...field('email')}
        autoComplete="email"
        iconType="mail"
        keyboardType="email-address"
        label="Email"
        placeholder="Nhập email của bạn"
      />
      <InputField
        {...common}
        {...field('password')}
        {...(!registering && submit)}
        autoComplete={registering ? 'new-password' : 'current-password'}
        iconType="lock"
        label="Mật khẩu"
        placeholder="Nhập mật khẩu"
        secureTextEntry
      />
      {registering ? (
        <InputField
          {...common}
          {...field('confirmPassword')}
          {...submit}
          autoComplete="new-password"
          iconType="lock"
          label="Xác nhận mật khẩu"
          passwordLabel="mật khẩu xác nhận"
          placeholder="Nhập lại mật khẩu"
          secureTextEntry
        />
      ) : undefined}
    </>
  );
}
