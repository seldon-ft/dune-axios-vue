<script setup lang="js">

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { onMounted } from 'vue';
import axios from "axios";

console.log('Bearer ' + import.meta.env.VITE_API_KEY)



function fetch_aoi(){
    axios.get('https://api.themoviedb.org/3/search/collection?query=dune&include_adult=false&language=en-US&page=1', {
        headers : {
            accept : 'application/json',
            Authorization : 'Bearer ' + import.meta.env.VITE_API_KEY
        }
    })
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