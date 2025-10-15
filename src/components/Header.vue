<template>
  <header :style="{ backgroundColor: color }">
    <h1>{{ title }}</h1>
  </header>
</template>

<script>
export default {
  name: 'Header',
  props: {
    title: {
      type: String,
      required: true
    },
    color: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
header {
  padding: 1rem;
  text-align: center;
}

h1 {
  margin: 0;
  color: white;
}
</style>
