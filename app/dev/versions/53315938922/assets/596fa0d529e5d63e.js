;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="05e0c2fc-e2a1-4705-b25d-84578b29046a",e._sentryDebugIdIdentifier="sentry-dbid-05e0c2fc-e2a1-4705-b25d-84578b29046a")}catch(e){}}();
import{a as e,r as t}from"./37fc107dca6a0bc3.js";import{Qt as n,Sa as r,Si as i,Yi as a,an as o,ba as s,cn as c,dn as l,fn as u,gn as d,mn as f,on as p,sa as m,si as h,ua as g,ya as _}from"./1d6ce875cb7850cb.js";import{t as v}from"./c08c90c4d29a43d6.js";import{t as y}from"./c2d6acbcdf9d995f.js";var b=e(r(),1),x=s(),S=t({artists:()=>G,avatarWrapper:()=>P,badge:()=>L,bannerBackground:()=>D,bannerGradient:()=>k,bannerImage:()=>O,closedIcon:()=>T,closedProfile:()=>C,dateCreate:()=>A,dateCreateTooltip:()=>j,default:()=>J,equalizer:()=>U,loadingContainer:()=>K,openTrack:()=>W,presence:()=>V,profileLoadingContainer:()=>q,profileMetaContainer:()=>E,profileRelationship:()=>B,profileRelationshipActions:()=>w,track:()=>H,userBadges:()=>I,userButtons:()=>z,userImage:()=>N,userInfo:()=>M,userName:()=>F,userUsername:()=>R}),C=`userProfileModal-module__closedProfile__RVkqyo`,w=`userProfileModal-module__profileRelationshipActions__ZA2l-U`,T=`userProfileModal-module__closedIcon__UmhrwY`,E=`userProfileModal-module__profileMetaContainer__AMCtjR`,D=`userProfileModal-module__bannerBackground__TT0ug1`,O=`userProfileModal-module__bannerImage__uadiFX`,k=`userProfileModal-module__bannerGradient__A3Mw8t`,A=`userProfileModal-module__dateCreate__H2NpFB`,j=`userProfileModal-module__dateCreateTooltip__lRE5Qy`,M=`userProfileModal-module__userInfo__X4gpYY`,N=`userProfileModal-module__userImage__pD-56A`,P=`userProfileModal-module__avatarWrapper__4yhJg4`,F=`userProfileModal-module__userName__rGzboQ`,I=`userProfileModal-module__userBadges__kpgNZm`,L=`userProfileModal-module__badge__D5pDer`,R=`userProfileModal-module__userUsername__H4mg-n`,z=`userProfileModal-module__userButtons__RCIDfs`,B=`userProfileModal-module__profileRelationship__qoK7-T`,V=`userProfileModal-module__presence__RiUuAn`,H=`userProfileModal-module__track__ijJPVP`,U=`userProfileModal-module__equalizer__EtHyX-`,W=`userProfileModal-module__openTrack__7HSSIN`,G=`userProfileModal-module__artists__HfFQk4`,K=`userProfileModal-module__loadingContainer__XBXS-H`,q=`userProfileModal-module__profileLoadingContainer__U4GJXA`,J={closedProfile:C,profileRelationshipActions:w,closedIcon:T,profileMetaContainer:E,bannerBackground:D,bannerImage:O,bannerGradient:k,dateCreate:A,dateCreateTooltip:j,userInfo:M,userImage:N,avatarWrapper:P,userName:F,userBadges:I,badge:L,userUsername:R,userButtons:z,profileRelationship:B,presence:V,track:H,equalizer:U,openTrack:W,artists:G,loadingContainer:K,profileLoadingContainer:q},Y=a();function X({userId:e,initialFriendship:t}){let{t:n}=_(),r={userId:e},i=t!==void 0,{data:a,loading:o,error:s,refetch:g}=m(c,{variables:r,skip:i,fetchPolicy:`no-cache`,context:{queryDeduplication:!1}}),[x]=v(l),[S]=v(u),[C,T]=b.useState(!1),[E,D]=b.useState(),O=i?t:a?.friendship,k=i||!!a;p(e=>{e===`friend.requested`&&!i&&g().catch(()=>void 0)},e);let A=async e=>{T(!0),D(void 0);try{e===`SEND`?await x({variables:r}):O&&await S({variables:{friendshipId:O.id,action:e}}),d(e),!i&&e!==`ACCEPT`&&e!==`REMOVE`&&await g()}catch(e){D(f(e))}finally{T(!1)}},j=(e,t)=>Y.jsx(y,{size:`sm`,variant:e===`ACCEPT`?`primary`:`secondary`,uppercase:!1,disabled:C,onClick:()=>void A(e),children:t});return Y.jsxs(`div`,{className:B,children:[Y.jsxs(`div`,{className:w,children:[o&&!k&&Y.jsx(`span`,{role:`status`,children:n(`pages.friends.loading`)}),s&&!k&&Y.jsx(y,{size:`sm`,variant:`secondary`,uppercase:!1,onClick:()=>void g().catch(()=>void 0),children:n(`pages.friends.retry`)}),k&&!O&&Y.jsx(y,{size:`sm`,icon:Y.jsx(h,{}),uppercase:!1,disabled:C,onClick:()=>void A(`SEND`),children:n(`profile.friendButton.addFriend`)}),O?.kind===`INCOMING`&&Y.jsxs(Y.Fragment,{children:[j(`ACCEPT`,n(`pages.friends.accept`)),j(`DECLINE`,n(`pages.friends.decline`))]}),O?.kind===`OUTGOING`&&j(`CANCEL`,n(`pages.friends.cancel`)),O?.kind===`FRIENDS`&&j(`REMOVE`,n(`pages.friends.remove`))]}),(E||s)&&Y.jsx(`span`,{role:`alert`,children:n(E??`profile.friendButton.actionError`)}),O?.kind===`OUTGOING`&&Y.jsx(`span`,{children:n(`pages.friends.requestSent`)})]})}function Z(e){let t=x.c(12),{userProfile:r,user:a,initialFriendship:s}=e,{t:c}=_(),{available:l}=o(),{Modals:u,openModal:d}=n(),f;if(r.id===a.id&&a.id!==`-1`){let e,n,r,a;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(e=Y.jsx(i,{"aria-hidden":`true`}),t[0]=e):e=t[0],t[1]!==u.SETTINGS||t[2]!==d?(n=()=>d(u.SETTINGS,{activeSection:`profile`}),t[1]=u.SETTINGS,t[2]=d,t[3]=n):n=t[3],t[4]===c?r=t[5]:(r=c(`profile.friendButton.editProfile`),t[4]=c,t[5]=r),t[6]!==n||t[7]!==r?(a=Y.jsx(y,{icon:e,uppercase:!1,onClick:n,children:r}),t[6]=n,t[7]=r,t[8]=a):a=t[8],a}return l?(t[9]!==s||t[10]!==r.id?(f=Y.jsx(X,{userId:r.id,initialFriendship:s},r.id),t[9]=s,t[10]=r.id,t[11]=f):f=t[11],f):null}var Q=g`
    query GetUserProfile($name: String!) {
        findUserByName(name: $name) {
            id
            profileClosed
            canViewProfileAddons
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
            lastOnline
            currentTrack
        }
    }
`;export{R as S,H as _,L as a,F as b,T as c,j as d,U as f,q as g,V as h,P as i,C as l,W as m,Z as n,k as o,K as p,G as r,O as s,Q as t,A as u,I as v,S as x,z as y};
//# debugId=05e0c2fc-e2a1-4705-b25d-84578b29046a
