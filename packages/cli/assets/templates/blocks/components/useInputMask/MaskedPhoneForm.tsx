// Copyright (c) Meta Platforms, Inc. and affiliates.

'use client';

import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {useInputMask} from '@astryxdesign/core/hooks';

/** A phone field whose form posts raw digits, not the formatted text. */
export default function MaskedPhoneForm() {
  const [phone, setPhone] = useState('');
  const [isDisabled, setIsDisabled] = useState(false);
  const mask = useInputMask({
    mask: '(###) ###-####',
    value: phone,
    onChange: setPhone,
    htmlName: 'phone',
    isDisabled,
  });

  return (
    <form style={{width: 320}} onSubmit={event => event.preventDefault()}>
      <VStack gap={4}>
        <TextInput
          label="Phone number"
          description="Format: (555) 555-5555"
          isDisabled={isDisabled}
          {...mask.inputProps}
        />
        <input {...mask.hiddenInputProps} />
        <Button type="submit" label="Save" isDisabled={isDisabled} />
        <Button
          type="button"
          label={isDisabled ? 'Enable field' : 'Disable field'}
          onClick={() => setIsDisabled(value => !value)}
        />
      </VStack>
    </form>
  );
}
