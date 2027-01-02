;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="9bde6461-8d4a-4de3-9282-9c2df7371622",e._sentryDebugIdIdentifier="sentry-dbid-9bde6461-8d4a-4de3-9282-9c2df7371622")}catch(e){}}();
import{a as e}from"./37fc107dca6a0bc3.js";import{$i as m,Ai as t,Bi as y,Hi as i,Ht as a,Ii as o,Ji as s,Jt as c,Kt as l,Ni as u,Qt as d,Ur as f,V,Wi as n,Wt as ee,Xi as h,Xt as g,Yi as _,Yt as te,Zi as v,ea as r,en as b,na as x,ri as S}from"./f51e7eabbd1ef64c.js";import{t as C}from"./d8ca28db62b496b9.js";var w=e(x(),1),T=function(e,t){let n=v(t?.client),[r,a]=w.useState(()=>E(n)),o=w.useRef({result:r,mutationId:0,isMounted:!0,client:n,mutation:e,options:t});i(()=>{Object.assign(o.current,{client:n,options:t,mutation:e})});let c=w.useCallback((e={})=>{let{options:t,mutation:n}=o.current,r={...t,mutation:n},i=e.client||o.current.client,c=typeof e.context==`function`?e.context(t?.context):e.context;!o.current.result.loading&&o.current.isMounted&&a(o.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:i});let l=++o.current.mutationId,u=_(r,{...e,context:c});return s(i.mutate(u).then(t=>{let{data:n,error:r}=t,s=e.onError||o.current.options?.onError;if(r&&s&&s(r,u),l===o.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:i};o.current.isMounted&&!h(o.current.result,e)&&a(o.current.result=e)}let c=e.onCompleted||o.current.options?.onCompleted;return r||c?.(t.data,u),t},t=>{if(l===o.current.mutationId&&o.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:i};h(o.current.result,e)||a(o.current.result=e)}let n=e.onError||o.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(o.current.isMounted){let e=E(o.current.client);Object.assign(o.current,{mutationId:0,result:e}),a(e)}},[]);return w.useEffect(()=>{let e=o.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[c,{reset:l,...r}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=r(),O=`userProfileModal-module__profileMetaContainer__AMCtjR`,k=`userProfileModal-module__bannerBackground__TT0ug1`,A=`userProfileModal-module__bannerImage__uadiFX`,j=`userProfileModal-module__bannerGradient__A3Mw8t`,M=`userProfileModal-module__dateCreate__H2NpFB`,N=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,P=`userProfileModal-module__userInfo__X4gpYY`,F=`userProfileModal-module__userImage__pD-56A`,I=`userProfileModal-module__avatarWrapper__4yhJg4`,L=`userProfileModal-module__userName__rGzboQ`,R=`userProfileModal-module__userBadges__kpgNZm`,z=`userProfileModal-module__badge__D5pDer`,B=`userProfileModal-module__userUsername__H4mg-n`,p=`userProfileModal-module__userButtons__RCIDfs`,H=`userProfileModal-module__profileRelationship__qoK7-T`,U=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,W=`userProfileModal-module__userStatusInfo__hXXvyd`,G=`userProfileModal-module__hoverEffect__SKyQ3n`,ne=`userProfileModal-module__titleHeader__yGK7sK`,K=`userProfileModal-module__descriptionHeader__vqZKyp`,q=`userProfileModal-module__achievementsSection__XNEoVm`,J=`userProfileModal-module__userPageDown__fJ520k`,Y=`userProfileModal-module__warning__8waA-6`,X=`userProfileModal-module__title__zrMzit`,Z=`userProfileModal-module__description__nNPWf6`,re=`userProfileModal-module__warnDot__zrAOXf`,ie=`userProfileModal-module__pulsingDot__Zo14IL`,ae=`userProfileModal-module__achievementsList__rehk42`,oe=`userProfileModal-module__achievementsListContainer__7jSxv9`,se=`userProfileModal-module__achievementsListTitle__OROFBg`,Q=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ce=`userProfileModal-module__loadingContainer__XBXS-H`,le=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=t();function ue({userId:e,initialFriendship:t}){let{t:n}=m(),r=v(),i={userId:e},{data:a,loading:o,error:s,refetch:u}=y(l,{variables:i,fetchPolicy:`network-only`}),[V]=T(te,{refetchQueries:[c]}),[h]=T(g,{refetchQueries:[c]}),[_,x]=w.useState(!1),[S,E]=w.useState(),D=a?a.friendship:t,O=!!a||t!==void 0;ee(u,e);let k=async e=>{x(!0),E(void 0);try{e===`SEND`?await V({variables:i}):D&&await h({variables:{friendshipId:D.id,action:e}}),b(r),await u()}catch(e){E(d(e))}finally{x(!1)}},A=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:_,onClick:()=>void k(e),children:t});return $.jsxs(`div`,{className:H,children:[$.jsxs(`div`,{className:U,children:[o&&!O&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),s&&!O&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void u().catch(()=>void 0),children:n(`pages.friends.retry`)}),O&&!D&&$.jsx(C,{size:`sm`,icon:$.jsx(f,{}),uppercase:!1,disabled:_,onClick:()=>void k(`SEND`),children:n(`profile.friendButton.addFriend`)}),D?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[A(`ACCEPT`,n(`pages.friends.accept`)),A(`DECLINE`,n(`pages.friends.decline`))]}),D?.kind===`OUTGOING`&&A(`CANCEL`,n(`pages.friends.cancel`)),D?.kind===`FRIENDS`&&A(`REMOVE`,n(`pages.friends.remove`))]}),(S||s)&&$.jsx(`span`,{role:`alert`,children:n(S??`profile.friendButton.actionError`)}),D?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function de(e){let t=D.c(8),{userProfile:n,user:r,profileName:i,initialFriendship:o}=e,{t:s}=m(),{available:c}=a(),l;if(n.id===r.id||V(i,r)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(S,{}),t[0]=e):e=t[0],t[1]===s?n=t[2]:(n=s(`profile.friendButton.editProfile`),t[1]=s,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(C,{icon:e,uppercase:!1,onClick:et,children:n}),t[3]=n,t[4]=r),r}return c?(t[5]!==o||t[6]!==n.id?(l=$.jsx(ue,{userId:n.id,initialFriendship:o},n.id),t[5]=o,t[6]=n.id,t[7]=l):l=t[7],l):null}function et(){u.system.openExternal(`${o.WEBSITE_URL}/settings`)}var tt=n`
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
`;export{W as A,ne as C,P as D,F as E,re as M,Y as N,L as O,T as P,X as S,p as T,ce as _,se as a,O as b,z as c,A as d,M as f,G as g,K as h,oe as i,B as j,J as k,k as l,Z as m,de as n,q as o,N as p,ae as r,I as s,tt as t,j as u,Q as v,R as w,ie as x,le as y};
//# debugId=9bde6461-8d4a-4de3-9282-9c2df7371622
