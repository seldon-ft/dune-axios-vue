<script setup lang="js">

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { ref, onMounted } from 'vue'
import axios from "axios";




let duneCollection = ref([])
let dune_id = ref([])

const api = import.meta.env.VITE_API_URL



function fetch_aoi(){
    axios.get(api, {
        headers : {
            accept : 'application/json',
            Authorization : 'Bearer ' + import.meta.env.VITE_API_KEY
        }
    })
    .then(response => {
        console.log(response.data.results)

        duneCollection.value = response.data.results

        for (let i = 0; i < duneCollection.value.length; i++){
            if (duneCollection.value[i].id === 438631 || duneCollection.value[i].id === 1170608 || duneCollection.value[i].id === 693134 ){
                dune_id.value.push(duneCollection.value[i])
                
            }
            
        }
        dune_id.value.sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
        
        
        console.log(dune_id.value)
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
                <div class="flex flex-col h-32 w-screen bg-seldon">
                    <h1 class="font-dune text-violet text-center font-medium pt-5">DUNE</h1>
                </div>
            </section>

            <section class="collection section bg-seldon">
                <div class="flex h-screen w-screen justify-center">
                    <ul class="grid grid-cols-3 gap-5 mt-5">
                        <li v-for="item in dune_id" :key="item.id">
                            <div class="">
                                <div class="info-dune w-64 text-center">
                                    <img
                        
                        :src="`https://image.tmdb.org/t/p/w500${item.poster_path}`"
                        :alt="item.original_title"
                        class="w-full aspect-2/3 object-cover rounded-lg"
                    >
                                     <h4 class="text-sm font-dune pt-3 text-paper">{{ item.original_title }}</h4>
                                      <h4 class="text-sm font-dune text-paper">{{ new Date(item.release_date).getFullYear() }}</h4>
                                </div>

                            </div>
                           
                        </li>
                        
                    </ul>
                </div>
            </section>

            



            <Footer></Footer>
        </div>
    </main>
</template>