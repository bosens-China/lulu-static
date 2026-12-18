<script setup lang="ts">
import InputBasicIconsDemo from '@lulu/components/input/demos/basic-icons.vue'
import InputSizesStatesDemo from '@lulu/components/input/demos/sizes-states.vue'
import TextareaBasicDemo from '@lulu/components/textarea/demos/textarea-basic.vue'
import TextareaStatesDemo from '@lulu/components/textarea/demos/textarea-states.vue'
import CheckboxStatesDemo from '@lulu/components/checkbox/demos/checkbox-states.vue'
import RadioGroupDemo from '@lulu/components/radio/demos/group.vue'
import SwitchInteractiveDemo from '@lulu/components/switch/demos/switch-interactive.vue'
import SelectBasicDemo from '@lulu/components/select/demos/select-basic.vue'
import RangeInteractiveDemo from '@lulu/components/range/demos/range-interactive.vue'
import FormFullValidationDemo from '@lulu/components/form/demos/full-validation.vue'
import FormItemBasicDemo from '@lulu/components/form-item/demos/form-item-basic.vue'
import SegmentedBasicDemo from '@lulu/components/segmented/demos/segmented-basic.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <InputBasicIconsDemo v-if="slug === 'lu-input' && demoId === 'basic-icons'" />
    <InputSizesStatesDemo v-else-if="slug === 'lu-input' && demoId === 'sizes-states'" />
    <TextareaBasicDemo v-else-if="slug === 'lu-textarea' && demoId === 'textarea-basic'" />
    <TextareaStatesDemo v-else-if="slug === 'lu-textarea' && demoId === 'textarea-states'" />
    <CheckboxStatesDemo v-else-if="slug === 'lu-checkbox' && demoId === 'checkbox-states'" />
    <RadioGroupDemo v-else-if="slug === 'lu-radio' && demoId === 'group'" />
    <SwitchInteractiveDemo v-else-if="slug === 'lu-switch' && demoId === 'switch-interactive'" />
    <SelectBasicDemo v-else-if="slug === 'lu-select' && demoId === 'select-basic'" />
    <RangeInteractiveDemo v-else-if="slug === 'lu-range' && demoId === 'range-interactive'" />
    <FormFullValidationDemo v-else-if="slug === 'lu-form' && demoId === 'full-validation'" />
    <FormItemBasicDemo v-else-if="slug === 'lu-form-item' && demoId === 'form-item-basic'" />
    <SegmentedBasicDemo v-else-if="slug === 'lu-segmented' && demoId === 'segmented-basic'" />
  </div>
</template>
