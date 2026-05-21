import { effectScope, onScopeDispose } from 'vue';
import { provideApolloClient } from '@vue/apollo-composable';
import { apolloClient } from '@/apollo';
import {
  useUpdateUserMutation,
  useRemoveUserMutation,
} from '@/graphql/__generated__/operations';
import type { MutationUpdateUserArgs } from '@/graphql/__generated__/types';

export const useUserApi = () => {
  const scope = effectScope();

  onScopeDispose(() => {
    scope.stop();
  });

  provideApolloClient(apolloClient);

  const { mutate: updateUserMutate } = useUpdateUserMutation();
  const { mutate: deleteAccountMutate } = useRemoveUserMutation();

  const updateUser = async (variables: MutationUpdateUserArgs) => {
    const result = await scope.run(async () => {
      const res = await updateUserMutate(variables);
      if (!res?.data?.updateUser) {
        throw new Error('Update user failed: empty response');
      }
      return res.data.updateUser;
    });

    if (!result) throw new Error('Update user execution failed within scope');
    return result;
  };

  const deleteAccount = async () => {
    const result = await scope.run(async () => {
      const res = await deleteAccountMutate();
      if (!res?.data?.deleteAccount) {
        throw new Error('Delete account failed: empty response');
      }
      return res.data.deleteAccount;
    });

    if (!result)
      throw new Error('Delete account execution failed within scope');
    return result;
  };

  return {
    updateUser,
    deleteAccount,
  };
};
