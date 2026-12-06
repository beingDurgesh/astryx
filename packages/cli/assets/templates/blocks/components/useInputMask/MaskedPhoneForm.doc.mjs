// Copyright (c) Meta Platforms, Inc. and affiliates.

/** @type {import('@astryxdesign/cli/authoring').TemplateDoc} */
export const doc = {
  type: 'block',
  exampleFor: 'useInputMask',
  name: 'useInputMask — Masked phone form',
  displayName: 'useInputMask — Masked phone form',
  description:
    'A controlled phone field that formats while a person types and posts raw digits with the form. The format hint lives in the field description, and a hidden input built from hiddenInputProps carries the value under htmlName. Toggling isDisabled shows that a disabled masked field posts nothing.',
  isReady: true,
  aspectRatio: 4 / 3,
  componentsUsed: ['TextInput', 'Button', 'VStack'],
};
