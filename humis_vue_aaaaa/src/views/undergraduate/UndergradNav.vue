<script setup>

</script>

<template>
  <section class="undergrad-nav">
    <h4>Undergraduate Students</h4>

    <div class="links">
      <router-link :to="{ name: 'undergraduate-advising'}">Advising</router-link>
      <a href="#">Requirements</a>
      <a href="#">Scholarships</a>
      <a href="#">Graduation</a>
      <a href="#">Handbook</a>
      <a href="#">Student Organizations</a>
      <a href="#">FAQ</a>
      <a href="#">Forms</a>
    </div>
  </section>


</template>

<style scoped>

section.undergrad-nav{

  div.links {
    display: flex;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 4px;

    a {
      color: var(--black);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &.router-link-active {
        font-weight: bold;
      }
    }

    .indented {
      margin-left: 1rem;
      display: flex;
      flex-direction: column;

      a {
        color: var(--burgundy);
      }
    }
  }
}
</style>