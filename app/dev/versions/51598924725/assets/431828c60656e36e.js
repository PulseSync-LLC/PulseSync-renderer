
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="e2eba9bc-6392-5110-89a3-3824e1c93de1")}catch(e){}}();
import{a as e}from"./dde34e0e836ab226.js";import{Bi as t,Bt as n,Di as r,Fi as i,Gi as a,Gt as o,Hi as s,It as c,Jr as l,Lt as u,Ni as d,Pr as ee,Pt as f,Ut as p,V as m,Vi as h,Vt as te,Wi as g,ji as _,qi as v,wi as y,xi as b,zi as x,zt as S}from"./72d9db1b13b4736a.js";import{t as C}from"./55424ddea6b14d5e.js";var w=e(v(),1),T=function(e,n){let r=s(n?.client),[i,a]=w.useState(()=>E(r)),o=w.useRef({result:i,mutationId:0,isMounted:!0,client:r,mutation:e,options:n});d(()=>{Object.assign(o.current,{client:r,options:n,mutation:e})});let c=w.useCallback((e={})=>{let{options:n,mutation:r}=o.current,i={...n,mutation:r},s=e.client||o.current.client,c=typeof e.context==`function`?e.context(n?.context):e.context;!o.current.result.loading&&o.current.isMounted&&a(o.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:s});let l=++o.current.mutationId,u=t(i,{...e,context:c});return x(s.mutate(u).then(t=>{let{data:n,error:r}=t,i=e.onError||o.current.options?.onError;if(r&&i&&i(r,u),l===o.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:s};o.current.isMounted&&!h(o.current.result,e)&&a(o.current.result=e)}let c=e.onCompleted||o.current.options?.onCompleted;return r||c?.(t.data,u),t},t=>{if(l===o.current.mutationId&&o.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:s};h(o.current.result,e)||a(o.current.result=e)}let n=e.onError||o.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(o.current.isMounted){let e=E(o.current.client);Object.assign(o.current,{mutationId:0,result:e}),a(e)}},[]);return w.useEffect(()=>{let e=o.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[c,{reset:l,...i}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=a(),O=`userProfileModal-module__profileMetaContainer__AMCtjR`,k=`userProfileModal-module__bannerBackground__TT0ug1`,A=`userProfileModal-module__bannerImage__uadiFX`,j=`userProfileModal-module__bannerGradient__A3Mw8t`,M=`userProfileModal-module__dateCreate__H2NpFB`,N=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,P=`userProfileModal-module__userInfo__X4gpYY`,F=`userProfileModal-module__userImage__pD-56A`,I=`userProfileModal-module__avatarWrapper__4yhJg4`,L=`userProfileModal-module__userName__rGzboQ`,R=`userProfileModal-module__userBadges__kpgNZm`,z=`userProfileModal-module__badge__D5pDer`,B=`userProfileModal-module__userUsername__H4mg-n`,V=`userProfileModal-module__userButtons__RCIDfs`,H=`userProfileModal-module__profileRelationship__qoK7-T`,U=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,W=`userProfileModal-module__userStatusInfo__hXXvyd`,ne=`userProfileModal-module__hoverEffect__SKyQ3n`,G=`userProfileModal-module__titleHeader__yGK7sK`,K=`userProfileModal-module__descriptionHeader__vqZKyp`,q=`userProfileModal-module__achievementsSection__XNEoVm`,J=`userProfileModal-module__userPageDown__fJ520k`,Y=`userProfileModal-module__warning__8waA-6`,X=`userProfileModal-module__title__zrMzit`,Z=`userProfileModal-module__description__nNPWf6`,re=`userProfileModal-module__warnDot__zrAOXf`,ie=`userProfileModal-module__pulsingDot__Zo14IL`,ae=`userProfileModal-module__achievementsList__rehk42`,oe=`userProfileModal-module__achievementsListContainer__7jSxv9`,se=`userProfileModal-module__achievementsListTitle__OROFBg`,Q=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ce=`userProfileModal-module__loadingContainer__XBXS-H`,le=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=b();function ue({userId:e,initialFriendship:t}){let{t:r}=g(),i=s(),a={userId:e},{data:l,loading:d,error:f,refetch:m}=_(u,{variables:a,fetchPolicy:`network-only`}),[h]=T(n,{refetchQueries:[S]}),[v]=T(te,{refetchQueries:[S]}),[y,b]=w.useState(!1),[x,E]=w.useState(),D=l?l.friendship:t,O=!!l||t!==void 0;c(m,e);let k=async e=>{b(!0),E(void 0);try{e===`SEND`?await h({variables:a}):D&&await v({variables:{friendshipId:D.id,action:e}}),o(i),await m()}catch(e){E(p(e))}finally{b(!1)}},A=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:y,onClick:()=>void k(e),children:t});return $.jsxs(`div`,{className:H,children:[$.jsxs(`div`,{className:U,children:[d&&!O&&$.jsx(`span`,{role:`status`,children:r(`pages.friends.loading`)}),f&&!O&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void m().catch(()=>void 0),children:r(`pages.friends.retry`)}),O&&!D&&$.jsx(C,{size:`sm`,icon:$.jsx(ee,{}),uppercase:!1,disabled:y,onClick:()=>void k(`SEND`),children:r(`profile.friendButton.addFriend`)}),D?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[A(`ACCEPT`,r(`pages.friends.accept`)),A(`DECLINE`,r(`pages.friends.decline`))]}),D?.kind===`OUTGOING`&&A(`CANCEL`,r(`pages.friends.cancel`)),D?.kind===`FRIENDS`&&A(`REMOVE`,r(`pages.friends.remove`))]}),(x||f)&&$.jsx(`span`,{role:`alert`,children:r(x??`profile.friendButton.actionError`)}),D?.kind===`OUTGOING`&&$.jsx(`span`,{children:r(`pages.friends.requestSent`)})]})}function de(e){let t=D.c(8),{userProfile:n,user:r,profileName:i,initialFriendship:a}=e,{t:o}=g(),{available:s}=f(),c;if(n.id===r.id||m(i,r)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(l,{}),t[0]=e):e=t[0],t[1]===o?n=t[2]:(n=o(`profile.friendButton.editProfile`),t[1]=o,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(C,{icon:e,uppercase:!1,onClick:et,children:n}),t[3]=n,t[4]=r),r}return s?(t[5]!==a||t[6]!==n.id?(c=$.jsx(ue,{userId:n.id,initialFriendship:a},n.id),t[5]=a,t[6]=n.id,t[7]=c):c=t[7],c):null}function et(){y.system.openExternal(`${r.WEBSITE_URL}/settings`)}var tt=i`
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
`;export{W as A,G as C,P as D,F as E,re as M,Y as N,L as O,T as P,X as S,V as T,ce as _,se as a,O as b,z as c,A as d,M as f,ne as g,K as h,oe as i,B as j,J as k,k as l,Z as m,de as n,q as o,N as p,ae as r,I as s,tt as t,j as u,Q as v,R as w,ie as x,le as y};
//# debugId=e2eba9bc-6392-5110-89a3-3824e1c93de1
