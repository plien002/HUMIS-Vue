<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergraduate/UndergradNav.vue";
import UndergradBlurb from "@/views/undergraduate/UndergradBlurb.vue";

</script>

<template>

  <inner-layout>
    <h1>Undergraduate Students</h1>
    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <undergrad-blurb/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

h1 {
  border-bottom: 15px solid var(--burgundy);
  font-size: 32px;
  padding: 0 5px 0 5px;
}

</style>