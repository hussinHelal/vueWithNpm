
<template>
  <div class="our-blog">
    <div class="wrapper">
      <h3 class="text-danger"> {{pageName}} </h3>
      <p class="text-success"> {{pageDescription}} </p>
      <div class="container ">
          <div class="row ">
          <div class="col-md-8">
              <div class="blogPosts">
                  <blogPosts v-for="(post, id) in posts" :key="id" :post="post"  @view="incrementViews(post.id)"></blogPosts>
              </div>
          </div>
        
          <div class="col-md-4">
              <div class="sidebar">
                  <blogSidebar></blogSidebar>
              </div>
          </div>
        </div>
      </div>
      <h4> <router-link to="/" class="btn btn-primary mt-2"> Back to Home</router-link> </h4>
    </div>
  </div>
</template>

<script>
import data from '../posts.json'
import blogPosts from './blogPosts.vue'
import blogSidebar from './blogSidebar.vue'

export default {
  data() {
    return {
      pageName: "Blog",
      pageDescription: "This is blog page",
      posts: data.posts,
    }
  },
  components: {
    blogPosts,
    blogSidebar,
  },
  methods: {
    incrementViews(postId) {
      const post = this.posts.find(p => p.id === postId)
      if (post) post.views++
    },
  },
}
</script>

<style scoped>
.our-blog
{
  display:flex;
  justify-content: center;
  align-items: center;
  width:1200px;
}

.wrapper
{
  text-align: center;
  background-color: rgba(247, 247, 247, 0.4);
  padding: 10px ;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  width: 95%;
}

</style>