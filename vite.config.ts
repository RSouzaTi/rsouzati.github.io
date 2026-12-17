import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
const ids=["ibkcheck","almoxarifado","fipe-app","vintem","garagemtech","retail-data-analytics"];
export default defineConfig({plugins:[react()],base:'/',build:{rollupOptions:{input:Object.fromEntries([['home','index.html'],...ids.map(id=>[id,'projetos/'+id+'/index.html'])])}}});