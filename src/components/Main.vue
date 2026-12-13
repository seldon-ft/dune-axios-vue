<script setup lang="js">

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { onMounted } from 'vue';
import axios from "axios";


 // Proxied by Vite (see vite.config.js): avoids CORS and keeps the API key server-side.
 function fetch_aoi(){
    axios.get('/api')
    .then(response => {
        console.log(response.data)
    })
    .catch(error => {
        console.error(error)
    })


 }


onMounted(() => {
    fetch_aoi()



 })


</script>

<template>
    <main>
        <div class="main">
            <Header></Header>
            

            <section>
                <div class="flex flex-col h-screen w-screen bg-seldon">
                    <h1 class="font-dune text-violet text-center font-medium pt-5">DUNE</h1>
                </div>
            </section>



            <Footer></Footer>
        </div>
    </main>
</template>