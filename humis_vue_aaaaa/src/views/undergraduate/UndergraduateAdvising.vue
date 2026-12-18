<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergraduate/UndergradNav.vue";

</script>

<template>

  <inner-layout>

    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <router-view/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

</style>