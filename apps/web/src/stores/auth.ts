import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useAuthApi } from '@/api/auth.api';
import { User } from '@/graphql/__generated__/types.ts';
import { useUserApi } from '@/api/user.api.ts';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'));

  const storedUser = localStorage.getItem('user');
  const user = ref<User | null>(storedUser ? JSON.parse(storedUser) : null);

  const isAuthenticated = computed(() => !!token.value);
  const authApi = useAuthApi();
  const userApi = useUserApi();
  async function login(email: string, pass: string) {
    try {
      const data = await authApi.login({ email, password: pass });
      setAuth(data.accessToken, data.user);
    } catch (error) {
      console.error('Store login error:', error);
      throw error;
    }
  }

  async function register(email: string, pass: string, name?: string) {
    try {
      const data = await authApi.register({
        data: { email, password: pass, name },
      });
      setAuth(data.accessToken, data.user);
    } catch (error) {
      console.error('Store register error:', error);
      throw error;
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  function setAuth(accessToken: string, userData: any) {
    token.value = accessToken;
    user.value = userData;
    localStorage.setItem('token', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
  }

  async function updateProfile(name: string, email: string) {

    if (!user.value?.id) {
      throw new Error('Unauthorized: No user session found');
    }

    try {
      const updatedUser = await userApi.updateUser({
        id: user.value.id,
        data: { name, email },
      });

      user.value.name = updatedUser.name;
      user.value.email = updatedUser.email;

      return updatedUser;
    } catch (error) {
      console.error('Store: Profile update error', error);
      throw error;
    }
  }

  async function deleteAccount() {
    try {
      await userApi.deleteAccount();
      user.value = null;
    } catch (error) {
      console.error('Store: Account deletion error', error);
      throw error;
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    deleteAccount,
  };
});
