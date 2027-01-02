
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="e72fdc0c-6bc4-57ad-a48e-03cd34359f7f")}catch(e){}}();
function e(e){if(e===1)return 100;let t=100;for(let n=2;n<=e;n++)t+=100+n*5;return t}function t(t){let n=Math.max(0,Math.floor(t||0)),r=1,i=0,a=e(r);for(;n>=a;)r++,i=a,a=e(r);return{totalPoints:n,currentLevel:r,progressInCurrentLevel:n-i,currentLevelThreshold:a-i}}function n(e){return t(e?.levelInfoV2?.totalPoints??0)}export{n as t};
//# debugId=e72fdc0c-6bc4-57ad-a48e-03cd34359f7f
