
<template>
  <div class="our-blogPosts">
    <div class="container posts">
         <div class="row"> 
            <p v-if="!post" class="text-center alert-warning"@click="openPost"> There's no posts yet. </p>
            <div v-else  class="justify-items-center align-items-center p-1 post " @click="openPost">
                <h3 class="post-title" v-if="!post.title"> There's No Title </h3>
                <h3 class="post-title" v-else > {{ post.title }} </h3>
                <p class="post-date mb-1" v-if="!post.date" >Unknown date</p>
                <p class="post-date mb-1" v-else>{{ post.date }}</p>
                <span class="post-views mb-1 btn btn-outline-success" v-if="!post.views"> 0 views </span>
                <span class="post-views mb-1 btn btn-outline-success" v-else > {{ post.views }} views </span>
                <p class="post-content" v-if="!post.content">No content available</p>
                <p class="post-content" v-else>{{ post.content }}</p>
                <div class="row">
                    <div class="col-sm-6">
                        <span class="post-author btn btn-success rounded-pill" v-if="!post.author">Unknown author</span>
                        <span class="post-author btn btn-success rounded-pill" v-else> Author: {{ post.author }}</span>
                    </div>
                    <div class="col-sm-6">
                        <span class="post-category btn btn-success rounded-pill" v-if="!post.category">Unknown category</span>
                        <span class="post-category btn btn-success rounded-pill" v-else> Category: {{ post.category }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
   </div> 
</template>

<script>
// import data from '../posts.json'
export default {
  props: ['post'],
  methods: {
    openPost() {
      this.$emit('view')
    }
  },
  data() {
    return {
      // posts: data.posts,
    }
  },
}
</script>

<style scoped>
.our-blogPosts
{
  display:flex;
  justify-content: center;
  align-items: center;
}

.posts
{
  text-align: center;
  padding: 5px ;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  max-width: 1000px;
  margin-bottom: 25px ;
  
}
.post
{
  text-align: center;
  
}
</style>