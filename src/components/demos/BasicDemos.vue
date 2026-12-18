<script setup lang="ts">
import ButtonVariantsDemo from '@lulu/components/button/demos/button-variants.vue'
import ButtonIconsSizesDemo from '@lulu/components/button/demos/icons-sizes.vue'
import ButtonStatesLinksDemo from '@lulu/components/button/demos/states-links.vue'
import IconGalleryDemo from '@lulu/components/icon/demos/gallery.vue'
import IconSizesTonesDemo from '@lulu/components/icon/demos/sizes-tones.vue'
import IconCustomDemo from '@lulu/components/icon/demos/icon-custom.vue'
import TagAppearancesDemo from '@lulu/components/tag/demos/appearances.vue'
import TagSizesIconsDemo from '@lulu/components/tag/demos/sizes-icons.vue'
import KbdShortcutsDemo from '@lulu/components/kbd/demos/shortcuts.vue'
import AvatarBasicDemo from '@lulu/components/avatar/demos/avatar-basic.vue'
import BadgeBasicDemo from '@lulu/components/badge/demos/badge-basic.vue'
import ConfigProviderScopedDemo from '@lulu/components/config-provider/demos/config-provider-scoped.vue'
import ConfigProviderDensityDemo from '@lulu/components/config-provider/demos/config-provider-density.vue'

const { slug, demoId } = defineProps<{
  slug: string
  demoId: string
}>()
</script>

<template>
  <div class="demo-host">
    <ButtonVariantsDemo v-if="slug === 'lu-button' && demoId === 'button-variants'" />
    <ButtonIconsSizesDemo v-else-if="slug === 'lu-button' && demoId === 'icons-sizes'" />
    <ButtonStatesLinksDemo v-else-if="slug === 'lu-button' && demoId === 'states-links'" />
    <IconGalleryDemo v-else-if="slug === 'lu-icon' && demoId === 'gallery'" />
    <IconSizesTonesDemo v-else-if="slug === 'lu-icon' && demoId === 'sizes-tones'" />
    <IconCustomDemo v-else-if="slug === 'lu-icon' && demoId === 'icon-custom'" />
    <TagAppearancesDemo v-else-if="slug === 'lu-tag' && demoId === 'appearances'" />
    <TagSizesIconsDemo v-else-if="slug === 'lu-tag' && demoId === 'sizes-icons'" />
    <KbdShortcutsDemo v-else-if="slug === 'lu-kbd' && demoId === 'shortcuts'" />
    <AvatarBasicDemo v-else-if="slug === 'lu-avatar' && demoId === 'avatar-basic'" />
    <BadgeBasicDemo v-else-if="slug === 'lu-badge' && demoId === 'badge-basic'" />
    <ConfigProviderScopedDemo v-else-if="slug === 'lu-config-provider' && demoId === 'config-provider-scoped'" />
    <ConfigProviderDensityDemo v-else-if="slug === 'lu-config-provider' && demoId === 'config-provider-density'" />
  </div>
</template>
