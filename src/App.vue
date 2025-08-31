<template>
  <div>
    <v-overlay
        :model-value="ui.loading"
        class="d-flex align-center justify-center"
        persistent
      >
        <v-progress-circular
          indeterminate
          size="50"
          color="warning"
        />
    </v-overlay>
    <Home/>
  </div>
</template>

<script>
import Home from './pages/Home.vue';
import { useUiStore } from './store/ui';

export default {
  name: "App",
  components: {Home},
  data() {
    return {
      ui: useUiStore(),
    }
  }
}
</script>

<style scoped>
</style>
