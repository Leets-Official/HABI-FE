import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button, InputField } from '~/components';

import { nicknameSchema } from '../model/schema';

export function InputFieldDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(nicknameSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  function handleNext() {
    // 미리보기에서는 검증 결과만 확인하고 다음 화면으로 이동하지 않는다.
  }

  return (
    <form method="post" className="flex flex-col gap-6" onSubmit={handleSubmit(handleNext)} noValidate>
      <InputField label="닉네임" {...register('nickname')} required error={errors.nickname?.message} />
      <Button type="submit" size="lg" className="w-full">
        다음
      </Button>
    </form>
  );
}
