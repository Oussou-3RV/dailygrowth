import { router } from 'expo-router';

import { FormScreen } from '@/components/form-screen';
import { NameForm } from '@/components/name-form';
import { useGrowthStore } from '@/store/growth-store';

export function EditNameScreen() {
  const userName = useGrowthStore((state) => state.userName);
  const setUserName = useGrowthStore((state) => state.setUserName);

  const save = async (name: string) => {
    const isSaved = await setUserName(name);
    if (isSaved) router.back();
    return isSaved;
  };

  return (
    <FormScreen title="Mon prénom" onCancel={() => router.back()}>
      <NameForm initialName={userName ?? ''} onSubmit={save} />
    </FormScreen>
  );
}
