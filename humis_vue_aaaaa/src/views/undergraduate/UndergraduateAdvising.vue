<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergraduate/UndergradNav.vue";
import UndergradAdvisingBlurb from "@/views/undergraduate/UndergradAdvisingBlurb.vue";

</script>

<template>

  <inner-layout>

    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <undergrad-advising-blurb/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>


</style>