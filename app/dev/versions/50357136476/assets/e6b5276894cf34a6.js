
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="fbddc79c-9f32-517d-a73f-80f01b162460")}catch(e){}}();
import{a as e}from"./dde34e0e836ab226.js";import{Ci as t,Ei as n,Ft as r,It as i,Lr as a,Lt as o,Nt as s,Oi as c,Ot as l,Pt as u,R as d,Rt as f,Ti as p,_i as m,fi as h,gi as ee,ji as g,jt as _,ki as v,li as y,mi as b,wi as x,wr as te,yi as S}from"./ea77cbe5ab21150c.js";import{t as C}from"./1fae7253af2e28c8.js";var w=e(g(),1),T=function(e,r){let i=n(r?.client),[a,o]=w.useState(()=>E(i)),s=w.useRef({result:a,mutationId:0,isMounted:!0,client:i,mutation:e,options:r});m(()=>{Object.assign(s.current,{client:i,options:r,mutation:e})});let c=w.useCallback((e={})=>{let{options:n,mutation:r}=s.current,i={...n,mutation:r},a=e.client||s.current.client,c=typeof e.context==`function`?e.context(n?.context):e.context;!s.current.result.loading&&s.current.isMounted&&o(s.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:a});let l=++s.current.mutationId,u=x(i,{...e,context:c});return t(a.mutate(u).then(t=>{let{data:n,error:r}=t,i=e.onError||s.current.options?.onError;if(r&&i&&i(r,u),l===s.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:a};s.current.isMounted&&!p(s.current.result,e)&&o(s.current.result=e)}let c=e.onCompleted||s.current.options?.onCompleted;return r||c?.(t.data,u),t},t=>{if(l===s.current.mutationId&&s.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:a};p(s.current.result,e)||o(s.current.result=e)}let n=e.onError||s.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(s.current.isMounted){let e=E(s.current.client);Object.assign(s.current,{mutationId:0,result:e}),o(e)}},[]);return w.useEffect(()=>{let e=s.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[c,{reset:l,...a}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=v();function O(e,t){let n=D.c(7),{notifications:r}=l(),i;n[0]!==r||n[1]!==t?(i=r.find(e=>(e.type===`friend.requested`||e.type===`friend.accepted`)&&(!t||e.payload?.userId===t))?.id,n[0]=r,n[1]=t,n[2]=i):i=n[2];let a=i,o=w.useRef(a),s,c;n[3]!==a||n[4]!==e?(s=()=>{a&&a!==o.current&&(o.current=a,e().catch(k))},c=[a,e],n[3]=a,n[4]=e,n[5]=s,n[6]=c):(s=n[5],c=n[6]),w.useEffect(s,c)}function k(){}var A=`userProfileModal-module__profileMetaContainer__AMCtjR`,j=`userProfileModal-module__bannerBackground__TT0ug1`,M=`userProfileModal-module__bannerImage__uadiFX`,N=`userProfileModal-module__bannerGradient__A3Mw8t`,P=`userProfileModal-module__dateCreate__H2NpFB`,F=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,I=`userProfileModal-module__userInfo__X4gpYY`,L=`userProfileModal-module__userImage__pD-56A`,R=`userProfileModal-module__avatarWrapper__4yhJg4`,z=`userProfileModal-module__userName__rGzboQ`,B=`userProfileModal-module__userBadges__kpgNZm`,V=`userProfileModal-module__badge__D5pDer`,H=`userProfileModal-module__userUsername__H4mg-n`,U=`userProfileModal-module__userButtons__RCIDfs`,W=`userProfileModal-module__profileRelationship__qoK7-T`,G=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,K=`userProfileModal-module__userStatusInfo__hXXvyd`,q=`userProfileModal-module__hoverEffect__SKyQ3n`,ne=`userProfileModal-module__titleHeader__yGK7sK`,J=`userProfileModal-module__descriptionHeader__vqZKyp`,Y=`userProfileModal-module__achievementsSection__XNEoVm`,X=`userProfileModal-module__userPageDown__fJ520k`,Z=`userProfileModal-module__warning__8waA-6`,re=`userProfileModal-module__title__zrMzit`,ie=`userProfileModal-module__description__nNPWf6`,ae=`userProfileModal-module__warnDot__zrAOXf`,oe=`userProfileModal-module__pulsingDot__Zo14IL`,se=`userProfileModal-module__achievementsList__rehk42`,Q=`userProfileModal-module__achievementsListContainer__7jSxv9`,ce=`userProfileModal-module__achievementsListTitle__OROFBg`,le=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ue=`userProfileModal-module__loadingContainer__XBXS-H`,de=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=y();function et({userId:e,initialFriendship:t}){let{t:n}=c(),a={userId:e},{data:l,loading:d,error:p,refetch:m}=ee(s,{variables:a,fetchPolicy:`network-only`}),[h]=T(i,{refetchQueries:[u,r]}),[g]=T(o,{refetchQueries:[u,r]}),[_,v]=w.useState(!1),[y,b]=w.useState(),x=l?l.friendship:t,S=!!l||t!==void 0;O(m,e);let E=async e=>{v(!0),b(void 0);try{e===`SEND`?await h({variables:a}):x&&await g({variables:{friendshipId:x.id,action:e}}),await m()}catch(e){b(f(e))}finally{v(!1)}},D=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:_,onClick:()=>void E(e),children:t});return $.jsxs(`div`,{className:W,children:[$.jsxs(`div`,{className:G,children:[d&&!S&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),p&&!S&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void m().catch(()=>void 0),children:n(`pages.friends.retry`)}),S&&!x&&$.jsx(C,{size:`sm`,icon:$.jsx(te,{}),uppercase:!1,disabled:_,onClick:()=>void E(`SEND`),children:n(`profile.friendButton.addFriend`)}),x?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[D(`ACCEPT`,n(`pages.friends.accept`)),D(`DECLINE`,n(`pages.friends.decline`))]}),x?.kind===`OUTGOING`&&D(`CANCEL`,n(`pages.friends.cancel`)),x?.kind===`FRIENDS`&&D(`REMOVE`,n(`pages.friends.remove`))]}),(y||p)&&$.jsx(`span`,{role:`alert`,children:n(y??`profile.friendButton.actionError`)}),x?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function tt(e){let t=D.c(8),{userProfile:n,user:r,profileName:i,initialFriendship:o}=e,{t:s}=c(),{available:l}=_(),u;if(n.id===r.id||d(i,r)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(a,{}),t[0]=e):e=t[0],t[1]===s?n=t[2]:(n=s(`profile.friendButton.editProfile`),t[1]=s,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(C,{icon:e,uppercase:!1,onClick:nt,children:n}),t[3]=n,t[4]=r),r}return l?(t[5]!==o||t[6]!==n.id?(u=$.jsx(et,{userId:n.id,initialFriendship:o},n.id),t[5]=o,t[6]=n.id,t[7]=u):u=t[7],u):null}function nt(){h.system.openExternal(`${b.WEBSITE_URL}/settings`)}var rt=S`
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
//# debugId=fbddc79c-9f32-517d-a73f-80f01b162460
