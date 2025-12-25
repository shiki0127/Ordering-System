// 确保在项目中存在此文件
declare module '*.vue' {
  import { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 声明动态导入类型
declare module '@/*' {
  const path: string;
  export default path;
}

// 声明动态导入的函数类型
declare type ComponentImport = () => Promise<any>;