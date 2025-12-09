import { createApp } from 'vue'
import App from './App.vue'
// 引入全局样式
import '@/assets/less/index.less'
//引入路由
//@ts-ignore
import router from './router'
//引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
//@ts-ignore
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
//引入pinia
import { createPinia, setActivePinia } from 'pinia'
const pinia = createPinia()
//引入mockjs
//@ts-ignore
import '@/api/mock.js'
//全局挂载api request
//@ts-ignore
import api from '@/api/api'
//@ts-ignore
import {useAllDataStore} from '@/stores'

// 先创建 pinia 实例并初始化 store
const app = createApp(App)
app.use(pinia)
setActivePinia(pinia)
const store = useAllDataStore()

function isRoute(to:any){
    let res = router.getRoutes()
    let resFil = res.filter((item:any) => item.path === to.path)
    return resFil.length > 0
}

//使用路由守卫
router.beforeEach((to:any,from:any,) => {
    const currentStore = useAllDataStore()
    const token = currentStore.state && 'value' in currentStore.state 
        ? (currentStore.state as any).value?.token 
        : currentStore.state?.token
    if(to.path !== '/login' && !token){
        return {
            name:'login'
        }
    }
    if(!isRoute(to)){
        return {
            name:'404'
        }
    }
})

//app.use(ElementPlus);
app.use(ElementPlus,
{
    locale: zhCn //国际化配置
})
store.addMenu(router,'refresh')
app.use(router)

app.config.globalProperties.$api = api

for (const key in ElementPlusIconsVue) {
    const component = (ElementPlusIconsVue as Record<string, any>)[key]
    app.component(key, component)
}
app.mount('#app')