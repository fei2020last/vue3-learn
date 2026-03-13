/* eslint-disable */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// src/shims-vue-router.d.ts
declare module 'vue-router' {
  import type { Component } from 'vue';

  // 路由记录类型
  export interface RouteRecordRaw {
    path: string;
    name?: string;
    component: Component;
    children?: RouteRecordRaw[];
  }

  // createRouter 函数类型
  export function createRouter(options: {
    history: any;
    routes: RouteRecordRaw[];
  }): any;

  // createWebHashHistory 函数类型
  export function createWebHashHistory(base?: string): any; 

  // 其他你可能用到的函数也可以类似声明
}