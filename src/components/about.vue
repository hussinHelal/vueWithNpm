
<template>
<div class="our-about">
  <div class="wrapper">
    <h3 class="text-danger"> {{pageName}} </h3>
    <p class="text-success"> {{pageDescription}} </p>
    <h4> <router-link to="/" class="btn btn-primary"> Back to Home</router-link> </h4>
  </div>
</div>
</template>

<script>
export default 
  {
    data()
    {
      return {
        pageName: "About",
        pageDescription: "this is about page",
      }
    },
  }
</script>

<style scoped>
.our-about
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