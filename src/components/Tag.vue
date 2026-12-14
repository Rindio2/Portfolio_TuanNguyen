<script setup lang="ts">
import { computed } from "vue";
import { tagLabels, type TagVariant } from "./tagVariants";

const props = defineProps<{
  variant: TagVariant;
}>();

const classes = computed(() => ["tag", `tag-variant-${props.variant}`]);
</script>

<template>
  <div :class="classes">
    <p class="tag-copy">{{ tagLabels[props.variant] }}</p>
  </div>
</template>

<style scoped lang="scss">
.tag {
  border-radius: var(--radius-md);
  padding: calc(var(--space-xxs) - var(--stroke-md)) calc(var(--space-sm  ) - var(--stroke-md));
  border: var(--stroke-md) solid transparent;

  &-copy {
    font-size: var(--font-size-xs);
    font-weight: 700;
  }

  &-variant {
    &-three {
      background-color: #ffb35c;
      color: #3b220b;
    }

    &-react {
      background-color: #fff0dc;
      color: #2f2418;
      border-color: #ffb35c;
    }

    &-typescript {
      background-color: #ff8400;
      color: white;
    }

    &-tailwind {
      background-color: #fff0dc;
      color: #2f2418;
      border-color: #ffb35c;
    }

    &-bootstrap {
      background-color: #e66f00;
      color: white;
    }

    &-express {
      background-color: #2f2418;
      color: white;
    }

    &-mysql {
      background-color: #ffb35c;
      color: #3b220b;
    }

    &-jwt {
      background-color: #fff0dc;
      color: #2f2418;
      border-color: #ff8400;
    }

    &-websockets {
      background-color: #e66f00;
      color: white;
    }

    &-redis {
      background-color: #bf4f00;
      color: white;
    }

    &-html {
      color: var(--color-text-400);
      border-color: var(--color-grayscale-400);
    }

    &-css {
      color: var(--color-text-400);
      border-color: var(--color-grayscale-400);
    }

    &-javascript {
      background-color: #ffb35c;
      color: #3b220b;
    }

    &-node {
      background-color: #2f2418;
      color: white;
    }

    &-next {
      background-color: white;
      color: #2f2418;
      border-color: #ff8400;
    }

    &-kubernetes {
      background-color: #e66f00;
      color: white;
    }

    &-postgresql {
      background-color: #ffb35c;
      color: #3b220b;
    }

    &-ogl {
      background-color: #bf4f00;
      color: white;
    }

    &-glsl {
      background-color: #2f2418;
      color: white;
    }

    &-flutter {
      background-color: #ff8400;
      color: white;
    }

    &-nestjs {
      background-color: #bf4f00;
      color: white;
    }

    &-shopify {
      background-color: #ff8400;
      color: white;
    }

    &-mongodb {
      background-color: #ffb35c;
      color: #3b220b;
    }
  }
}
</style>
