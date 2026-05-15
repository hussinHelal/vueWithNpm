
<template>
  <div class="our-blogSideBar">
    <div class="container sidebar">
        <p>this is blog sidebar</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      
    }
  },
}
</script>

<style scoped>
.our-blogSideBar
{
  display:flex;
  justify-content: center;
  align-items: center;
}

.sidebar
{
  text-align: center;
  padding: 5px ;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}
</style>