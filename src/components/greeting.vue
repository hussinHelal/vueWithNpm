
<template>
  <div class="greeting">
      <div class="wrapper">
      <h3> welcome to my Greeting component </h3>
      <router-link to="/">Back to Home</router-link>
      <app-header></app-header>
      </div>
  </div>
</template>



<style scoped>
.greeting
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
  width: 80%;
  max-width: 800px;
  margin: 0 auto;
}
</style>