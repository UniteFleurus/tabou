<template>
    <div class="login-container">
      <div class="login-box">
        <h1>Reset Password</h1>
        <p class="subtitle">Please enter your email to get a link to reset your password.</p>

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

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <Button
            type="submit"
            label="Send"
            :loading="loading"
            :disabled="loading"
            class="send-button"
          />
        </form>
      </div>
    </div>
  </template>

  <script setup lang="ts">
  import { ref, reactive } from 'vue';
  import { useRouter } from 'vue-router';
  import InputText from 'primevue/inputtext';
  import { authService } from '@/services/AuthService';

  const router = useRouter();
  const loading = ref(false);
  const error = ref<string | null>(null);

  const form = reactive({
    username: '',
  });

  const errors = reactive({
    username: 'This form is not working for now. TODO',
  });

//   function validateForm(): boolean {
//     let isValid = true;
//     errors.username = '';
//     errors.password = '';

//     if (!form.username) {
//       errors.username = 'Email is required';
//       isValid = false;
//     }

//     if (!form.password) {
//       errors.password = 'Password is required';
//       isValid = false;
//     }

//     return isValid;
//   }
    async function handleSubmit() {
//     if (!validateForm()) return;

//     loading.value = true;
//     error.value = null;

//     try {
//       await authService.login(form);
//       router.push('/');
//     } catch (err: any) {
//       error.value = err.message || 'Login failed. Please try again.';
//     } finally {
//       loading.value = false;
//     }
    }

//   function handleForgotPassword() {
//     // Implement password reset logic
//     console.log('Reset password clicked');
//   }
  </script>
