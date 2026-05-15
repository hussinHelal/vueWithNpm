
<template>
  <div class="test">
        <div class="wrapper">
        <h3 class="text-danger"> Welcome To My Test Component </h3>
        <router-link to="/" class="btn btn-primary">Back to Home</router-link> 
        <!-- <app-header></app-header> -->
   </div>
  </div>
</template>

<style scoped>
.test
{
  display:flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.wrapper
{
  text-align: center;
  background-color: rgba(247, 247, 247, 0.4);
  padding: 10px ;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
}
</style>