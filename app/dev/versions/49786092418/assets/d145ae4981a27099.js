
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="674f92e4-a379-5af6-931b-3cfb410b0191")}catch(e){}}();
import{a as e}from"./dde34e0e836ab226.js";import{At as t,B as n,Ci as r,Dr as i,Dt as a,Mt as o,Ot as s,St as c,Tt as l,_i as u,bi as d,ci as ee,di as f,gi as p,hi as m,hr as te,ii as h,jt as g,kt as _,li as v,oi as y,ti as b,vi as x,xi as S}from"./1d7a68fd1680d017.js";import{t as C}from"./5dcd3040f960fe79.js";var w=e(r(),1),T=function(e,t){let n=x(t?.client),[r,i]=w.useState(()=>E(n)),a=w.useRef({result:r,mutationId:0,isMounted:!0,client:n,mutation:e,options:t});v(()=>{Object.assign(a.current,{client:n,options:t,mutation:e})});let o=w.useCallback((e={})=>{let{options:t,mutation:n}=a.current,r={...t,mutation:n},o=e.client||a.current.client,s=typeof e.context==`function`?e.context(t?.context):e.context;!a.current.result.loading&&a.current.isMounted&&i(a.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:o});let c=++a.current.mutationId,l=p(r,{...e,context:s});return m(o.mutate(l).then(t=>{let{data:n,error:r}=t,s=e.onError||a.current.options?.onError;if(r&&s&&s(r,l),c===a.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:o};a.current.isMounted&&!u(a.current.result,e)&&i(a.current.result=e)}let d=e.onCompleted||a.current.options?.onCompleted;return r||d?.(t.data,l),t},t=>{if(c===a.current.mutationId&&a.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:o};u(a.current.result,e)||i(a.current.result=e)}let n=e.onError||a.current.options?.onError;throw n&&n(t,l),t}))},[]),s=w.useCallback(()=>{if(a.current.isMounted){let e=E(a.current.client);Object.assign(a.current,{mutationId:0,result:e}),i(e)}},[]);return w.useEffect(()=>{let e=a.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[o,{reset:s,...r}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=S();function O(e,t){let n=(0,D.c)(7),{notifications:r}=c(),i;n[0]!==r||n[1]!==t?(i=r.find(e=>(e.type===`friend.requested`||e.type===`friend.accepted`)&&(!t||e.payload?.userId===t))?.id,n[0]=r,n[1]=t,n[2]=i):i=n[2];let a=i,o=(0,w.useRef)(a),s,l;n[3]!==a||n[4]!==e?(s=()=>{a&&a!==o.current&&(o.current=a,e().catch(k))},l=[a,e],n[3]=a,n[4]=e,n[5]=s,n[6]=l):(s=n[5],l=n[6]),(0,w.useEffect)(s,l)}function k(){}var A=`userProfileModal-module__profileMetaContainer__AMCtjR`,j=`userProfileModal-module__bannerBackground__TT0ug1`,M=`userProfileModal-module__bannerImage__uadiFX`,N=`userProfileModal-module__bannerGradient__A3Mw8t`,P=`userProfileModal-module__dateCreate__H2NpFB`,F=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,I=`userProfileModal-module__userInfo__X4gpYY`,L=`userProfileModal-module__userImage__pD-56A`,R=`userProfileModal-module__avatarWrapper__4yhJg4`,z=`userProfileModal-module__userName__rGzboQ`,B=`userProfileModal-module__userBadges__kpgNZm`,V=`userProfileModal-module__badge__D5pDer`,H=`userProfileModal-module__userUsername__H4mg-n`,U=`userProfileModal-module__userButtons__RCIDfs`,W=`userProfileModal-module__profileRelationship__qoK7-T`,G=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,K=`userProfileModal-module__userStatusInfo__hXXvyd`,q=`userProfileModal-module__hoverEffect__SKyQ3n`,ne=`userProfileModal-module__titleHeader__yGK7sK`,J=`userProfileModal-module__descriptionHeader__vqZKyp`,Y=`userProfileModal-module__achievementsSection__XNEoVm`,X=`userProfileModal-module__userPageDown__fJ520k`,Z=`userProfileModal-module__warning__8waA-6`,re=`userProfileModal-module__title__zrMzit`,ie=`userProfileModal-module__description__nNPWf6`,ae=`userProfileModal-module__warnDot__zrAOXf`,oe=`userProfileModal-module__pulsingDot__Zo14IL`,se=`userProfileModal-module__achievementsList__rehk42`,Q=`userProfileModal-module__achievementsListContainer__7jSxv9`,ce=`userProfileModal-module__achievementsListTitle__OROFBg`,le=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ue=`userProfileModal-module__loadingContainer__XBXS-H`,de=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=b();function fe({userId:e}){let{t:n}=d(),r={userId:e},{data:i,loading:c,error:l,refetch:u}=ee(a,{variables:r,fetchPolicy:`network-only`}),[f]=T(t,{refetchQueries:[s,_]}),[p]=T(g,{refetchQueries:[s,_]}),[m,h]=(0,w.useState)(!1),[v,y]=(0,w.useState)(),b=i?.friendship;O(u,e);let x=async e=>{h(!0),y(void 0);try{e===`SEND`?await f({variables:r}):b&&await p({variables:{friendshipId:b.id,action:e}}),await u()}catch(e){y(o(e))}finally{h(!1)}},S=(e,t)=>(0,$.jsx)(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:m,onClick:()=>void x(e),children:t});return(0,$.jsxs)(`div`,{className:W,children:[(0,$.jsxs)(`div`,{className:G,children:[c&&!i&&(0,$.jsx)(`span`,{role:`status`,children:n(`pages.friends.loading`)}),l&&!i&&(0,$.jsx)(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void u().catch(()=>void 0),children:n(`pages.friends.retry`)}),i&&!b&&(0,$.jsx)(C,{size:`sm`,icon:(0,$.jsx)(te,{}),uppercase:!1,disabled:m,onClick:()=>void x(`SEND`),children:n(`profile.friendButton.addFriend`)}),b?.kind===`INCOMING`&&(0,$.jsxs)($.Fragment,{children:[S(`ACCEPT`,n(`pages.friends.accept`)),S(`DECLINE`,n(`pages.friends.decline`))]}),b?.kind===`OUTGOING`&&S(`CANCEL`,n(`pages.friends.cancel`)),b?.kind===`FRIENDS`&&S(`REMOVE`,n(`pages.friends.remove`))]}),(v||l)&&(0,$.jsx)(`span`,{role:`alert`,children:n(v??`profile.friendButton.actionError`)}),b?.kind===`OUTGOING`&&(0,$.jsx)(`span`,{children:n(`pages.friends.requestSent`)})]})}function pe(e){let t=(0,D.c)(7),{userProfile:r,user:a,profileName:o}=e,{t:s}=d(),{available:c}=l();if(r.id===a.id||n(o,a)){let e;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,$.jsx)(i,{}),t[0]=e):e=t[0];let n;t[1]===s?n=t[2]:(n=s(`profile.friendButton.editProfile`),t[1]=s,t[2]=n);let r;return t[3]===n?r=t[4]:(r=(0,$.jsx)(C,{icon:e,uppercase:!1,onClick:me,children:n}),t[3]=n,t[4]=r),r}if(!c)return null;let u;return t[5]===r.id?u=t[6]:(u=(0,$.jsx)(fe,{userId:r.id},r.id),t[5]=r.id,t[6]=u),u}function me(){h.system.openExternal(`${y.WEBSITE_URL}/settings`)}var he=f`
    query GetUserProfile($name: String!) {
        findUserByName(name: $name, newCalc: true) {
            id
            username
            nickname
            createdAt
            bannerHash
            bannerType
            avatarHash
            avatarType
            levelInfoV2 {
                totalPoints
            }
            badges {
                uuid
                name
                type
                level
            }
            subscription {
                uuid
                name
                type
                createdAt
                expireAt
            }
            userAchievements {
                achievement {
                    id
                }
                status
                progressCurrent
                progressTotal
                completedAt
                criteriaProgress {
                    id
                    name
                    isCompleted
                }
            }
            status
            currentTrack
        }
    }
`;export{K as A,ne as C,I as D,L as E,T as F,ae as M,Z as N,z as O,O as P,re as S,U as T,ue as _,ce as a,A as b,V as c,M as d,P as f,q as g,J as h,Q as i,H as j,X as k,j as l,ie as m,pe as n,Y as o,F as p,se as r,R as s,he as t,N as u,le as v,B as w,oe as x,de as y};
//# debugId=674f92e4-a379-5af6-931b-3cfb410b0191
