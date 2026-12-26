
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="cd2204bc-c5b2-56a0-a951-845e3bfdb314")}catch(e){}}();
import{a as e}from"./dde34e0e836ab226.js";import{Ai as t,Br as n,Bt as r,Ci as i,Dr as a,Fi as o,Ft as s,It as c,Li as l,Mi as u,Mt as d,Pi as f,Pt as p,R as m,Rt as ee,Ti as h,_i as g,fi as _,hi as v,ji as y,jt as te,ki as b,kt as x,xi as S}from"./0cbcff6e6d958a7a.js";import{t as C}from"./90243c25ce26b856.js";var w=e(l(),1),T=function(e,n){let r=u(n?.client),[a,o]=w.useState(()=>E(r)),s=w.useRef({result:a,mutationId:0,isMounted:!0,client:r,mutation:e,options:n});i(()=>{Object.assign(s.current,{client:r,options:n,mutation:e})});let c=w.useCallback((e={})=>{let{options:n,mutation:r}=s.current,i={...n,mutation:r},a=e.client||s.current.client,c=typeof e.context==`function`?e.context(n?.context):e.context;!s.current.result.loading&&s.current.isMounted&&o(s.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:a});let l=++s.current.mutationId,u=t(i,{...e,context:c});return b(a.mutate(u).then(t=>{let{data:n,error:r}=t,i=e.onError||s.current.options?.onError;if(r&&i&&i(r,u),l===s.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:a};s.current.isMounted&&!y(s.current.result,e)&&o(s.current.result=e)}let c=e.onCompleted||s.current.options?.onCompleted;return r||c?.(t.data,u),t},t=>{if(l===s.current.mutationId&&s.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:a};y(s.current.result,e)||o(s.current.result=e)}let n=e.onError||s.current.options?.onError;throw n&&n(t,u),t}))},[]),l=w.useCallback(()=>{if(s.current.isMounted){let e=E(s.current.client);Object.assign(s.current,{mutationId:0,result:e}),o(e)}},[]);return w.useEffect(()=>{let e=s.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[c,{reset:l,...a}]};function E(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var D=o(),O=`userProfileModal-module__profileMetaContainer__AMCtjR`,k=`userProfileModal-module__bannerBackground__TT0ug1`,A=`userProfileModal-module__bannerImage__uadiFX`,j=`userProfileModal-module__bannerGradient__A3Mw8t`,M=`userProfileModal-module__dateCreate__H2NpFB`,N=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,P=`userProfileModal-module__userInfo__X4gpYY`,F=`userProfileModal-module__userImage__pD-56A`,I=`userProfileModal-module__avatarWrapper__4yhJg4`,L=`userProfileModal-module__userName__rGzboQ`,R=`userProfileModal-module__userBadges__kpgNZm`,z=`userProfileModal-module__badge__D5pDer`,B=`userProfileModal-module__userUsername__H4mg-n`,V=`userProfileModal-module__userButtons__RCIDfs`,H=`userProfileModal-module__profileRelationship__qoK7-T`,U=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,W=`userProfileModal-module__userStatusInfo__hXXvyd`,ne=`userProfileModal-module__hoverEffect__SKyQ3n`,G=`userProfileModal-module__titleHeader__yGK7sK`,K=`userProfileModal-module__descriptionHeader__vqZKyp`,q=`userProfileModal-module__achievementsSection__XNEoVm`,J=`userProfileModal-module__userPageDown__fJ520k`,Y=`userProfileModal-module__warning__8waA-6`,X=`userProfileModal-module__title__zrMzit`,Z=`userProfileModal-module__description__nNPWf6`,re=`userProfileModal-module__warnDot__zrAOXf`,ie=`userProfileModal-module__pulsingDot__Zo14IL`,ae=`userProfileModal-module__achievementsList__rehk42`,oe=`userProfileModal-module__achievementsListContainer__7jSxv9`,se=`userProfileModal-module__achievementsListTitle__OROFBg`,Q=`userProfileModal-module__noAchievementsMessage__iw3oXB`,ce=`userProfileModal-module__loadingContainer__XBXS-H`,le=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=_();function ue({userId:e,initialFriendship:t}){let{t:n}=f(),i=u(),o={userId:e},{data:l,loading:m,error:h,refetch:g}=S(d,{variables:o,fetchPolicy:`network-only`}),[_]=T(s,{refetchQueries:[p]}),[v]=T(c,{refetchQueries:[p]}),[y,b]=w.useState(!1),[x,E]=w.useState(),D=l?l.friendship:t,O=!!l||t!==void 0;te(g,e);let k=async e=>{b(!0),E(void 0);try{e===`SEND`?await _({variables:o}):D&&await v({variables:{friendshipId:D.id,action:e}}),r(i),await g()}catch(e){E(ee(e))}finally{b(!1)}},A=(e,t)=>$.jsx(C,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:y,onClick:()=>void k(e),children:t});return $.jsxs(`div`,{className:H,children:[$.jsxs(`div`,{className:U,children:[m&&!O&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),h&&!O&&$.jsx(C,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void g().catch(()=>void 0),children:n(`pages.friends.retry`)}),O&&!D&&$.jsx(C,{size:`sm`,icon:$.jsx(a,{}),uppercase:!1,disabled:y,onClick:()=>void k(`SEND`),children:n(`profile.friendButton.addFriend`)}),D?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[A(`ACCEPT`,n(`pages.friends.accept`)),A(`DECLINE`,n(`pages.friends.decline`))]}),D?.kind===`OUTGOING`&&A(`CANCEL`,n(`pages.friends.cancel`)),D?.kind===`FRIENDS`&&A(`REMOVE`,n(`pages.friends.remove`))]}),(x||h)&&$.jsx(`span`,{role:`alert`,children:n(x??`profile.friendButton.actionError`)}),D?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function de(e){let t=D.c(8),{userProfile:r,user:i,profileName:a,initialFriendship:o}=e,{t:s}=f(),{available:c}=x(),l;if(r.id===i.id||m(a,i)){let e,r,i;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(n,{}),t[0]=e):e=t[0],t[1]===s?r=t[2]:(r=s(`profile.friendButton.editProfile`),t[1]=s,t[2]=r),t[3]===r?i=t[4]:(i=$.jsx(C,{icon:e,uppercase:!1,onClick:et,children:r}),t[3]=r,t[4]=i),i}return c?(t[5]!==o||t[6]!==r.id?(l=$.jsx(ue,{userId:r.id,initialFriendship:o},r.id),t[5]=o,t[6]=r.id,t[7]=l):l=t[7],l):null}function et(){v.system.openExternal(`${g.WEBSITE_URL}/settings`)}var tt=h`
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
//# debugId=cd2204bc-c5b2-56a0-a951-845e3bfdb314
