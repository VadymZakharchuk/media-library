import { effectScope, onScopeDispose } from 'vue';
import { provideApolloClient } from '@vue/apollo-composable';
import { apolloClient } from '@/apollo';
import {
  useLoginMutation,
  useRegisterMutation,
} from '@/graphql/__generated__/operations';
import type {
  MutationLoginArgs,
  MutationRegisterArgs,
} from '@/graphql/__generated__/types';

export const useAuthApi = () => {
  const scope = effectScope();

  onScopeDispose(() => {
    scope.stop();
  });

  provideApolloClient(apolloClient);

  const { mutate: loginMutate } = useLoginMutation();
  const { mutate: registerMutate } = useRegisterMutation();

  const login = async (variables: MutationLoginArgs) => {
    const result = await scope.run(async () => {
      const res = await loginMutate(variables);
      if (!res?.data?.login) {
        throw new Error('Login failed: empty response');
      }
      return res.data.login;
    });

    if (!result) throw new Error('Login execution failed within scope');
    return result;
  };

  const register = async (variables: MutationRegisterArgs) => {
    const result = await scope.run(async () => {
      const res = await registerMutate(variables);
      if (!res?.data?.register) {
        throw new Error('Registration failed: empty response');
      }
      return res.data.register;
    });

    if (!result) throw new Error('Registration execution failed within scope');
    return result;
  };

  return {
    login,
    register,
  };
};
