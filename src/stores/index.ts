import {defineStore} from 'pinia'
import {ref,watch,Ref} from 'vue'
import type {Router} from 'vue-router'

// 定义菜单项类型
export interface MenuItem {
    path: string
    name?: string
    label: string
    icon: string
    url?: string
    component?: any
    children?: MenuItem[]
}

// 定义标签类型
export interface TagItem {
    path: string
    name: string
    label: string
    icon: string
}

// 定义状态类型
interface State {
    isCollapse: boolean
    tags: TagItem[]
    currentMenu: MenuItem | null
    menuList: MenuItem[]
    token: string
    routerList: (() => void)[]
}

function initState(): State {
    return {
        isCollapse: false,
        tags: [
            {
                path:'/home',
                name:'home',
                label:'首页',
                icon:'home'
            },
        ],
        currentMenu: null,
        menuList: [],
        token: '',
        routerList: []
    }
}

export const useAllDataStore = defineStore('allData',()=>{
    //ref state
    //computed getters
    //function actions
    const state: Ref<State> = ref(initState())

    // 进行数据持久化
    watch(state, (newObj) => {
        //不存在token，也就是没登录过
        if (!newObj.token) return
        localStorage.setItem('store', JSON.stringify(newObj))
    }, {
        deep: true,
    })
    
    function selectMenu(val: MenuItem){
        if (val.name === 'home') {
            state.value.currentMenu = null;
        }else{
            state.value.currentMenu = val;
            let index = state.value.tags.findIndex(item => item.name === val.name);
            if (index === -1 && val.name) {
                state.value.tags.push({
                    path: val.path,
                    name: val.name,
                    label: val.label,
                    icon: val.icon
                });
            }
        }
    }

    function updateTags(tag: TagItem){
        let index = state.value.tags.findIndex(item => item.name == tag.name)
        if (index !== -1) {
            state.value.tags.splice(index, 1);
        }
    }

    function updateMenuList(val: MenuItem[]){
        state.value.menuList = val;
    }

    function setToken(token: string) {
        if (!state.value) {
            state.value = initState()
        }
        state.value.token = token
    }

    function addMenu(router: Router, type?: string){
        if(type === 'refresh'){
            const stored = localStorage.getItem('store');
            if(stored){
                try {
                    const parsed = JSON.parse(stored);
                    state.value = parsed;
                    state.value.routerList = [];
                } catch (e) {
                    console.error('Failed to parse stored state:', e);
                    return;
                }
            }else{
                return;
            }
        }
        
        const menu = state.value.menuList;
        const module = import.meta.glob(`../views/**/*.vue`);
        const routeArr: any[] = [];
        console.log("module", module);
        console.log("menu", menu);
        menu.forEach(item => {
            if(item.children){
                item.children.forEach(val =>{
                    if (val.url) {
                        let url = `../views/${val.url}.vue`;
                        val.component = module[url];
                        routeArr.push(val);
                    }
                })
            }else{
                if (item.url) {
                    let url = `../views/${item.url}.vue`;
                    item.component = module[url];
                    routeArr.push(item);
                }
            }
        })

        //相当于重置路由
        //其实应该使用赋值的方式，而不是对数组进行处理操作
        state.value.routerList = [];
        let routers = router.getRoutes();
        routers.forEach(item => {
            //默认的路由无需处理
            if(item.name == 'main' || item.name == 'login' || item.name == '404'){
                return;
            }else{
                if (item.name) {
                    router.removeRoute(item.name)
                }
            }
        });

        routeArr.forEach(item =>{
            const removeRoute = router.addRoute("main",item);
            if (removeRoute) {
                state.value.routerList.push(removeRoute);
            }
        })
        console.log("state.value.routerList", state.value.routerList);
        console.log("state.value.routeArr", routeArr);
    }

    function clean(){
        state.value.routerList.forEach((item)=>{
            //打印出来里面具有一个方法removeRoute，这里是执行这个方法
            if (item) item();
        });
        state.value = initState();
        localStorage.removeItem('store')
    }

    return{
        state: state as Ref<State>,
        selectMenu,
        updateTags,
        updateMenuList,
        setToken,
        addMenu,
        clean
    };
})

