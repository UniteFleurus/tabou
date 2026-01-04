<template>
  <div class="login-container">
    <div class="login-box">
      <h1>Log in</h1>
      <p class="subtitle">Please enter your details</p>

      <form @submit.prevent="handleSubmit" class="login-form">
        <div class="form-group">
          <span class="p-input-icon-left">
            <i class="pi pi-envelope"></i>
            <InputText
              v-model="form.username"
              placeholder="Email"
              :class="{ 'p-invalid': errors.username }"
              :disabled="loading"
            />
          </span>
          <small class="p-error" v-if="errors.username">{{ errors.username }}</small>
        </div>

        <div class="form-group">
          <span class="p-input-icon-left">
            <i class="pi pi-lock"></i>
            <Password
              v-model="form.password"
              placeholder="Password"
              :feedback="false"
              :toggleMask="true"
              :class="{ 'p-invalid': errors.password }"
              :disabled="loading"
              inputClass="w-full"
            />
          </span>
          <small class="p-error" v-if="errors.password">{{ errors.password }}</small>
        </div>

        <div class="form-options">
          <div class="p-field-checkbox">
            <Checkbox v-model="rememberMe" inputId="remember" :binary="true" />
            <label for="remember">Remember Me</label>
          </div>
          <a href="#" class="forgot-password" @click.prevent="handleForgotPassword">Reset password</a>
        </div>

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <Button
          type="submit"
          label="Log in"
          :loading="loading"
          :disabled="loading"
          class="login-button"
        />
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import { authService } from '@/services/AuthService';
import type { LoginCredentials } from '@/types/auth';


const route = useRoute()
const router = useRouter();
const loading = ref(false);
const error = ref<string | null>(null);
const rememberMe = ref(false);

const form = reactive<LoginCredentials>({
  username: '',
  password: '',
});

const errors = reactive({
  username: '',
  password: '',
});

function validateForm(): boolean {
  let isValid = true;
  errors.username = '';
  errors.password = '';

  if (!form.username) {
    errors.username = 'Email is required';
    isValid = false;
  }

  if (!form.password) {
    errors.password = 'Password is required';
    isValid = false;
  }

  return isValid;
}

async function handleSubmit() {
  if (!validateForm()) return;

  loading.value = true;
  error.value = null;

  try {
    await authService.login(form);
    let redirect = route.query.redirect || '/';
    router.push(redirect);
  } catch (err: any) {
    error.value = err.message || 'Login failed. Please try again.';
  } finally {
    loading.value = false;
  }
}

function handleForgotPassword() {
  router.push('/auth/reset-password')
}
</script>
<!--
<style lang="scss" scoped>
.login-container {
  width: 100%;
  max-width: 440px;
  margin: 0 1rem;
}

.login-box {
  background: white;
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

h1 {
  font-size: 1.75rem;
  font-weight: 600;
  color: #1c1c1c;
  margin: 0 0 0.5rem;
}

.subtitle {
  color: #666;
  margin: 0 0 2rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group  {
  :deep(.p-input-icon-left) {
    width: 100%;

    > i {
      color: #666;
    }
  }

  :deep(.p-inputtext) {
    width: 100%;
    padding-left: 2.5rem;
  }

  :deep(.p-password) {
    width: 100%;

    input {
      padding-left: 2.5rem;
    }
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .p-field-checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    label {
      color: #666;
      font-size: 0.875rem;
    }
  }
}

.forgot-password {
  color: #666;
  font-size: 0.875rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.login-button {
  width: 100%;
  background: #00c853;
  border: none;
  padding: 0.75rem;
  font-weight: 500;

  &:enabled:hover {
    background: color.scale(#00c853, $lightness: -5%);
  }
}

.error-message {
  color: var(--red-500);
  text-align: center;
  font-size: 0.875rem;
}

:deep(.p-password-input) {
  width: 100%;
}
</style> -->