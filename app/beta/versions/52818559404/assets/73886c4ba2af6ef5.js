;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="f7775ad0-14c8-4420-a8c4-ce8003f22cfe",e._sentryDebugIdIdentifier="sentry-dbid-f7775ad0-14c8-4420-a8c4-ce8003f22cfe")}catch(e){}}();
import{a as e}from"./37fc107dca6a0bc3.js";import{$i as p,$t as v,Bi as y,Gt as i,Hi as a,Hr as o,Ii as s,Ji as c,Jt as l,Mi as u,Ut as ee,V,Vt as f,Wi as t,Xi as m,Yi as h,Yt as g,Zi as _,Zt as te,ea as n,ki as r,na as b,ni as x,qt as S}from"./747388da5d5d4eed.js";import{t as C}from"./6d550098b17b5029.js";var w=e(b(),1),T=function(e,t){let n=_(t?.client),[r,i]=w.useState(()=>E(n)),o=w.useRef({result:r,mutationId:0,isMounted:!0,client:n,mutation:e,options:t});a(()=>{Object.assign(o.current,{client:n,options:t,mutation:e})});let s=w.useCallback((e={})=>{let{options:t,mutation:n}=o.current,r={...t,mutation:n},a=e.client||o.current.client,s=typeof e.context==`function`?e.context(t?.context):e.context;!o.current.result.loading&&o.current.isMounted&&i(o.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:a});let l=++o.current.mutationId,u=h(r,{...e,context:s});return c(a.mutate(u).then(t=>{let{data:n,error:r}=t,s=e.onError||o.current.options?.onError;if(r&&s&&s(r,u),l===o.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:a};o.current.isMounted&&!m(o.current.result,e)&&i(o.current.result=e)}let c=e.onCompleted||o.current.options?.onCompleted;return r||c?.(t.data,u),t},t=>{if(l===o.current.mutationId&&o.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:a};m(o.current.result,e)||i(o.current.result=e)}let n=e.onError||o.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(o.current.isMounted){let e=E(o.current.client);Object.assign(o.current,{mutationId:0,result:e}),i(e)}},[]);return w.useEffect(()=>{let e=o.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[s,{reset:l,...r}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=n(),O=`userProfileModal-module__profileMetaContainer__AMCtjR`,k=`userProfileModal-module__bannerBackground__TT0ug1`,A=`userProfileModal-module__bannerImage__uadiFX`,j=`userProfileModal-module__bannerGradient__A3Mw8t`,M=`userProfileModal-module__dateCreate__H2NpFB`,N=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,P=`userProfileModal-module__userInfo__X4gpYY`,F=`userProfileModal-module__userImage__pD-56A`,I=`userProfileModal-module__avatarWrapper__4yhJg4`,L=`userProfileModal-module__userName__rGzboQ`,R=`userProfileModal-module__userBadges__kpgNZm`,z=`userProfileModal-module__badge__D5pDer`,B=`userProfileModal-module__userUsername__H4mg-n`,d=`userProfileModal-module__userButtons__RCIDfs`,H=`userProfileModal-module__profileRelationship__qoK7-T`,U=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,ne=`userProfileModal-module__userStatusInfo__hXXvyd`,W=`userProfileModal-module__hoverEffect__SKyQ3n`,G=`userProfileModal-module__titleHeader__yGK7sK`,K=`userProfileModal-module__descriptionHeader__vqZKyp`,q=`userProfileModal-module__achievementsSection__XNEoVm`,J=`userProfileModal-module__userPageDown__fJ520k`,Y=`userProfileModal-module__warning__8waA-6`,X=`userProfileModal-module__title__zrMzit`,Z=`userProfileModal-module__description__nNPWf6`,re=`userProfileModal-module__warnDot__zrAOXf`,ie=`userProfileModal-module__pulsingDot__Zo14IL`,ae=`userProfileModal-module__achievementsList__rehk42`,oe=`userProfileModal-module__achievementsListContainer__7jSxv9`,se=`userProfileModal-module__achievementsListTitle__OROFBg`,Q=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ce=`userProfileModal-module__loadingContainer__XBXS-H`,le=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=r();function ue({userId:e,initialFriendship:t}){let{t:n}=p(),r=_(),a={userId:e},{data:s,loading:c,error:u,refetch:V}=y(i,{variables:a,fetchPolicy:`network-only`}),[f]=T(l,{refetchQueries:[S]}),[m]=T(g,{refetchQueries:[S]}),[h,b]=w.useState(!1),[x,E]=w.useState(),D=s?s.friendship:t,O=!!s||t!==void 0;ee(V,e);let k=async e=>{b(!0),E(void 0);try{e===`SEND`?await f({variables:a}):D&&await m({variables:{friendshipId:D.id,action:e}}),v(r),await V()}catch(e){E(te(e))}finally{b(!1)}},A=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:h,onClick:()=>void k(e),children:t});return $.jsxs(`div`,{className:H,children:[$.jsxs(`div`,{className:U,children:[c&&!O&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),u&&!O&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void V().catch(()=>void 0),children:n(`pages.friends.retry`)}),O&&!D&&$.jsx(C,{size:`sm`,icon:$.jsx(o,{}),uppercase:!1,disabled:h,onClick:()=>void k(`SEND`),children:n(`profile.friendButton.addFriend`)}),D?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[A(`ACCEPT`,n(`pages.friends.accept`)),A(`DECLINE`,n(`pages.friends.decline`))]}),D?.kind===`OUTGOING`&&A(`CANCEL`,n(`pages.friends.cancel`)),D?.kind===`FRIENDS`&&A(`REMOVE`,n(`pages.friends.remove`))]}),(x||u)&&$.jsx(`span`,{role:`alert`,children:n(x??`profile.friendButton.actionError`)}),D?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function de(e){let t=D.c(8),{userProfile:n,user:r,profileName:i,initialFriendship:a}=e,{t:o}=p(),{available:s}=f(),c;if(n.id===r.id||V(i,r)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(x,{}),t[0]=e):e=t[0],t[1]===o?n=t[2]:(n=o(`profile.friendButton.editProfile`),t[1]=o,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(C,{icon:e,uppercase:!1,onClick:et,children:n}),t[3]=n,t[4]=r),r}return s?(t[5]!==a||t[6]!==n.id?(c=$.jsx(ue,{userId:n.id,initialFriendship:a},n.id),t[5]=a,t[6]=n.id,t[7]=c):c=t[7],c):null}function et(){u.system.openExternal(`${s.WEBSITE_URL}/settings`)}var tt=t`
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
`;export{ne as A,G as C,P as D,F as E,re as M,Y as N,L as O,T as P,X as S,d as T,ce as _,se as a,O as b,z as c,A as d,M as f,W as g,K as h,oe as i,B as j,J as k,k as l,Z as m,de as n,q as o,N as p,ae as r,I as s,tt as t,j as u,Q as v,R as w,ie as x,le as y};
//# debugId=f7775ad0-14c8-4420-a8c4-ce8003f22cfe
