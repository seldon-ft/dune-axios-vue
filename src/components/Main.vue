<script setup lang="js">

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

import.meta.env.VITE_API_URL

const james = import.meta.env.VITE_API_URL

console.log(james)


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