
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="74e84f2e-acf1-572b-97fa-4d027e32db30")}catch(e){}}();
import{a as e}from"./dde34e0e836ab226.js";import{Ai as t,B as n,Di as r,Ei as i,Ft as a,Ir as o,It as s,Lt as c,Mi as l,Nt as u,Ot as d,Pt as f,Rt as ee,Ti as p,_i as te,bi as m,hi as h,jt as g,ki as _,pi as v,ui as y,vi as b,wi as x,wr as S}from"./180f850ecd277cd6.js";import{t as C}from"./a0a167e279f6efc3.js";var w=e(l(),1),T=function(e,t){let n=r(t?.client),[a,o]=w.useState(()=>E(n)),s=w.useRef({result:a,mutationId:0,isMounted:!0,client:n,mutation:e,options:t});b(()=>{Object.assign(s.current,{client:n,options:t,mutation:e})});let c=w.useCallback((e={})=>{let{options:t,mutation:n}=s.current,r={...t,mutation:n},a=e.client||s.current.client,c=typeof e.context==`function`?e.context(t?.context):e.context;!s.current.result.loading&&s.current.isMounted&&o(s.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:a});let l=++s.current.mutationId,u=p(r,{...e,context:c});return x(a.mutate(u).then(t=>{let{data:n,error:r}=t,c=e.onError||s.current.options?.onError;if(r&&c&&c(r,u),l===s.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:a};s.current.isMounted&&!i(s.current.result,e)&&o(s.current.result=e)}let d=e.onCompleted||s.current.options?.onCompleted;return r||d?.(t.data,u),t},t=>{if(l===s.current.mutationId&&s.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:a};i(s.current.result,e)||o(s.current.result=e)}let n=e.onError||s.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(s.current.isMounted){let e=E(s.current.client);Object.assign(s.current,{mutationId:0,result:e}),o(e)}},[]);return w.useEffect(()=>{let e=s.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[c,{reset:l,...a}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=t();function O(e,t){let n=D.c(7),{notifications:r}=d(),i;n[0]!==r||n[1]!==t?(i=r.find(e=>(e.type===`friend.requested`||e.type===`friend.accepted`)&&(!t||e.payload?.userId===t))?.id,n[0]=r,n[1]=t,n[2]=i):i=n[2];let a=i,o=w.useRef(a),s,c;n[3]!==a||n[4]!==e?(s=()=>{a&&a!==o.current&&(o.current=a,e().catch(k))},c=[a,e],n[3]=a,n[4]=e,n[5]=s,n[6]=c):(s=n[5],c=n[6]),w.useEffect(s,c)}function k(){}var A=`userProfileModal-module__profileMetaContainer__AMCtjR`,j=`userProfileModal-module__bannerBackground__TT0ug1`,M=`userProfileModal-module__bannerImage__uadiFX`,N=`userProfileModal-module__bannerGradient__A3Mw8t`,P=`userProfileModal-module__dateCreate__H2NpFB`,F=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,I=`userProfileModal-module__userInfo__X4gpYY`,L=`userProfileModal-module__userImage__pD-56A`,R=`userProfileModal-module__avatarWrapper__4yhJg4`,z=`userProfileModal-module__userName__rGzboQ`,B=`userProfileModal-module__userBadges__kpgNZm`,V=`userProfileModal-module__badge__D5pDer`,H=`userProfileModal-module__userUsername__H4mg-n`,U=`userProfileModal-module__userButtons__RCIDfs`,W=`userProfileModal-module__profileRelationship__qoK7-T`,G=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,K=`userProfileModal-module__userStatusInfo__hXXvyd`,q=`userProfileModal-module__hoverEffect__SKyQ3n`,ne=`userProfileModal-module__titleHeader__yGK7sK`,J=`userProfileModal-module__descriptionHeader__vqZKyp`,Y=`userProfileModal-module__achievementsSection__XNEoVm`,X=`userProfileModal-module__userPageDown__fJ520k`,Z=`userProfileModal-module__warning__8waA-6`,re=`userProfileModal-module__title__zrMzit`,ie=`userProfileModal-module__description__nNPWf6`,ae=`userProfileModal-module__warnDot__zrAOXf`,oe=`userProfileModal-module__pulsingDot__Zo14IL`,se=`userProfileModal-module__achievementsList__rehk42`,Q=`userProfileModal-module__achievementsListContainer__7jSxv9`,ce=`userProfileModal-module__achievementsListTitle__OROFBg`,le=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ue=`userProfileModal-module__loadingContainer__XBXS-H`,de=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=y();function et({userId:e,initialFriendship:t}){let{t:n}=_(),r={userId:e},{data:i,loading:o,error:l,refetch:d}=te(u,{variables:r,fetchPolicy:`network-only`}),[p]=T(s,{refetchQueries:[f,a]}),[m]=T(c,{refetchQueries:[f,a]}),[h,g]=w.useState(!1),[v,y]=w.useState(),b=i?i.friendship:t,x=!!i||t!==void 0;O(d,e);let E=async e=>{g(!0),y(void 0);try{e===`SEND`?await p({variables:r}):b&&await m({variables:{friendshipId:b.id,action:e}}),await d()}catch(e){y(ee(e))}finally{g(!1)}},D=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:h,onClick:()=>void E(e),children:t});return $.jsxs(`div`,{className:W,children:[$.jsxs(`div`,{className:G,children:[o&&!x&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),l&&!x&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void d().catch(()=>void 0),children:n(`pages.friends.retry`)}),x&&!b&&$.jsx(C,{size:`sm`,icon:$.jsx(S,{}),uppercase:!1,disabled:h,onClick:()=>void E(`SEND`),children:n(`profile.friendButton.addFriend`)}),b?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[D(`ACCEPT`,n(`pages.friends.accept`)),D(`DECLINE`,n(`pages.friends.decline`))]}),b?.kind===`OUTGOING`&&D(`CANCEL`,n(`pages.friends.cancel`)),b?.kind===`FRIENDS`&&D(`REMOVE`,n(`pages.friends.remove`))]}),(v||l)&&$.jsx(`span`,{role:`alert`,children:n(v??`profile.friendButton.actionError`)}),b?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function tt(e){let t=D.c(8),{userProfile:r,user:i,profileName:a,initialFriendship:s}=e,{t:c}=_(),{available:l}=g(),u;if(r.id===i.id||n(a,i)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(o,{}),t[0]=e):e=t[0],t[1]===c?n=t[2]:(n=c(`profile.friendButton.editProfile`),t[1]=c,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(C,{icon:e,uppercase:!1,onClick:nt,children:n}),t[3]=n,t[4]=r),r}return l?(t[5]!==s||t[6]!==r.id?(u=$.jsx(et,{userId:r.id,initialFriendship:s},r.id),t[5]=s,t[6]=r.id,t[7]=u):u=t[7],u):null}function nt(){v.system.openExternal(`${h.WEBSITE_URL}/settings`)}var rt=m`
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
`;export{K as A,ne as C,I as D,L as E,T as F,ae as M,Z as N,z as O,O as P,re as S,U as T,ue as _,ce as a,A as b,V as c,M as d,P as f,q as g,J as h,Q as i,H as j,X as k,j as l,ie as m,tt as n,Y as o,F as p,se as r,R as s,rt as t,N as u,le as v,B as w,oe as x,de as y};
//# debugId=74e84f2e-acf1-572b-97fa-4d027e32db30
