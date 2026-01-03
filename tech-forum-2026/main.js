// 刪除這行：import './style.css'; 

import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AOS from 'aos';

// 初始化
AOS.init({
  duration: 1000,
  once: true,
});

console.log("樣式改由 CDN 載入，Vite 錯誤已排除！");