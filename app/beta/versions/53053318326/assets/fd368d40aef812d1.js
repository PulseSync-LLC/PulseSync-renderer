;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="8cd8d93e-3e60-49d1-80af-84f11b62a015",e._sentryDebugIdIdentifier="sentry-dbid-8cd8d93e-3e60-49d1-80af-84f11b62a015")}catch(e){}}();
import{a as e}from"./37fc107dca6a0bc3.js";import{Gi as u,Hi as t,Ji as h,Qi as i,U as a,ca as o,cn as s,da as c,ea as l,fa as n,fn as d,hi as f,in as p,la as m,ma as r,na as g,nn as _,oa as v,on as y,sa as b,sn as x,ti as S,tn as C,un as w}from"./db92e686eef11877.js";import{t as T}from"./2cf23fc885c6845b.js";var E=e(r(),1),D=function(e,t){let n=m(t?.client),[r,i]=E.useState(()=>O(n)),a=E.useRef({result:r,mutationId:0,isMounted:!0,client:n,mutation:e,options:t});l(()=>{Object.assign(a.current,{client:n,options:t,mutation:e})});let s=E.useCallback((e={})=>{let{options:t,mutation:n}=a.current,r={...t,mutation:n},s=e.client||a.current.client,c=typeof e.context==`function`?e.context(t?.context):e.context;!a.current.result.loading&&a.current.isMounted&&i(a.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:s});let l=++a.current.mutationId,u=b(r,{...e,context:c});return v(s.mutate(u).then(t=>{let{data:n,error:r}=t,c=e.onError||a.current.options?.onError;if(r&&c&&c(r,u),l===a.current.mutationId){let e={called:!0,loading:!1,data:n,error:r,client:s};a.current.isMounted&&!o(a.current.result,e)&&i(a.current.result=e)}let d=e.onCompleted||a.current.options?.onCompleted;return r||d?.(t.data,u),t},t=>{if(l===a.current.mutationId&&a.current.isMounted){let e={loading:!1,error:t,data:void 0,called:!0,client:s};o(a.current.result,e)||i(a.current.result=e)}let n=e.onError||a.current.options?.onError;throw n&&n(t,u),t}))},[]),c=E.useCallback(()=>{if(a.current.isMounted){let e=O(a.current.client);Object.assign(a.current,{mutationId:0,result:e}),i(e)}},[]);return E.useEffect(()=>{let e=a.current;return e.isMounted=!0,()=>{e.isMounted=!1}},[]),[s,{reset:c,...r}]};function O(e){return{data:void 0,error:void 0,called:!1,loading:!1,client:e}}var k=n(),A=`userProfileModal-module__profileMetaContainer__AMCtjR`,j=`userProfileModal-module__bannerBackground__TT0ug1`,M=`userProfileModal-module__bannerImage__uadiFX`,N=`userProfileModal-module__bannerGradient__A3Mw8t`,P=`userProfileModal-module__dateCreate__H2NpFB`,F=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,I=`userProfileModal-module__userInfo__X4gpYY`,L=`userProfileModal-module__userImage__pD-56A`,R=`userProfileModal-module__avatarWrapper__4yhJg4`,z=`userProfileModal-module__userName__rGzboQ`,B=`userProfileModal-module__userBadges__kpgNZm`,V=`userProfileModal-module__badge__D5pDer`,H=`userProfileModal-module__userUsername__H4mg-n`,U=`userProfileModal-module__userButtons__RCIDfs`,W=`userProfileModal-module__profileRelationship__qoK7-T`,G=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,K=`userProfileModal-module__presence__RiUuAn`,q=`userProfileModal-module__track__ijJPVP`,J=`userProfileModal-module__equalizer__EtHyX-`,Y=`userProfileModal-module__openTrack__7HSSIN`,X=`userProfileModal-module__artists__HfFQk4`,Z=`userProfileModal-module__loadingContainer__XBXS-H`,Q=`userProfileModal-module__profileLoadingContainer__U4GJXA`,$=t();function ee({userId:e,initialFriendship:t}){let{t:n}=c(),r=m(),a={userId:e},{data:o,loading:l,error:u,refetch:f}=i(p,{variables:a,fetchPolicy:`network-only`}),[h]=D(x,{refetchQueries:[y]}),[g]=D(s,{refetchQueries:[y]}),[v,b]=E.useState(!1),[C,O]=E.useState(),k=o?o.friendship:t,A=!!o||t!==void 0;_(f,e);let j=async e=>{b(!0),O(void 0);try{e===`SEND`?await h({variables:a}):k&&await g({variables:{friendshipId:k.id,action:e}}),d(r),await f()}catch(e){O(w(e))}finally{b(!1)}},M=(e,t)=>$.jsx(T,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:v,onClick:()=>void j(e),children:t});return $.jsxs(`div`,{className:W,children:[$.jsxs(`div`,{className:G,children:[l&&!A&&$.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),u&&!A&&$.jsx(T,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void f().catch(()=>void 0),children:n(`pages.friends.retry`)}),A&&!k&&$.jsx(T,{size:`sm`,icon:$.jsx(S,{}),uppercase:!1,disabled:v,onClick:()=>void j(`SEND`),children:n(`profile.friendButton.addFriend`)}),k?.kind===`INCOMING`&&$.jsxs($.Fragment,{children:[M(`ACCEPT`,n(`pages.friends.accept`)),M(`DECLINE`,n(`pages.friends.decline`))]}),k?.kind===`OUTGOING`&&M(`CANCEL`,n(`pages.friends.cancel`)),k?.kind===`FRIENDS`&&M(`REMOVE`,n(`pages.friends.remove`))]}),(C||u)&&$.jsx(`span`,{role:`alert`,children:n(C??`profile.friendButton.actionError`)}),k?.kind===`OUTGOING`&&$.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function te(e){let t=k.c(8),{userProfile:n,user:r,profileName:i,initialFriendship:o}=e,{t:s}=c(),{available:l}=C(),u;if(n.id===r.id||a(i,r)){let e,n,r;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=$.jsx(f,{}),t[0]=e):e=t[0],t[1]===s?n=t[2]:(n=s(`profile.friendButton.editProfile`),t[1]=s,t[2]=n),t[3]===n?r=t[4]:(r=$.jsx(T,{icon:e,uppercase:!1,onClick:ne,children:n}),t[3]=n,t[4]=r),r}return l?(t[5]!==o||t[6]!==n.id?(u=$.jsx(ee,{userId:n.id,initialFriendship:o},n.id),t[5]=o,t[6]=n.id,t[7]=u):u=t[7],u):null}function ne(){u.system.openExternal(`${h.WEBSITE_URL}/settings`)}var re=g`
    query GetUserProfile($name: String!) {
        findUserByName(name: $name) {
            id
            username
            nickname
            createdAt
            bannerHash
            bannerType
            avatarHash
            avatarType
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
            status
            currentTrack
        }
    }
`;export{H as C,z as S,q as _,V as a,L as b,M as c,J as d,Z as f,A as g,Q as h,R as i,P as l,K as m,te as n,j as o,Y as p,X as r,N as s,re as t,F as u,B as v,D as w,I as x,U as y};
//# debugId=8cd8d93e-3e60-49d1-80af-84f11b62a015
