var Fn={step:.05,width:3.8,length:15,height:2.65,radius:.23,speed:2.55,roofSpeed:2.05,crouchSpeed:1.25,reach:2.1,giveReach:1.95,slapReach:2.05,seatRows:[-3.7,-1.8,.1,2],seatCols:[-1.48,-.91,.91,1.48],seatCollider:{width:.55,depth:.86},counters:[{id:"counter_left",x:-1.32,z:4.7,width:.86,depth:1.85,height:.92},{id:"counter_right",x:1.32,z:4.7,width:.86,depth:1.85,height:.92}],bulkheadWalls:[{id:"bulkhead_left",x:-1.21,z:-5.35,width:1.38,depth:.24},{id:"bulkhead_right",x:1.21,z:-5.35,width:1.38,depth:.24}],cockpitConsole:{id:"cockpit_console",x:0,z:-6.95,width:3.4,depth:.65},spawns:[[-.32,5.85],[.32,5.85],[-.32,6.45],[.32,6.45],[-.32,5.15],[.32,5.15]],roofBounds:{fuselage:{minX:-1.35,maxX:1.35,minZ:-5.6,maxZ:6.8},wings:{minX:-5.5,maxX:5.5,minZ:-2.15,maxZ:.75},y:2.74},stations:{pilotSeat:{id:"pilot_seat",name:"\u9A7E\u9A76\u4F4D",x:-.42,y:.95,z:-6.15,reach:1.95},cabinDoor:{id:"cabin_door",name:"\u767B\u673A\u8231\u95E8",x:-1.72,y:1.15,z:6.1,reach:2.05},roofHatch:{id:"roof_hatch",name:"\u673A\u9876\u68C0\u4FEE\u68AF",x:0,y:1.65,z:6.65,reach:2.15},microwave:{id:"microwave",name:"\u914D\u9910\u5FAE\u6CE2\u7089",x:1.28,y:1.22,z:5.32,reach:1.95},fuseBox:{id:"fuse_box",name:"\u673A\u5C3E\u914D\u7535\u7BB1",x:-1.68,y:1.32,z:6.72,reach:2.05},register:{id:"register",name:"\u7968\u52A1\u6536\u94F6\u53F0",x:1.26,y:1,z:3.92,reach:1.9}},crewPalette:[{name:"\u673A\u957F\u84DD",coat:"#2563eb",accent:"#facc15",hat:"captain"},{name:"\u4E58\u52A1\u7EA2",coat:"#e11d48",accent:"#fde047",hat:"beret"},{name:"\u7A7A\u7BA1\u7EFF",coat:"#059669",accent:"#fef08a",hat:"headset"},{name:"\u673A\u52A1\u6A59",coat:"#ea580c",accent:"#ffffff",hat:"cap"},{name:"\u7D2B\u7F57\u5170",coat:"#7c3aed",accent:"#f9a8d4",hat:"beret"},{name:"\u6D77\u6E7E\u9752",coat:"#0891b2",accent:"#bef264",hat:"cap"}]};var Eo={flightsPerCycle:3,quotas:[1500,3800,6250,9500],startAirport:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",airports:[{id:"flatville",name:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",shortName:"Flatville",runwayNote:"\u8D85\u957F\u5E73\u5766\u519C\u7530\u8DD1\u9053 (920m)",skyTheme:"sunny",baseMultiplier:2.55,danger:1,distanceKm:24,runwayLengthM:920,mountainHeightM:0,turbulenceStrength:.42,hazardRate:.6,weatherLabel:"\u6674\u6717\u5FAE\u98CE",passengers:6,upfrontFreight:240,deliveryFreight:240},{id:"yeehaw",name:"\u725B\u4ED4\u8349\u539F\u673A\u573A (Yeehaw Intl)",shortName:"Yeehaw",runwayNote:"\u5F00\u9614\u5927\u8349\u539F\u5BBD\u8DD1\u9053 (860m)",skyTheme:"sunset",baseMultiplier:3.1,danger:2,distanceKm:29,runwayLengthM:860,mountainHeightM:700,turbulenceStrength:.58,hazardRate:.8,weatherLabel:"\u9635\u98CE\u6A2A\u6D41",passengers:7,upfrontFreight:310,deliveryFreight:310},{id:"dusty_gulch",name:"\u98CE\u6C99\u5CE1\u8C37 (Dusty Gulch)",shortName:"Dusty Gulch",runwayNote:"\u5E72\u71E5\u7EA2\u5CA9\u5CE1\u8C37\u8DD1\u9053 (800m)",skyTheme:"sunset",baseMultiplier:3.35,danger:2,distanceKm:31,runwayLengthM:800,mountainHeightM:1100,turbulenceStrength:.72,hazardRate:.9,weatherLabel:"\u6C99\u5C18\u6C14\u7A74",passengers:7,upfrontFreight:340,deliveryFreight:340},{id:"coconut_strip",name:"\u6930\u6797\u6CE5\u571F\u8DD1\u9053 (Coconut Strip)",shortName:"Coconut",runwayNote:"\u70ED\u5E26\u7FA4\u5C71\u73AF\u7ED5\u77ED\u6CE5\u9053 (740m)",skyTheme:"storm",baseMultiplier:4.05,danger:3,distanceKm:35,runwayLengthM:740,mountainHeightM:1450,turbulenceStrength:.88,hazardRate:1.15,weatherLabel:"\u70ED\u5E26\u96F7\u66B4 + \u98DE\u9E1F",passengers:8,upfrontFreight:420,deliveryFreight:420},{id:"mount_regret",name:"\u6094\u6068\u96EA\u5CF0 (Mount Regret)",shortName:"Mt. Regret",runwayNote:"\u51B0\u96EA\u8986\u76D6\u9AD8\u6D77\u62D4\u6ED1\u9053 (660m \xB7 \u6613\u6253\u6ED1)",skyTheme:"arctic",baseMultiplier:4.65,danger:4,distanceKm:39,runwayLengthM:660,mountainHeightM:1850,turbulenceStrength:.95,hazardRate:1.35,weatherLabel:"\u66B4\u96EA + \u673A\u7FFC\u7ED3\u51B0",passengers:9,upfrontFreight:480,deliveryFreight:480},{id:"fort_forgotten",name:"\u9057\u5FD8\u5E9F\u5821 (Fort Forgotten)",shortName:"Fort Forgotten",runwayNote:"\u5E9F\u5F03\u7834\u635F\u6781\u7AEF\u9669\u9053 (640m)",skyTheme:"night_storm",baseMultiplier:5.45,danger:5,distanceKm:42,runwayLengthM:640,mountainHeightM:2100,turbulenceStrength:1,hazardRate:1.55,weatherLabel:"\u591C\u822A\u96F7\u66B4 + \u5168\u5458\u53D1\u75AF",passengers:10,upfrontFreight:510,deliveryFreight:510}],paLines:["\u5404\u4F4D\u4E58\u5BA2\uFF0C\u8FD9\u91CC\u662F\u673A\u957F\u5E7F\u64AD\uFF1A\u5DE6\u5F15\u64CE\u53EA\u662F\u5728\u70E4\u68C9\u82B1\u7CD6\uFF0C\u8BF7\u52FF\u60CA\u614C\u3002","\u6B22\u8FCE\u4E58\u5750\u5783\u573E\u822A\u7A7A\uFF01\u6211\u4EEC\u7684\u5B89\u5168\u5E26\u662F\u7528\u80F6\u5E26\u548C\u4FE1\u5FF5\u7CFB\u7D27\u7684\u3002","\u524D\u65B9\u9884\u8BA1\u6709\u8F7B\u5FAE\u98A0\u7C38\uFF0C\u6CA1\u7CFB\u5B89\u5168\u5E26\u7684\u4E58\u5BA2\u8BF7\u51C6\u5907\u4F53\u9A8C\u96F6\u91CD\u529B\u3002","\u53CB\u60C5\u63D0\u793A\uFF1A\u8BF7\u4E0D\u8981\u5728 2000 \u7C73\u9AD8\u7A7A\u5C1D\u8BD5\u6253\u5F00\u7D27\u6025\u9003\u751F\u95E8\u900F\u98CE\u3002","\u4ECA\u65E5\u7279\u4F9B\u70ED\u9910\u5DF2\u5728\u5FAE\u6CE2\u7089\u91CC\u65CB\u8F6C\uFF0C\u5E0C\u671B\u4E58\u52A1\u5458\u8BB0\u5F97\u6309\u65F6\u62FF\u51FA\u6765\u3002","\u5982\u679C\u60A8\u770B\u5230\u7A97\u5916\u6709\u4EBA\u5728\u673A\u7FFC\u4E0A\u6325\u9524\u5B50\uFF0C\u90A3\u662F\u6211\u4EEC\u7684\u91D1\u724C\u673A\u52A1\u3002","\u7A7A\u8B66\u63D0\u9192\u5404\u4F4D\uFF1A\u8BF7\u52FF\u5077\u62FF\u6536\u94F6\u53F0\u949E\u7968\uFF0C\u672C\u822A\u73ED\u652F\u6301\u4EBA\u5DE5\u6247\u5DF4\u638C\u8FFD\u503A\u3002","\u597D\u6D88\u606F\uFF0C\u6211\u4EEC\u8FD8\u5728\u822A\u7EBF\u4E0A\uFF01\u574F\u6D88\u606F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u521A\u624D\u53F9\u4E86\u53E3\u6C14\u3002","\u672C\u822A\u73ED\u627F\u8BFA\u51C6\u70B9\u5230\u8FBE\u2014\u2014\u81F3\u4E8E\u964D\u843D\u58F0\u97F3\u5927\u4E0D\u5927\uFF0C\u5168\u770B\u673A\u957F\u5FC3\u60C5\u3002","\u8BF7\u7CFB\u597D\u5B89\u5168\u5E26\u3001\u6536\u8D77\u5C0F\u684C\u677F\uFF0C\u5982\u679C\u770B\u5230\u98DE\u9E1F\u8BF7\u5411\u5B83\u4EEC\u5FAE\u7B11\u3002"]};var wo={items:[{id:"coffee",kind:"coffee",name:"\u70ED\u5496\u5561",category:"service",infinite:!0,x:1.26,y:.99,z:4.18,color:"#6f4e37"},{id:"soda",kind:"soda",name:"\u51B0\u9547\u6C7D\u6C34",category:"service",infinite:!0,x:1.26,y:.99,z:4.62,color:"#0ea5e9"},{id:"frozen_meal",kind:"frozen_meal",name:"\u51B7\u51BB\u822A\u7A7A\u9910",category:"service",infinite:!0,x:1.26,y:.99,z:5.06,color:"#93c5fd"},{id:"pillow",kind:"pillow",name:"\u4E91\u6735\u62B1\u6795",category:"service",infinite:!0,x:-1.26,y:.99,z:4.02,color:"#f472b6"},{id:"extinguisher",kind:"extinguisher",name:"\u706D\u706B\u5668",category:"tool",infinite:!1,x:-1.26,y:1.04,z:4.46,color:"#dc2626"},{id:"mop",kind:"mop",name:"\u6E05\u6D01\u62D6\u628A",category:"tool",infinite:!1,x:-1.26,y:1.02,z:4.86,color:"#38bdf8"},{id:"ice_hammer",kind:"ice_hammer",name:"\u7834\u51B0\u9524",category:"tool",infinite:!1,x:-1.26,y:1,z:5.2,color:"#f59e0b"},{id:"duct_tape",kind:"duct_tape",name:"\u94F6\u8272\u80F6\u5E26",category:"tool",infinite:!1,x:-1.26,y:.99,z:5.5,color:"#cbd5e1"},{id:"cork_blaster",kind:"cork_blaster",name:"\u8F6F\u6728\u585E\u67AA",category:"gag",infinite:!1,x:1.26,y:1,z:5.52,color:"#f97316"},{id:"megaphone",kind:"megaphone",name:"\u5927\u5587\u53ED",category:"gag",infinite:!1,x:1.26,y:1.02,z:3.84,color:"#eab308"}],serviceNeeds:[{kind:"coffee",label:"\u70ED\u5496\u5561",icon:"\u2615",reward:45,duration:44},{kind:"soda",label:"\u51B0\u9547\u6C7D\u6C34",icon:"\u{1F964}",reward:38,duration:42},{kind:"hot_meal",label:"\u70ED\u822A\u7A7A\u9910",icon:"\u{1F371}",reward:75,duration:52},{kind:"pillow",label:"\u4E91\u6735\u62B1\u6795",icon:"\u{1F6CF}\uFE0F",reward:42,duration:44}],microwave:{cookSeconds:7,burnSeconds:12.5}};var To={archetypes:[{id:"nervous_flyer",name:"\u80C6\u5C0F\u4E58\u5BA2",baseFare:68,shirt:"#3b82f6",hair:"#451a03",skin:"#ffdbac",accessory:"glasses",note:"\u4E00\u9047\u98A0\u7C38\u5C31\u89E3\u5B89\u5168\u5E26\u5C16\u53EB\u4E71\u8DD1",unbuckleOnTurbulence:.85,wanderChance:.45},{id:"truth_seeker",name:"\u771F\u76F8\u8FFD\u5BFB\u8005",baseFare:82,shirt:"#7c3aed",hair:"#1e293b",skin:"#f1c27d",accessory:"tinfoil",note:"\u603B\u60F3\u5077\u5077\u53BB\u62C9\u7D27\u6025\u8231\u95E8\u9A8C\u8BC1\u5730\u5E73\u8BF4",unbuckleOnTurbulence:.55,wanderChance:.7},{id:"air_marshal",name:"\u4FBF\u8863\u7A7A\u8B66",baseFare:74,shirt:"#1e3a5f",hair:"#0f172a",skin:"#e0ac69",accessory:"shades",note:"\u5E2E\u62BC\u4E71\u8DD1\u4E58\u5BA2\uFF1B\u6EE1\u610F\u5EA6<22%\u4F1A\u53CD\u624B\u902E\u6355\u4F60",unbuckleOnTurbulence:.05,wanderChance:0},{id:"shifty_character",name:"\u9B3C\u795F\u4E58\u5BA2",baseFare:108,shirt:"#374151",hair:"#111827",skin:"#f1c27d",accessory:"fedora",note:"\u8D81\u6CA1\u4EBA\u5077\u5077\u6478\u8D70$20\uFF0C\u6309R\u6247\u5DF4\u638C\u53EF\u6253\u56DE",unbuckleOnTurbulence:.35,wanderChance:.25},{id:"sunburnt_tourist",name:"\u6652\u4F24\u6E38\u5BA2",baseFare:62,shirt:"#ec4899",hair:"#fbbf24",skin:"#fca5a5",accessory:"cap",note:"\u80C3\u5F88\u8106\u5F31\uFF0C\u98A0\u7C38\u65F6\u5BB9\u6613\u5236\u9020\u7EFF\u6CE1\u6C61\u6E0D",unbuckleOnTurbulence:.3,wanderChance:.15},{id:"bulk_bro",name:"\u589E\u808C\u58EE\u6C49",baseFare:88,shirt:"#10b981",hair:"#78350f",skin:"#d99b66",accessory:"headband",note:"\u75AF\u72C2\u60F3\u5403\u70ED\u822A\u7A7A\u9910\uFF0C\u997F\u4E86\u4F1A\u72C2\u8E81",unbuckleOnTurbulence:.25,wanderChance:.2}],rules:{tapeSatisfactionPenalty:8,slapInnocentPenalty:12,airMarshalArrestMood:22,airMarshalPatrolCooldown:16,airMarshalArrestDuration:5,shiftyStealAmount:20,shiftyStealInterval:24,lawsuitPerLostPassenger:180}};var xc={types:{cabin_fire:{label:"\u5BA2\u8231\u8D77\u706B",zone:"cabin",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.75,reward:70,disablesAutopilot:!1},vomit:{label:"\u6655\u673A\u6C61\u6E0D",zone:"cabin",tool:"mop",toolLabel:"\u6E05\u6D01\u62D6\u628A",hullDps:0,moodDps:.9,reward:40,disablesAutopilot:!1},hull_breach:{label:"\u8237\u7A97\u7834\u6D1E",zone:"cabin",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:.35,suction:!0,reward:80,disablesAutopilot:!1},power_out:{label:"\u5BA2\u8231\u8DF3\u95F8\u65AD\u7535",zone:"cabin",tool:null,toolLabel:"\u7A7A\u624B\u5408\u7535\u95F8",hullDps:0,reward:65,disablesAutopilot:!0},engine_fire:{label:"\u673A\u7FFC\u5F15\u64CE\u8D77\u706B",zone:"roof",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.9,reward:120,disablesAutopilot:!0},wing_ice:{label:"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0",zone:"roof",tool:"ice_hammer",toolLabel:"\u7834\u51B0\u9524",hullDps:.15,reward:100,disablesAutopilot:!0},antenna_broken:{label:"\u673A\u9876\u5929\u7EBF\u6298\u65AD",zone:"roof",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:0,reward:95,disablesAutopilot:!0}},roofHatchTear:{minAltitudeM:60,minSpeedKmh:270,tearSeconds:3},costs:{hullRepairPerPercent:8,crashWreckFee:600,waterRescueFee:480,offCourseFineNear:20,offCourseFineFar:40}};var cr=null;async function _c(){if(cr)return cr;let i=["A","B","C","D"],e=Fn.seatRows.flatMap((a,o)=>Fn.seatCols.map((c,l)=>({id:`seat_${o+1}${i[l]}`,label:`${o+1}${i[l]}`,x:c,z:a,side:c<0?-1:1,aisleX:c<0?-.45:.45}))),t=[...e.map(a=>({x:a.x,z:a.z,width:Fn.seatCollider.width,depth:Fn.seatCollider.depth})),...Fn.counters,...Fn.bulkheadWalls,Fn.cockpitConsole],n=Object.fromEntries(wo.items.map(a=>[a.id,a])),s=Object.fromEntries(To.archetypes.map(a=>[a.id,a])),r=Object.fromEntries(Eo.airports.map(a=>[a.id,a]));return cr={layout:{...Fn,seats:e,colliders:t},routes:{...Eo,airportsById:r},items:{...wo,itemsById:n},passengers:{...To,archetypesById:s},hazards:xc},cr}function Ao(i,e){if(!e)throw new Error("\u7F3A\u5C11\u670D\u52A1\u5668\u673A\u8231\u5E03\u5C40\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");let t=i.layout,n=[...e.seats,...e.counters];return i.layout={...t,...e,seats:e.seats.map((s,r)=>({...t.seats[r],...s})),bulkheadWalls:e.colliders.filter(s=>!n.some(r=>r.x===s.x&&r.z===s.z))},i}function yc(i=133742){let e=i>>>0;function t(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}return{next:t,range(n,s){return n+t()*(s-n)},int(n,s){return Math.floor(n+t()*(s-n+1))},chance(n){return t()<n},pick(n){return!n||n.length===0?null:n[Math.floor(t()*n.length)]},shuffle(n){let s=[...n];for(let r=s.length-1;r>0;r--){let a=Math.floor(t()*(r+1));[s[r],s[a]]=[s[a],s[r]]}return s}}}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ro(i,e,t){let n=t.fuselage,s=t.wings,r=i>=n.minX&&i<=n.maxX&&e>=n.minZ&&e<=n.maxZ,a=i>=s.minX&&i<=s.maxX&&e>=s.minZ&&e<=s.maxZ;return r||a}function ms(i,e,t,n=[],s=null){let r=t.radius;if(Math.abs(i)>t.width/2-r-.06||Math.abs(e)>t.length/2-r-.16)return!1;for(let a of t.colliders){let o=je(i,a.x-a.width/2,a.x+a.width/2),c=je(e,a.z-a.depth/2,a.z+a.depth/2);if((i-o)**2+(e-c)**2<r*r)return!1}for(let a of n)if(a.id!==s&&a.connected&&a.zone==="cabin"&&!a.piloting&&!a.overboard&&(i-a.x)**2+(e-a.z)**2<(r*1.8)**2)return!1;return!0}function vc(i,e,t,n,s,r){if(i.overboard||i.piloting)return{fellOff:!1};if(i.arrestedTimer>0)return{fellOff:!1};let a=je(i.forward||0,-1,1),o=je(i.strafe||0,-1,1),c=Math.max(1,Math.hypot(a,o)),l=i.zone==="roof"?t.roofSpeed:t.speed;i.crouching&&(l=t.crouchSpeed);let h=0;i.zone==="roof"&&n.speedKmh>120&&(h=(Math.sin(r*.09)*.65+Math.cos(r*.04)*.35)*(.45+n.turbulence*.95)*(i.crouching?.25:1));let u=((-Math.sin(i.yaw)*a+Math.cos(i.yaw)*o)*l/c+h)*e,d=(-Math.cos(i.yaw)*a-Math.sin(i.yaw)*o)*l/c*e;if(i.zone==="roof"){let f=i.x+u,x=i.z+d;return Ro(f,x,t.roofBounds)?(i.x=f,i.z=x,i.y=t.roofBounds.y,{fellOff:!1}):i.crouching?(Ro(f,i.z,t.roofBounds)&&(i.x=f),Ro(i.x,x,t.roofBounds)&&(i.z=x),{fellOff:!1}):(i.x=f,i.z=x,{fellOff:!0})}return ms(i.x+u,i.z,t,s,i.id)&&(i.x+=u),ms(i.x,i.z+d,t,s,i.id)&&(i.z+=d),i.y=0,{fellOff:!1}}function Yn(i,e,t,n){let s=e-i.x,r=t-i.z,a=Math.hypot(s,r);return a>n?!1:a<.45?!0:(-Math.sin(i.yaw)*s-Math.cos(i.yaw)*r)/a>=.16}function Mc(i,e){let{layout:t}=i.config,n=9.8;for(let s=i.projectiles.length-1;s>=0;s--){let r=i.projectiles[s];r.age+=e,r.vy-=n*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let a=!1;for(let l of i.passengers){if(l.lost)continue;if(Math.hypot(r.x-l.x,r.z-l.z)<.55&&r.y>=.25&&r.y<=1.9){a=!0,r.kind==="cork"?(l.wandering=!1,l.x=l.seatX,l.z=l.seatZ,l.buckled=!0,l.slapStunTimer=1.6,l.expression="panic",i.emitEvent("boing",`\u8F6F\u6728\u585E\u7CBE\u51C6\u547D\u4E2D ${l.seatLabel} ${l.name}\uFF01\u77AC\u95F4\u8001\u5B9E\u5750\u597D\uFF01`,{x:l.x,y:1.3,z:l.z})):(l.slapStunTimer=1.2,l.expression="panic",l.mood=je(l.mood-6,0,100),i.emitEvent("bonk",`${l.seatLabel} \u88AB\u98DE\u6765\u7684\u7269\u54C1\u7838\u5230\uFF1A\u201C\u54CE\u54DF\uFF01\u201D`,{x:l.x,y:1.3,z:l.z}));break}}if(!a&&r.itemId){for(let l of i.players.values())if(!(l.id===r.ownerId||l.held||l.piloting||l.overboard||l.zone!==r.zone)&&Math.hypot(r.x-l.x,r.z-l.z)<.65&&r.y>=.4&&r.y<=1.8){let h=i.items.get(r.itemId);h&&(h.owner=l.id,l.held=h.id,i.transfers++,i.emitEvent("success",`${l.name} \u7A7A\u4E2D\u7A33\u7A33\u63A5\u4F4F\u4E86 ${h.name}\uFF01`)),a=!0,r.caught=!0;break}}let o=r.zone==="roof"?t.roofBounds.y+.08:.12,c=Math.abs(r.x)>t.width/2-.15||Math.abs(r.z)>t.length/2-.2;if(a||r.y<=o||c||r.age>3.5){if(r.itemId&&!r.caught){let l=i.items.get(r.itemId);if(l)if(l.category==="service")i.items.delete(l.id);else{let h=!c&&r.zone==="cabin"&&ms(r.x,r.z,t);l.owner=null,l.x=h?r.x:l.homeX,l.y=h?o:l.homeY,l.z=h?r.z:l.homeZ}}i.projectiles.splice(s,1)}}}function Co(i,e,t,n){let s=i.runwayLengthM||840;return{day:e,cycleFlight:t,originAirport:n,destAirport:i.name,routeId:i.id,doorOpen:!0,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,engineHeat:0,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,offCourseSec:0,distanceRemainingKm:i.distanceKm,totalDistanceKm:i.distanceKm,runwayLengthM:s,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:Math.round(s*.84),bellyLanding:!1,touchdownSpeedKmh:0,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!0,seatbeltSign:!0,powerOn:!0,turbulence:0,turbulenceTimer:0,skyHazard:null,warning:null,warningTimer:0,paCooldown:0,lastPaText:"",upfrontFreight:i.upfrontFreight,deliveryFreight:i.deliveryFreight,serviceEarned:0,fines:0,stolenCash:0,recoveredCash:0,lawsuits:0,lostPassengers:0,servedCount:0,buckledCount:0,repairedCount:0,slapCount:0,elapsedSec:0,report:null}}function bc(i){let e=i.flight;return e.powerOn?i.hazards.some(t=>t.kind==="antenna_broken")?"\u673A\u9876\u5929\u7EBF\u6298\u65AD\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5931\u6548\uFF01":i.hazards.some(t=>t.kind==="engine_fire")?"\u5F15\u64CE\u8D77\u706B\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5F3A\u5236\u65AD\u5F00\uFF01":i.hazards.some(t=>t.kind==="wing_ice")?"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.turbulence>.86||e.altitudeM>150&&e.speedKmh<155?"\u5F3A\u6C14\u6D41\u6216\u4F4E\u901F\u5931\u901F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":Math.abs(e.rollDeg)>40||Math.abs(e.headingOffsetKm)>4.6?"\u5761\u5EA6\u8FC7\u5927\u6216\u4E25\u91CD\u504F\u822A\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.distanceRemainingKm<=9?"\u8DDD\u79BB\u8DD1\u9053\u4E0D\u8DB3 9km\uFF0C\u8BF7\u624B\u52A8\u8FDB\u8FD1\u964D\u843D\uFF01":null:"\u5168\u8231\u65AD\u7535\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5DF2\u65AD\u5F00\uFF01"}function Sc(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5148\u5165\u5EA7\u9A7E\u9A76\u4F4D"};if(i.phase==="rollout")return{ok:!1,message:"\u5DF2\u5728\u8DD1\u9053\u6ED1\u884C\uFF0C\u8BF7\u6309 Ctrl/Space \u5239\u8F66\uFF01"};if(t.autopilot)return t.autopilot=!1,i.emitEvent("chime","\u5DF2\u5207\u56DE\u624B\u52A8\u9A7E\u9A76"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 OFF"};if(i.phase==="boarding"||t.altitudeM<220)return{ok:!1,message:"\u9700\u722C\u5347\u81F3 220m \u4EE5\u4E0A\u624D\u80FD\u5F00\u542F\u81EA\u52A8\u9A7E\u9A76"};let n=bc(i);return n?{ok:!1,message:n}:(t.autopilot=!0,i.emitEvent("chime","\u81EA\u52A8\u9A7E\u9A76\u5DF2\u5F00\u542F\uFF01\u73B0\u5728\u53EF\u79BB\u5EA7\u53BB\u7167\u987E\u5BA2\u8231"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 ON"})}function Ec(i,e){return e.piloting?i.phase==="rollout"||i.phase==="boarding"?{ok:!1,message:"\u5730\u9762\u6ED1\u884C\u65F6\u65E0\u6CD5\u6536\u653E\u8D77\u843D\u67B6"}:(i.flight.gearDown=!i.flight.gearDown,i.emitEvent("click",i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B (GEAR DOWN)":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77 (GEAR UP)"),{ok:!0,message:i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u8D77\u843D\u67B6"}}function wc(i,e){return e.piloting?(i.flight.flapsDown=!i.flight.flapsDown,i.emitEvent("click",i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00 (FLAPS ON)":"\u895F\u7FFC\u5DF2\u6536\u56DE (FLAPS OFF)"),{ok:!0,message:i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00":"\u895F\u7FFC\u5DF2\u6536\u56DE"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u895F\u7FFC"}}function Tc(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u6309 B \u53D1\u8D77\u673A\u957F\u5E7F\u64AD"};if(t.paCooldown>0)return{ok:!1,message:`\u673A\u957F\u5E7F\u64AD\u51B7\u5374\u4E2D (${Math.ceil(t.paCooldown)}s)`};let n=i.rng.pick(i.config.routes.paLines);t.paCooldown=20,t.lastPaText=n;for(let s of i.passengers)s.lost||(s.mood=je(s.mood+4,0,100));return i.emitEvent("pa",`\u{1F4E2} \u673A\u957F\u5E7F\u64AD\uFF1A${n}`),{ok:!0,message:"\u5DF2\u5E7F\u64AD\u5168\u8231 (+4 \u6EE1\u610F\u5EA6)"}}function Ac(i,e){let t=i.flight,n=i.route,s=i.config.hazards.costs;t.elapsedSec+=e,t.paCooldown>0&&(t.paCooldown=Math.max(0,t.paCooldown-e)),t.warningTimer>0&&(t.warningTimer-=e,t.warningTimer<=0&&(t.warning=null));let r=Array.from(i.players.values()).find(u=>u.piloting),a=i.hazards.some(u=>u.kind==="engine_fire"),o=i.hazards.some(u=>u.kind==="wing_ice");if(i.phase==="rollout"){t.altitudeM=0,t.verticalSpeedMps=0,t.pitchDeg+=(0-t.pitchDeg)*5*e,t.rollDeg+=(0-t.rollDeg)*6*e,t.autopilot=!1;let u=!!(r&&(r.pilotThrottle<0||r.pilotBrake));t.braking=u,r&&r.pilotThrottle>0?t.throttle=je(t.throttle+r.pilotThrottle*.6*e,0,1):u?t.throttle=Math.max(0,t.throttle-1.8*e):t.throttle=Math.max(0,t.throttle-.5*e),r&&(t.headingOffsetKm=je(t.headingOffsetKm+(r.pilotRoll||0)*.16*e,-3.5,3.5));let d=n.skyTheme==="arctic",f=u?d?36:62:11,x=t.bellyLanding?24:0,S=t.throttle*55-f-x;if(t.speedKmh=Math.max(0,t.speedKmh+S*e),t.runwayPosM+=t.speedKmh/3.6*e,t.distanceRemainingKm=Math.max(0,(t.runwayLengthM-t.runwayPosM)/1e3),t.bellyLanding&&t.speedKmh>30&&i.tick%10===0&&(t.hull=Math.max(0,t.hull-2)),Math.abs(t.headingOffsetKm)>1.85&&t.speedKmh>40){t.hull=Math.max(0,t.hull-35),hn(i,"crash");return}if(t.runwayPosM>=t.runwayLengthM){t.speedKmh>22?(t.hull=Math.max(0,t.hull-55),hn(i,"overrun")):hn(i,"runway");return}if(t.speedKmh<=3.5){hn(i,"runway");return}return}if(t.braking=!1,r){if(t.throttle=je(t.throttle+(r.pilotThrottle||0)*.55*e,0,1),t.boost=!!(r.pilotBoost&&t.throttle>.85&&t.fuel>2&&i.phase!=="approach"),!t.autopilot){let u=(r.pilotPitch||0)*15,d=(r.pilotRoll||0)*28;t.pitchDeg+=(u-t.pitchDeg)*3.8*e,t.rollDeg+=(d-t.rollDeg)*4.2*e}}else t.boost=!1,t.autopilot||(t.rollDeg*=1-1.2*e);if(t.autopilot){let u=bc(i);if(u)t.autopilot=!1,t.warning="AP_OFF",t.warningTimer=4,i.emitEvent("alarm",u);else{let f=Math.max(1500,(n.mountainHeightM||0)+450)-t.altitudeM;t.pitchDeg+=(je(f*.025,-8,8)-t.pitchDeg)*2.5*e;let x=je(-t.headingOffsetKm*10,-14,14);t.rollDeg+=(x-t.rollDeg)*2.4*e,t.throttle=je(t.throttle+(.72-t.throttle)*e,0,1)}}t.boost?(t.engineHeat+=18*e,t.engineHeat>=100&&!a&&(t.engineHeat=0,i.spawnSpecificHazard("engine_fire"))):t.engineHeat=Math.max(0,t.engineHeat-10*e);let c=(t.gearDown?.14:0)+(t.flapsDown?.11:0)+(o?.22:0)+(a?.24:0),l=t.fuel>0?t.throttle*(t.boost?550:440):0,h=Math.max(0,l*(1-c)-t.pitchDeg*3.5);if(t.speedKmh+=(h-t.speedKmh)*.85*e,i.phase==="boarding"&&t.throttle>.22&&(i.phase="takeoff",t.doorOpen?(t.warning="DOOR_OPEN",t.warningTimer=4,i.emitEvent("alarm","\u8B66\u544A\uFF1A\u540E\u767B\u673A\u8231\u95E8\u6CA1\u5173\u5C31\u5F00\u59CB\u6ED1\u8DD1\u4E86\uFF01")):i.emitEvent("chime","\u8DD1\u9053\u52A0\u901F\u4E2D\uFF01\u8FBE\u5230 220 km/h \u540E\u6309 S \u62C9\u8D77\u673A\u5934\u8D77\u98DE\uFF01")),i.phase==="takeoff"&&(t.speedKmh>=210&&t.pitchDeg>2.2?(t.verticalSpeedMps=Math.max(12,t.pitchDeg*8.5),t.altitudeM+=t.verticalSpeedMps*e):t.verticalSpeedMps=0,t.altitudeM>=180&&(i.phase="cruise",i.emitEvent("chime","\u8D77\u98DE\u6210\u529F\uFF01\u6309 L \u6536\u8D77\u843D\u67B6\u3001F \u6536\u895F\u7FFC\u3001P \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76\u53BB\u7167\u987E\u5BA2\u8231\uFF01"))),i.phase==="cruise"||i.phase==="approach"){let u=t.flapsDown?132:158,d=t.speedKmh<u?26:0;d>0&&t.altitudeM>30&&(t.warning="STALL",t.warningTimer=1);let f=t.pitchDeg*9.8-(o?12:0)-d;t.verticalSpeedMps=f,t.altitudeM=je(t.altitudeM+f*e,0,4200);let x=t.speedKmh/3600*1.45;t.distanceRemainingKm=Math.max(0,t.distanceRemainingKm-x*e);let S=t.turbulence*Math.sin(i.tick*.045)*.14;t.headingOffsetKm=je(t.headingOffsetKm+(t.rollDeg*.011+S)*e,-7.2,7.2);let g=(.035+t.throttle*.11)*(t.boost?6:1);t.fuel=Math.max(0,t.fuel-g*e);let m=Math.abs(t.headingOffsetKm),M=t.headingOffsetKm>0&&t.rollDeg<-4||t.headingOffsetKm<0&&t.rollDeg>4;if(m>2.2&&!M){if(t.offCourseSec+=e,t.offCourseSec>=12){t.offCourseSec=0;let _=m>5?s.offCourseFineFar:s.offCourseFineNear;t.fines+=_,t.warning="OFF_COURSE",t.warningTimer=3,i.emitEvent("alarm",`\u504F\u79BB NAV \u822A\u7EBF\uFF01\u7A7A\u7BA1\u7F5A\u6B3E -$${_}`)}}else t.offCourseSec=Math.max(0,t.offCourseSec-e*2);if(n.mountainHeightM>0&&t.distanceRemainingKm<n.distanceKm*.78&&t.distanceRemainingKm>n.distanceKm*.32&&t.altitudeM<n.mountainHeightM&&(t.warning="TERRAIN",t.warningTimer=1.5,i.tick%40===0&&i.emitEvent("alarm",`TERRAIN\uFF01\u524D\u65B9\u5C71\u8109\u9AD8\u5EA6 ${n.mountainHeightM}m\uFF0C\u5FEB\u62C9\u5347\uFF01`),t.altitudeM<n.mountainHeightM-280&&i.tick%60===0&&(t.hull=Math.max(5,t.hull-8),i.emitEvent("thud","\u673A\u8179\u64E6\u649E\u5C71\u810A\uFF01\u8239\u4F53\u53D7\u635F -8%\uFF01"))),t.skyHazard)t.skyHazard.timer-=e,(Math.abs(t.rollDeg)>12||t.pitchDeg>6)&&(t.skyHazard.dodged=!0),t.skyHazard.timer<=0&&(t.skyHazard.dodged?i.emitEvent("success","\u6F02\u4EAE\u89C4\u907F\u524D\u65B9\u7A7A\u4E2D\u969C\u788D\uFF01"):(t.hull=Math.max(5,t.hull-12),i.emitEvent("thud",`\u649E\u4E0A\u4E86${t.skyHazard.kind==="BIRDS"?"\u98DE\u9E1F\u7FA4":"\u70ED\u6C14\u7403"}\uFF01\u8239\u4F53 -12%\uFF01`),i.rng.chance(.55)&&i.spawnSpecificHazard("engine_fire")),t.skyHazard=null);else if(i.phase==="cruise"&&t.distanceRemainingKm>10&&i.rng.chance(9e-4*n.hazardRate)){let _=i.rng.chance(.6)?"BIRDS":"BALLOON";t.skyHazard={kind:_,timer:11,maxTimer:11,dodged:!1},t.warning=_==="BIRDS"?"BIRDS AHEAD":"TRAFFIC AHEAD",t.warningTimer=4,i.emitEvent("alarm",_==="BIRDS"?"BIRDS AHEAD\uFF0111\u79D2\u5185\u8F6C\u5411(A/D)\u6216\u722C\u5347(S)\u89C4\u907F\u9E1F\u7FA4\uFF01":"\u524D\u65B9\u70ED\u6C14\u7403\u95EF\u5165\u822A\u9053\uFF01\u8BF7\u7ACB\u5373\u8F6C\u5411\u89C4\u907F\uFF01")}if(i.phase==="cruise"&&t.distanceRemainingKm<=9&&(i.phase="approach",t.autopilot=!1,i.emitEvent("chime","\u8FDB\u5165\u6700\u540E 9km \u8FDB\u8FD1\uFF01\u8BF7\u56DE\u9A7E\u9A76\u4F4D\uFF1A\u6309 [L] \u653E\u8D77\u843D\u67B6\u3001[F] \u653E\u895F\u7FFC\u3001[Ctrl] \u51CF\u6CB9\u95E8\u3001[W] \u7F13\u6162\u4E0B\u964D\u5BF9\u51C6\u8DD1\u9053\uFF01")),t.hull<=0){hn(i,"crash");return}if(i.phase==="approach"&&t.distanceRemainingKm<=.05&&t.altitudeM>65){if(t.fuel>6){t.distanceRemainingKm=5.5,t.fines+=60,t.warning="GO AROUND",t.warningTimer=4,i.emitEvent("alarm","\u8FDB\u8FD1\u9AD8\u5EA6\u8FC7\u9AD8\u9519\u8FC7\u8DD1\u9053\uFF01\u81EA\u52A8\u590D\u98DE\u76D8\u65CB (+5.5km\uFF0C\u71C3\u6CB9/\u8BEF\u70B9 -$60)\uFF01");return}hn(i,"crash");return}if(i.phase==="approach"&&t.altitudeM<=10||i.phase==="approach"&&t.distanceRemainingKm<=.08&&t.altitudeM<=65){if(t.distanceRemainingKm>2.2){hn(i,"water");return}if(Math.abs(t.headingOffsetKm)>1.75){t.hull=Math.max(0,t.hull-45),hn(i,"crash");return}if(t.verticalSpeedMps<-26||Math.abs(t.rollDeg)>38){t.hull=Math.max(0,t.hull-60),hn(i,"crash");return}if(t.touchdownSpeedKmh=Math.round(t.speedKmh),t.runwayPosM=je((1.2-t.distanceRemainingKm)*140,0,Math.round(t.runwayLengthM*.35)),t.altitudeM=0,t.gearDown)t.speedKmh>275||t.verticalSpeedMps<-16?(t.hull=Math.max(10,t.hull-10),i.emitEvent("thud","\u91CD\u7740\u9646\u63A5\u5730\uFF01\u5FEB\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF\u5185\uFF01")):i.emitEvent("thud","\u4E3B\u8F6E\u63A5\u5730\uFF01\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\uFF0C\u7A33\u7A33\u505C\u5728\u8DD1\u9053\u7EFF\u8272\u505C\u673A\u533A\uFF01"),i.phase="rollout";else{if(t.bellyLanding=!0,t.hull=Math.max(0,t.hull-32),t.hull<=0||t.speedKmh>300){hn(i,"crash");return}i.phase="rollout",i.emitEvent("alarm","\u{1F4A5} \u5FD8\u4E86\u653E\u8D77\u843D\u67B6\uFF01\u673A\u8179\u706B\u82B1\u56DB\u6E85\u64E6\u5730\u6ED1\u884C\uFF01\u7ACB\u5373\u6309\u4F4F [Ctrl] \u6216 [Space] \u6B7B\u8E29\u5239\u8F66\uFF01")}return}if(i.phase==="cruise"&&t.altitudeM<=8&&t.elapsedSec>18){hn(i,"water");return}}if(t.turbulenceTimer>0)t.turbulenceTimer-=e,t.turbulenceTimer<=0&&(t.turbulence=0);else if((i.phase==="cruise"||i.phase==="approach")&&i.rng.chance(.0016*n.hazardRate)){t.turbulence=.52+i.rng.next()*.48*n.turbulenceStrength,t.turbulenceTimer=7+i.rng.next()*6,i.emitEvent("alarm","\u5F3A\u6C14\u6D41\u6C14\u7A74\u6765\u88AD\uFF01\u68C0\u67E5\u5168\u8231\u4E58\u5BA2\u5B89\u5168\u5E26\uFF01");for(let u of i.passengers)!u.lost&&!u.taped&&u.buckled&&i.rng.chance(u.unbuckleOnTurbulence)&&(u.buckled=!1)}}function hn(i,e="runway"){let t=i.flight,n=i.route,s=i.config.hazards.costs,r="\u4E1D\u6ED1\u7740\u9646 S",a=260,o=t.deliveryFreight,c=0,l=0,h=0;for(let _ of i.passengers){if(_.lost)continue;let T=_.mood>=50?1:.45;h+=Math.round(_.baseFare*n.baseMultiplier*T)}if(e==="crash"||e==="overrun")r=e==="overrun"?"\u51B2\u51FA\u8DD1\u9053\u5760\u6BC1 F (\u5239\u8F66\u592A\u665A!)":"\u5760\u673A\u8FEB\u964D F",a=0,o=0,h=0,c=s.crashWreckFee+i.passengers.length*60;else if(e==="water")r="\u6D77\u4E0A\u8FEB\u964D D (\u6551\u63F4\u961F\u51FA\u52A8)",a=0,o=0,l=s.waterRescueFee,h=Math.round(h*.4);else{let _=t.runwayPosM>=t.brakeZoneStartM&&t.runwayPosM<=t.brakeZoneEndM,T=Math.abs(t.headingOffsetKm)<=1.1;t.bellyLanding?(r="\u673A\u8179\u8FEB\u964D C (\u5FD8\u4E86\u653E\u8D77\u843D\u67B6!)",a=0):_&&T&&t.touchdownSpeedKmh<=265?(r="\u7CBE\u51C6\u505C\u9760\u7EFF\u533A S+",a=280):_?(r="\u7A33\u59A5\u7740\u9646 A",a=180):(r="\u504F\u79BB\u505C\u673A\u533A\u7740\u9646 B",a=90)}let u=Math.round(100-t.hull),d=u*s.hullRepairPerPercent,f=Math.round((100-t.fuel)*.55),x=Math.max(0,t.stolenCash-t.recoveredCash),S=t.upfrontFreight+o+h+t.serviceEarned+a,g=d+f+t.fines+t.lawsuits+c+l+x,m=S-g;i.bankCash+=m,e==="runway"&&(i.currentAirport=n.name);let M=i.cycleFlight>=i.config.routes.flightsPerCycle,y=i.bankCash>=i.quota;t.report={outcome:e,grade:r,upfrontFreight:t.upfrontFreight,deliveryFreightPaid:o,faresEarned:h,serviceEarned:t.serviceEarned,landingBonus:a,repairCost:d,hullDamagePct:u,fuelCost:f,fines:t.fines,lawsuits:t.lawsuits,lostPassengers:t.lostPassengers,wreckFee:c,waterRescue:l,netSteal:x,totalIn:S,totalOut:g,netFlightProfit:m,bankCash:i.bankCash,quota:i.quota,cycleFlight:i.cycleFlight,flightsPerCycle:i.config.routes.flightsPerCycle,cycleEnded:M,quotaMet:y},i.phase="debrief";for(let _ of i.players.values())_.piloting=!1,_.overboard=!1,_.zone="cabin",_.y=0;i.emitEvent("thud",`\u672C\u8D9F\u822A\u73ED\u7ED3\u7B97\u5B8C\u6210\uFF1A${r}`)}function Rc(i){let{layout:e,passengers:t}=i.config,n=Math.min(e.seats.length,i.route.passengers),s=i.rng.shuffle(e.seats).slice(0,n),r=t.archetypes,a=[];for(let c=0;c<n;c++)a.push(r[c%r.length]);let o=i.rng.shuffle(a);return s.map((c,l)=>{let h=o[l];return{id:`pax_${l+1}`,archetype:h.id,name:h.name,note:h.note,baseFare:h.baseFare,shirt:h.shirt,hair:h.hair,skin:h.skin,accessory:h.accessory,unbuckleOnTurbulence:h.unbuckleOnTurbulence,wanderChance:h.wanderChance,seatId:c.id,seatLabel:c.label,seatX:c.x,seatZ:c.z,aisleX:c.aisleX,side:c.side,x:c.x,z:c.z,bounceY:0,buckled:i.rng.chance(.55),taped:!1,wandering:!1,wanderingTarget:null,mood:84,expression:"happy",need:null,needCooldown:7+i.rng.range(0,14),slapStunTimer:0,stolenCash:0,stealTimer:t.rules.shiftyStealInterval,marshalCooldown:6,lost:!1,bubbleText:"",bubbleTimer:0}})}function Cc(i,e){let t=i.flight,n=i.config.passengers.rules,s=i.config.items.serviceNeeds,r=i.phase==="cruise"||i.phase==="approach",a=r&&(t.doorOpen||i.hazards.some(o=>o.kind==="hull_breach"));for(let o of i.passengers)if(!o.lost){if(o.slapStunTimer>0&&(o.slapStunTimer=Math.max(0,o.slapStunTimer-e)),o.bubbleTimer>0&&(o.bubbleTimer-=e,o.bubbleTimer<=0&&(o.bubbleText="")),a&&!o.buckled&&!o.taped){let c=i.config.layout.stations.cabinDoor,l=c.x-o.x,h=c.z-o.z,u=Math.hypot(l,h);if(o.wandering=!0,o.expression="panic",o.bounceY=.45+Math.abs(Math.sin(i.tick*.4))*.45,u<.75){o.lost=!0,t.lostPassengers+=1,t.lawsuits+=n.lawsuitPerLostPassenger,i.emitEvent("alarm",`\u60E8\u5267\uFF01${o.seatLabel} ${o.name} \u88AB\u5438\u51FA\u673A\u8231\uFF01\u5F8B\u5E08\u51FD\u8BC9\u8BBC\u8D39 +$${n.lawsuitPerLostPassenger}`);continue}o.x+=l/u*.95*e,o.z+=h/u*.95*e;continue}if(!o.buckled&&!o.taped&&t.turbulence>.28?(o.bounceY=Math.abs(Math.sin(i.tick*.34+o.seatX*3))*.72*t.turbulence,o.expression="panic",o.mood=je(o.mood-1.9*e,0,100),o.archetype==="sunburnt_tourist"&&i.rng.chance(.004)&&i.hazards.length<4&&(i.spawnSpecificHazard("vomit",o.aisleX,o.z),o.expression="sick",o.bubbleText="\u5455\u2026\u597D\u6655\uFF01",o.bubbleTimer=3.5)):o.bounceY*=.78,r&&o.slapStunTimer<=0){if(o.archetype==="shifty_character"&&!o.taped&&(o.stealTimer-=e,o.stealTimer<=0&&(o.stealTimer=n.shiftyStealInterval,Array.from(i.players.values()).some(l=>l.zone==="cabin"&&Math.hypot(l.x-o.x,l.z-o.z)<3)||(o.stolenCash+=n.shiftyStealAmount,t.stolenCash+=n.shiftyStealAmount,o.bubbleText="\u563F\u563F\uFF0C\u987A\u8D70$20\u2026",o.bubbleTimer=3,i.emitEvent("error",`${o.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u5077\u8D70\u4E86 $${n.shiftyStealAmount}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)))),o.archetype==="truth_seeker"&&!o.taped&&(!o.wandering&&!o.buckled&&i.rng.chance(.005)&&(o.wandering=!0,o.wanderingTarget="door",o.bubbleText="\u6211\u8981\u5F00\u95E8\u770B\u770B\u5730\u7403\u662F\u4E0D\u662F\u5E73\u7684\uFF01",o.bubbleTimer=4.5,i.emitEvent("alarm",`${o.seatLabel} \u771F\u76F8\u8FFD\u5BFB\u8005\u6B63\u8D70\u5411\u8231\u95E8\uFF01\u5FEB\u62E6\u4F4F\u4ED6\uFF01`)),o.wandering&&o.wanderingTarget==="door")){let c=i.config.layout.stations.cabinDoor,l=c.x+.55-o.x,h=c.z-o.z,u=Math.hypot(l,h);u>.35?(o.x+=l/u*.9*e,o.z+=h/u*.9*e):(t.doorOpen=!0,o.wandering=!1,o.x=o.seatX,o.z=o.seatZ,i.emitEvent("alarm","\u8B66\u62A5\uFF01\u771F\u76F8\u8FFD\u5BFB\u8005\u628A\u767B\u673A\u8231\u95E8\u62C9\u5F00\u4E86\uFF01\u5FEB\u53BB\u5173\u95E8\uFF01"))}if(o.archetype==="air_marshal"&&(o.marshalCooldown=Math.max(0,o.marshalCooldown-e),o.marshalCooldown<=0))if(o.mood<n.airMarshalArrestMood){let c=Array.from(i.players.values()).find(l=>!l.isBot&&l.zone==="cabin"&&!l.piloting&&Math.hypot(l.x-o.x,l.z-o.z)<2.8);c&&(c.arrestedTimer=n.airMarshalArrestDuration,o.marshalCooldown=25,o.expression="angry",o.bubbleText="\u670D\u52A1\u592A\u5DEE\uFF01\u4F60\u88AB\u902E\u6355\u4E86\uFF01",o.bubbleTimer=4.5,i.emitEvent("alarm",`\u7A7A\u8B66\u6EE1\u610F\u5EA6\u8FC7\u4F4E\uFF0C\u76F4\u63A5\u62F7\u4F4F\u4E86 ${c.name}\uFF08\u5B9A\u8EAB 5 \u79D2\uFF09\uFF01`))}else{let c=i.passengers.find(l=>!l.lost&&l.wandering&&l.id!==o.id);c&&(c.wandering=!1,c.x=c.seatX,c.z=c.seatZ,c.buckled=!0,o.marshalCooldown=n.airMarshalPatrolCooldown,o.bubbleText="\u56DE\u5EA7\u4F4D\u8001\u5B9E\u5F85\u7740\uFF01",o.bubbleTimer=3,i.emitEvent("chime",`\u4FBF\u8863\u7A7A\u8B66\u51FA\u624B\u628A ${c.seatLabel} \u62BC\u56DE\u4E86\u5EA7\u4F4D\uFF01`))}}if(o.need)o.need.timer-=e,o.expression!=="panic"&&o.slapStunTimer<=0&&(o.expression="waiting"),o.need.timer<=0&&(o.mood=je(o.mood-18,0,100),o.need=null,o.needCooldown=11+i.rng.range(0,10),o.expression="angry",i.emitEvent("error",`${o.seatLabel} ${o.name} \u7B49\u5F97\u6293\u72C2\u4E86\uFF01\u6EE1\u610F\u5EA6\u4E0B\u964D`));else if(r){o.needCooldown-=e;let c=i.passengers.filter(l=>!l.lost&&l.need).length;if(o.needCooldown<=0&&c<4){let l=i.rng.pick(s);o.archetype==="bulk_bro"&&i.rng.chance(.65)&&(l=s.find(h=>h.kind==="hot_meal")||l),o.need={...l,timer:l.duration,maxTimer:l.duration},o.expression="waiting",i.emitEvent("chime",`${o.seatLabel} ${o.name} \u547C\u53EB\uFF1A\u60F3\u8981 ${l.label}`)}else o.expression!=="panic"&&o.slapStunTimer<=0&&o.expression!=="sick"&&(o.expression=o.mood>=72?"happy":"waiting")}}}function Ic(i,e,t){let n=i.passengers.find(a=>a.id===t&&!a.lost),s=e.held?i.items.get(e.held):null;if(!n||!n.need||!s)return{ok:!1,message:"\u6CA1\u6709\u53EF\u4EA4\u4ED8\u7684\u9700\u6C42"};if(s.kind!==n.need.kind)return s.kind==="frozen_meal"&&n.need.kind==="hot_meal"?{ok:!1,message:"\u8FD9\u662F\u51BB\u50F5\u7684\u9910\u76D2\uFF01\u8BF7\u5148\u653E\u8FDB\u540E\u8231\u5FAE\u6CE2\u7089\u52A0\u70ED 7 \u79D2\uFF01"}:{ok:!1,message:`${n.seatLabel} \u60F3\u8981\u7684\u662F ${n.need.label}`};let r=n.need.reward;return i.flight.serviceEarned+=r,i.flight.servedCount+=1,n.mood=je(n.mood+26,0,100),n.expression="thrilled",n.bubbleText="\u4E94\u661F\u597D\u8BC4\uFF01",n.bubbleTimer=2.5,n.need=null,n.needCooldown=14+i.rng.range(0,12),i.items.delete(s.id),e.held=null,i.emitEvent("success",`\u9001\u8FBE ${n.seatLabel}\uFF01\u83B7\u5F97\u5C0F\u8D39 +$${r}`),{ok:!0,message:`\u670D\u52A1\u6210\u529F +$${r}`}}function Pc(i,e,t){let n=i.passengers.find(s=>s.id===t&&!s.lost);return n?n.buckled&&!n.wandering?{ok:!1,message:"\u5DF2\u7CFB\u597D\u5B89\u5168\u5E26"}:(n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.bounceY=0,n.mood=je(n.mood+8,0,100),i.flight.serviceEarned+=20,i.flight.buckledCount+=1,i.emitEvent("click",`\u5DF2\u4E3A ${n.seatLabel} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`),{ok:!0,message:"\u5B89\u5168\u5E26\u5DF2\u6263\u7D27 (+$20)"}):{ok:!1,message:"\u627E\u4E0D\u5230\u4E58\u5BA2"}}function Lc(i,e,t){let n=i.passengers.find(a=>a.id===t&&!a.lost),s=e.held?i.items.get(e.held):null;if(!n||s?.kind!=="duct_tape")return{ok:!1,message:"\u9700\u8981\u624B\u6301\u94F6\u8272\u80F6\u5E26"};if(n.taped)return{ok:!1,message:"\u4ED6\u5DF2\u7ECF\u88AB\u80F6\u5E26\u7F20\u6210\u6728\u4E43\u4F0A\u4E86\uFF01"};let r=i.config.passengers.rules.tapeSatisfactionPenalty;return n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.taped=!0,n.bounceY=0,n.mood=je(n.mood-r,0,100),n.expression="panic",n.bubbleText="\u5514\u5514\u5514\uFF01\uFF08\u88AB\u80F6\u5E26\u5C01\u5EA7\uFF09",n.bubbleTimer=3.5,i.emitEvent("tape",`\u5DF2\u7528\u94F6\u8272\u80F6\u5E26\u628A ${n.seatLabel} \u5F7B\u5E95\u56FA\u5B9A\u5728\u5EA7\u6905\u4E0A (-${r} \u6EE1\u610F\u5EA6)`),{ok:!0,message:"\u80F6\u5E26\u5C01\u5EA7\u6210\u529F\uFF01"}}function Dc(i,e){if(e.slapCooldown>0)return{ok:!1,message:"\u624B\u8FD8\u5728\u53D1\u9EBB\uFF0C\u7A0D\u7B49\u4E00\u4E0B\uFF01"};e.slapCooldown=.6,i.flight.slapCount+=1;let t=i.config.layout.slapReach;for(let n of i.passengers){if(n.lost)continue;if(Math.hypot(n.x-e.x,n.z-e.z)<=t){if(n.slapStunTimer=1.6,n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.stolenCash>0){let a=n.stolenCash;return n.stolenCash=0,i.flight.recoveredCash+=a,n.expression="panic",n.bubbleText=`\u522B\u6253\u4E86\uFF01$${a} \u8FD8\u7ED9\u4F60\uFF01`,n.bubbleTimer=3.5,i.emitEvent("slap",`\u556A\uFF01\u4E00\u5DF4\u638C\u4ECE ${n.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u624B\u91CC\u8FFD\u56DE $${a}\uFF01`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:`\u8FFD\u56DE\u8D43\u6B3E +$${a}\uFF01`}}let r=i.config.passengers.rules.slapInnocentPenalty;return n.mood=je(n.mood-r,0,100),n.expression="angry",n.bubbleText="\u6211\u8981\u6295\u8BC9 Trash Jets\uFF01",n.bubbleTimer=3,i.emitEvent("slap",`\u556A\uFF01\u4F60\u6247\u4E86 ${n.seatLabel} \u4E00\u5DF4\u638C\uFF08\u6EE1\u610F\u5EA6 -${r}\uFF09`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:"\u6E05\u8106\u7684\u4E00\u5DF4\u638C\uFF01"}}}for(let n of i.players.values())if(!(n.id===e.id||n.zone!==e.zone||n.overboard)&&Math.hypot(n.x-e.x,n.z-e.z)<=t)return n.slapStunTimer=1.2,i.emitEvent("slap",`\u556A\uFF01${e.name} \u7ED9\u4E86\u961F\u53CB ${n.name} \u4E00\u8BB0\u6E05\u9192\u5DF4\u638C\uFF01`),{ok:!0,message:`\u6247\u4E86 ${n.name} \u4E00\u5DF4\u638C\uFF01`};return i.emitEvent("whoosh",null),{ok:!0,message:"\u6325\u7A7A\u4E86\uFF01"}}function Nc(i,e){let t=e.held?i.items.get(e.held):null;if(!t)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u6574\u6D3B\u9053\u5177"};if(t.kind==="cork_blaster"){if(e.toolCooldown>0)return{ok:!1,message:"\u8F6F\u6728\u585E\u88C5\u586B\u4E2D\u2026"};e.toolCooldown=1.2;let n=12;return i.projectiles.push({id:`cork_${i.tick}_${e.id}`,kind:"cork",itemId:null,ownerId:e.id,zone:e.zone,x:e.x-Math.sin(e.yaw)*.45,y:e.y+1.42,z:e.z-Math.cos(e.yaw)*.45,vx:-Math.sin(e.yaw)*Math.cos(e.pitch)*n,vy:Math.sin(e.pitch)*n+1.4,vz:-Math.cos(e.yaw)*Math.cos(e.pitch)*n,age:0}),i.emitEvent("pop","\u5575\uFF01\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"),{ok:!0,message:"\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"}}if(t.kind==="megaphone"){if(e.toolCooldown>0)return{ok:!1,message:"\u5927\u5587\u53ED\u51B7\u5374\u4E2D\u2026"};e.toolCooldown=7.5;let n=0;for(let s of i.passengers)s.lost||Math.hypot(s.x-e.x,s.z-e.z)<=5.5&&((!s.buckled||s.wandering)&&n++,s.wandering=!1,s.x=s.seatX,s.z=s.seatZ,s.buckled=!0,s.bounceY=0,s.bubbleText="\u9075\u547D\uFF01\u9A6C\u4E0A\u5750\u597D\uFF01",s.bubbleTimer=2.6);return i.emitEvent("megaphone",`\u{1F4E3} \u5927\u5587\u53ED\u6012\u543C\uFF1A\u201CALL PASSENGERS BUCKLE UP!\u201D\uFF08\u9707\u6151 ${n} \u4EBA\u5750\u597D\uFF09`),{ok:!0,message:`\u5927\u5587\u53ED\u751F\u6548\uFF0C${n} \u4EBA\u4E56\u4E56\u5750\u597D\uFF01`}}return{ok:!1,message:"\u6B64\u7269\u54C1\u4E0D\u53EF\u76F4\u63A5\u4F7F\u7528"}}function Io(){return{state:"idle",timer:0}}function rd(i,e){let t=i.microwave,n=i.config.items.microwave;if(t.state==="cooking")t.timer+=e,t.timer>=n.cookSeconds&&(t.state="ready",i.emitEvent("ding","\u5FAE\u6CE2\u7089\u201C\u53EE\uFF01\u201D\u70ED\u822A\u7A7A\u9910\u51FA\u7089\u4E86\uFF0C\u5FEB\u53D6\u51FA\u6765\u5426\u5219\u4F1A\u70E7\u7740\uFF01"));else if(t.state==="ready"&&(t.timer+=e,t.timer>=n.burnSeconds)){t.state="burned";let s=i.config.layout.stations.microwave;i.spawnSpecificHazard("cabin_fire",s.x-.35,s.z),i.emitEvent("alarm","\u7CDF\u4E86\uFF01\u822A\u7A7A\u9910\u70E4\u7126\u4E86\uFF0C\u5FAE\u6CE2\u7089\u7740\u706B\u4E86\uFF01\u5FEB\u62FF\u3010\u706D\u706B\u5668\u3011\uFF01")}}function Fc(i,e){let t=i.microwave,n=e.held?i.items.get(e.held):null;if(t.state==="burned"){if(i.hazards.some(r=>r.kind==="cabin_fire"))return{ok:!1,message:"\u5FAE\u6CE2\u7089\u6B63\u5728\u7740\u706B\uFF01\u8BF7\u5148\u7528\u706D\u706B\u5668\u6251\u706D\uFF01"};t.state="idle",t.timer=0}if(t.state==="idle")return n?.kind!=="frozen_meal"?{ok:!1,message:"\u8BF7\u5148\u62FF\u4E00\u4EFD\u3010\u51B7\u51BB\u822A\u7A7A\u9910\u3011\u653E\u8FDB\u5FAE\u6CE2\u7089\u52A0\u70ED"}:(i.items.delete(n.id),e.held=null,t.state="cooking",t.timer=0,i.emitEvent("click","\u51B7\u51BB\u9910\u5DF2\u653E\u5165\u5FAE\u6CE2\u7089\uFF087\u79D2\u52A0\u70ED\uFF0C\u522B\u5FD8\u53D6\u51FA\uFF01\uFF09"),{ok:!0,message:"\u52A0\u70ED\u4E2D (7s)\u2026"});if(t.state==="cooking")return{ok:!1,message:`\u8FD8\u5728\u52A0\u70ED\u4E2D\uFF0C\u5269\u4F59 ${Math.max(0,i.config.items.microwave.cookSeconds-t.timer).toFixed(1)} \u79D2\u2026`};if(t.state==="ready"){if(e.held)return{ok:!1,message:"\u53CC\u624B\u7A7A\u7740\u624D\u80FD\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"};let s=`hot_meal_${i.tick}_${e.id}`;return i.items.set(s,{id:s,kind:"hot_meal",name:"\u70ED\u822A\u7A7A\u9910",category:"service",infinite:!1,owner:e.id,x:e.x,y:1,z:e.z,color:"#f97316"}),e.held=s,t.state="idle",t.timer=0,i.emitEvent("pickup","\u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"),{ok:!0,message:"\u5DF2\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"}}return{ok:!1,message:"\u5FAE\u6CE2\u7089\u4E0D\u53EF\u7528"}}function Po(i,e,t=null,n=null){let s=i.config.hazards.types[e];if(!s||["power_out","antenna_broken"].includes(e)&&i.hazards.some(u=>u.kind===e))return null;let r=i.config.layout.roofBounds.y,a=t,o=.08,c=n;if(e==="cabin_fire")a=a??.85,o=.85,c=c??5.1;else if(e==="vomit")a=a??i.rng.range(-.35,.35),o=.04,c=c??i.rng.range(-2.6,2.6);else if(e==="hull_breach")a=(i.rng.chance(.5)?-1:1)*1.78,o=1.25,c=i.rng.pick([-2.8,-.9,1]);else if(e==="power_out"){let u=i.config.layout.stations.fuseBox;a=u.x,o=u.y,c=u.z,i.flight.powerOn=!1}else e==="engine_fire"?(a=(i.rng.chance(.5)?-1:1)*3.85,o=r+.1,c=-.7):e==="wing_ice"?(a=(i.rng.chance(.5)?-1:1)*3.5,o=r+.08,c=-.55):e==="antenna_broken"&&(a=0,o=r+.35,c=-3.8);let l={id:`haz_${i.tick}_${Math.floor(i.rng.next()*1e3)}`,kind:e,label:s.label,zone:s.zone,tool:s.tool,toolLabel:s.toolLabel,x:a,y:o,z:c,createdTick:i.tick};i.hazards.push(l);let h=s.zone==="roof"?"\u8BF7\u722C\u4E0A\u673A\u9876\u68C0\u4FEE\u68AF\u5904\u7406\uFF01":"";return i.emitEvent("alarm",`\u7A81\u53D1\u6545\u969C\uFF1A${s.label}\uFF01\u9700\u3010${s.toolLabel}\u3011${h}`),l}function Uc(i,e){let t=i.flight,n=i.config.hazards,s=i.phase==="cruise"||i.phase==="approach";rd(i,e);let r=n.roofHatchTear;t.roofHatchOpen&&!t.roofHatchTorn&&t.altitudeM>r.minAltitudeM&&t.speedKmh>r.minSpeedKmh?(t.roofHatchOpenSec+=e,t.roofHatchOpenSec>=r.tearSeconds&&(t.roofHatchTorn=!0,t.hull=Math.max(5,t.hull-6),i.emitEvent("alarm","\u7CDF\u7CD5\uFF01\u9AD8\u7A7A\u5FD8\u8BB0\u5173\u673A\u9876\u8231\u76D6\uFF0C\u8231\u76D6\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01\u8239\u4F53 -6%\uFF01"))):t.roofHatchOpen||(t.roofHatchOpenSec=0);for(let c of i.hazards){let l=n.types[c.kind];if(l&&(l.hullDps&&(t.hull=Math.max(0,t.hull-l.hullDps*e)),l.moodDps))for(let h of i.passengers)h.lost||(h.mood=je(h.mood-l.moodDps*e,0,100))}let a=Array.from(i.players.values()).filter(c=>!c.isBot).length,o=Math.min(4,Math.max(2,a+1));if(s&&i.hazards.length<o&&i.rng.chance(.0017*i.route.hazardRate)){let c=["vomit","cabin_fire","hull_breach","power_out","engine_fire","antenna_broken"];(i.route.skyTheme==="arctic"||i.route.danger>=3)&&c.push("wing_ice","wing_ice");let l=i.rng.pick(c);Po(i,l)}}function Oc(i,e,t){let n=i.hazards.findIndex(c=>c.id===t);if(n===-1)return{ok:!1,message:"\u8BE5\u6545\u969C\u5DF2\u6392\u9664"};let s=i.hazards[n],r=i.config.hazards.types[s.kind],a=e.held?i.items.get(e.held):null;if(r.tool!==null&&a?.kind!==r.tool)return{ok:!1,message:`\u9700\u8981\u624B\u6301\u3010${r.toolLabel}\u3011\u624D\u80FD\u5904\u7406 ${s.label}\uFF01`};i.hazards.splice(n,1),s.kind==="power_out"&&(i.flight.powerOn=!0),s.kind==="cabin_fire"&&i.microwave.state==="burned"&&(i.microwave.state="idle",i.microwave.timer=0),i.flight.repairedCount+=1,i.flight.serviceEarned+=r.reward;let o=s.kind.includes("fire")?"spray":s.kind==="wing_ice"?"hammer":"success";return i.emitEvent(o,`\u6210\u529F\u6392\u9664\u3010${s.label}\u3011\uFF01\u7EF4\u4FEE\u5956\u52B1 +$${r.reward}`,{x:s.x,y:s.y,z:s.z}),{ok:!0,message:`\u5DF2\u6392\u9664 ${s.label} (+$${r.reward})`}}function Bc(i,e,t){if(!e.connected||e.zone!=="cabin"||e.overboard)return;if(e.slapStunTimer>0){e.slapStunTimer=Math.max(0,e.slapStunTimer-t),e.forward=0;return}if(e.botCooldown>0){e.botCooldown-=t,e.forward=0;return}let n=0,s=3.2,r=null,a=i.hazards.find(h=>h.kind==="power_out");if(a&&(n=-.6,s=6.2,r=()=>i.performAction(e.id,{type:"fix_hazard",targetId:a.id})),!r){let h=i.passengers.find(u=>!u.lost&&(u.wandering||!u.buckled&&i.flight.turbulence>.25));h&&(n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"buckle_passenger",targetId:h.id}))}if(!r){let h=i.passengers.find(u=>!u.lost&&u.need&&["coffee","soda","pillow"].includes(u.need.kind));if(h){let u=e.held?i.items.get(e.held):null;if(!u||u.kind!==h.need.kind){u&&i.performAction(e.id,{type:"drop"});let d=i.config.items.items.find(f=>f.kind===h.need.kind);d&&(n=d.x>0?.45:-.45,s=d.z,r=()=>i.performAction(e.id,{type:"grab",item:d.id}))}else n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"serve_passenger",targetId:h.id})}}let o=n-e.x,c=s-e.z;Math.hypot(o,c)>.42?(e.yaw=Math.atan2(-o,-c),e.forward=.78,e.strafe=0):(e.forward=0,e.strafe=0,r&&(r(),e.botCooldown=1.45))}var hr=class{constructor(e,t=Date.now()&4294967295){this.config=e,this.rng=yc(t),this.epoch=Math.floor(this.rng.next()*1e9).toString(16),this.tick=0,this.revision=0,this.transfers=0,this.players=new Map,this.items=new Map,this.passengers=[],this.hazards=[],this.projectiles=[],this.events=[],this.phase="briefing",this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=e.routes.quotas[0],this.currentAirport=e.routes.startAirport,this.routeChoices=this._rollRouteChoices(),this.route=this.routeChoices[0],this.aiCrewEnabled=!0,this.microwave=Io(),this.flight=Co(this.route,this.day,1,this.currentAirport),this._resetItems()}_rollRouteChoices(){let e=this.config.routes.airports,t=e.filter(c=>c.name!==this.currentAirport),s=[...t.length>=3?t:e].sort((c,l)=>c.danger-l.danger),r=s[0],a=s[Math.floor(s.length/2)],o=s[s.length-1];return[r,a,o].map(c=>({...c}))}_resetItems(){this.items.clear();for(let e of this.config.items.items)this.items.set(e.id,{...e,owner:null,homeX:e.x,homeY:e.y,homeZ:e.z})}emitEvent(e,t=null,n=null){this.events.push({sound:e,toast:t,pos:n,tick:this.tick}),this.events.length>24&&this.events.shift()}spawnSpecificHazard(e,t=null,n=null){return Po(this,e,t,n)}attachPlayer(e,t,n=!1){if(this.players.has(e)){let c=this.players.get(e);return c.connected=!0,c}let s=this.config.layout.spawns,[r,a]=s[this.players.size%s.length],o={id:e,name:t,isBot:n,x:r,y:0,z:a,yaw:0,pitch:0,forward:0,strafe:0,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1,seq:0,ack:0,connected:!0,held:null,colour:e%this.config.layout.crewPalette.length,zone:"cabin",piloting:!1,overboard:!1,arrestedTimer:0,slapCooldown:0,slapStunTimer:0,toolCooldown:0,botCooldown:0};return this.players.set(e,o),o}detachPlayer(e){let t=this.players.get(e);t&&(t.connected=!1,t.piloting=!1,t.held&&this.performAction(e,{type:"drop"}))}startRoute(e,t=!0){let n=this.routeChoices.find(a=>a.id===e)||this.config.routes.airportsById[e]||this.routeChoices[0];this.route={...n},this.aiCrewEnabled=t,this.cycleFlight=Math.min(this.config.routes.flightsPerCycle,this.cycleFlight+1),this.phase="boarding",this.hazards=[],this.projectiles=[],this.microwave=Io(),this.flight=Co(this.route,this.day,this.cycleFlight,this.currentAirport),this._resetItems();let s=0,r=this.config.layout.spawns;for(let a of this.players.values()){let[o,c]=r[s%r.length];a.x=o,a.y=0,a.z=c,a.yaw=0,a.pitch=0,a.held=null,a.zone="cabin",a.piloting=!1,a.overboard=!1,a.arrestedTimer=0,s++}t&&!this.players.has(99)?this.attachPlayer(99,"AI\u526F\u4E58 \xB7 \u5C0F\u822A",!0):!t&&this.players.has(99)&&this.players.delete(99),this.passengers=Rc(this),this.emitEvent("chime",`\u7B2C ${this.cycleFlight}/3 \u8D9F\uFF1A\u98DE\u5F80 ${this.route.shortName}\uFF01\u9884\u4ED8\u8D27\u8FD0 +$${this.route.upfrontFreight} \u5DF2\u5165\u8D26\uFF0C\u5FEB\u5173\u8231\u95E8\u8D77\u98DE\uFF01`),this.revision++}continueFromDebrief(){if(this.phase!=="debrief")return;let e=this.flight.report;if(e&&e.cycleEnded)if(e.quotaMet){this.cycleIndex+=1;let t=this.config.routes.quotas;this.quota=this.cycleIndex<t.length?t[this.cycleIndex]:Math.round(this.quota*1.45),this.cycleFlight=0,this.day+=1,this.emitEvent("success",`\u606D\u559C\u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F\uFF0C\u65B0\u76EE\u6807 $${this.quota}\uFF01`)}else this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=this.config.routes.quotas[0],this.currentAirport=this.config.routes.startAirport,this.emitEvent("error","\u672A\u5B8C\u6210\u5468\u671F\u914D\u989D\uFF0CTrash Jets \u7834\u4EA7\u91CD\u7EC4\uFF01\u56DE\u5230 Day 1\uFF01");else this.day+=1;this.routeChoices=this._rollRouteChoices(),this.phase="briefing",this.revision++}applyInput(e,t){let n=this.players.get(e);return n?(n.seq=t.seq??n.seq+1,typeof t.yaw=="number"&&Number.isFinite(t.yaw)&&(n.yaw=t.yaw),typeof t.pitch=="number"&&Number.isFinite(t.pitch)&&(n.pitch=je(t.pitch,-1.28,1.28)),n.forward=je(t.forward??0,-1,1),n.strafe=je(t.strafe??0,-1,1),n.crouching=!!t.crouching,n.pilotThrottle=je(t.pilotThrottle??0,-1,1),n.pilotPitch=je(t.pilotPitch??0,-1,1),n.pilotRoll=je(t.pilotRoll??0,-1,1),n.pilotBoost=!!t.pilotBoost,n.pilotBrake=!!t.pilotBrake,!0):!1}getBestInteraction(e){let t=this.players.get(e);if(!t||t.overboard)return null;if(t.arrestedTimer>0)return{type:"hint",label:`\u4F60\u88AB\u4FBF\u8863\u7A7A\u8B66\u62F7\u4F4F\u4E86\uFF01\u5269\u4F59 ${t.arrestedTimer.toFixed(1)} \u79D2`};if(t.piloting)return this.phase==="rollout"?{type:"leave_cockpit",label:"\u{1F6D1} \u8DD1\u9053\u6ED1\u884C\u4E2D\uFF01\u6309\u4F4F [Ctrl / Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF \xB7 [A/D] \u5FAE\u8C03\u65B9\u5411"}:{type:"leave_cockpit",label:"[E] \u79BB\u5EA7 \xB7 [Shift/Ctrl] \u6CB9\u95E8 \xB7 [W/S/A/D] \u59FF\u6001 \xB7 [P] \u81EA\u52A8\u9A7E\u9A76 \xB7 [L] \u8D77\u843D\u67B6 \xB7 [F] \u895F\u7FFC \xB7 [B] \u5E7F\u64AD"};let n=this.config.layout.stations,s=this.config.layout.reach,r=t.held?this.items.get(t.held):null,a=null,o=h=>{a||(a={type:"hint",label:h})},l=(()=>{if(t.held||t.zone!=="cabin")return null;let h=Math.max(s,2.65),u=-Math.sin(t.yaw),d=-Math.cos(t.yaw),f=null,x=1/0;for(let S of this.items.values()){if(S.owner!==null)continue;let g=S.x-t.x,m=S.z-t.z,M=Math.hypot(g,m);if(M>h)continue;let y=M<.05?1:(u*g+d*m)/M;if(M>=.95&&y<.12)continue;let _=M-y*1.45;_<x&&(x=_,f={item:S,d:M,dot:y})}return f})();for(let h of this.hazards)if(h.zone===t.zone&&Yn(t,h.x,h.z,2.45)){if(h.tool===null||r?.kind===h.tool)return{type:"fix_hazard",targetId:h.id,label:`\u6309 [E] \u5904\u7406\uFF1A${h.label}`};o(`\u9700\u624B\u6301\u3010${h.toolLabel}\u3011\u5904\u7406 ${h.label}`)}if(l&&(t.pitch<-.32||l.dot>.72&&l.d<1.85))return{type:"grab",item:l.item.id,label:`\u6309 [E] \u62FF\u8D77 ${l.item.name}`};if(Yn(t,n.roofHatch.x,n.roofHatch.z,n.roofHatch.reach))return t.zone==="roof"?{type:"toggle_roof",label:"\u6309 [E] \u722C\u56DE\u5BA2\u8231\u5185\u90E8"}:{type:"toggle_roof",label:this.flight.roofHatchOpen?"\u6309 [E] \u722C\u4E0A\u673A\u9876/\u673A\u7FFC\u68C0\u4FEE\uFF08[F] \u5173\u95ED\u8231\u76D6\u9632\u98CE\u6495\uFF09":"\u6309 [E] \u6253\u5F00\u8231\u76D6\u5E76\u722C\u4E0A\u673A\u9876/\u673A\u7FFC"};if(t.zone==="roof")return a||{type:"hint",label:"\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\u5439\u98DE \xB7 \u6CBF\u673A\u8EAB/\u673A\u7FFC\u8D70\u5230\u7EA2\u6807\u6545\u969C\u5904\u7EF4\u4FEE"};if(Yn(t,n.pilotSeat.x,n.pilotSeat.z,n.pilotSeat.reach))return{type:"enter_cockpit",label:"\u6309 [E] \u5750\u4E0A\u9A7E\u9A76\u4F4D\u63A7\u5236\u98DE\u673A"};if(Yn(t,n.cabinDoor.x,n.cabinDoor.z,n.cabinDoor.reach))return{type:"toggle_door",label:this.flight.doorOpen?"\u6309 [E] \u5173\u95ED\u767B\u673A\u8231\u95E8":"\u6309 [E] \u6253\u5F00\u767B\u673A\u8231\u95E8"};if(Yn(t,n.microwave.x,n.microwave.z,n.microwave.reach)){if(this.microwave.state==="ready")return{type:"microwave",label:"\u6309 [E] \u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"};if(this.microwave.state==="cooking"){let h=Math.max(0,this.config.items.microwave.cookSeconds-this.microwave.timer);o(`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\u2026 \u5269\u4F59 ${h.toFixed(1)}s`)}else if(r?.kind==="frozen_meal")return{type:"microwave",label:"\u6309 [E] \u5C06\u51B7\u51BB\u822A\u7A7A\u9910\u653E\u5165\u5FAE\u6CE2\u7089 (7s)"}}for(let h of this.passengers)if(!h.lost&&Yn(t,h.x,h.z,2.05)){if(h.need&&r&&r.kind===h.need.kind)return{type:"serve_passenger",targetId:h.id,label:`\u6309 [E] \u7ED9 ${h.seatLabel} ${h.name} \u9001\u4E0A ${h.need.label} (+$${h.need.reward})`};if(r?.kind==="duct_tape"&&!h.taped)return{type:"tape_passenger",targetId:h.id,label:`\u6309 [E] \u7528\u94F6\u8272\u80F6\u5E26\u628A ${h.seatLabel} ${h.name} \u7F20\u6B7B\u5728\u5EA7\u4F4D\u4E0A`};if(!h.buckled||h.wandering)return{type:"buckle_passenger",targetId:h.id,label:`\u6309 [E] \u4E3A ${h.seatLabel} ${h.name} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`};h.stolenCash>0&&o(`${h.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u85CF\u4E86 $${h.stolenCash}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)}if(t.held){for(let h of this.players.values())if(h.id!==t.id&&!h.held&&h.zone===t.zone&&!h.overboard&&Yn(t,h.x,h.z,this.config.layout.giveReach))return{type:"give",target:h.id,label:`\u6309 [G] \u628A ${r.name} \u9012\u7ED9 ${h.name}`}}return l?{type:"grab",item:l.item.id,label:`\u6309 [E] \u62FF\u8D77 ${l.item.name}`}:a}performAction(e,t){let n=this.players.get(e);if(!n)return{ok:!1,message:"\u73A9\u5BB6\u4E0D\u5728\u673A\u8231"};let s=t.type;if(s==="start_route")return this.startRoute(t.routeId,t.aiCrewEnabled??this.aiCrewEnabled),{ok:!0,message:"\u822A\u7EBF\u5DF2\u5F00\u542F"};if(s==="continue_debrief")return this.continueFromDebrief(),{ok:!0,message:"\u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5"};if(n.overboard)return{ok:!1,message:"\u4F60\u5DF2\u6389\u51FA\u673A\u5916\uFF0C\u89C2\u6218\u81F3\u672C\u8D9F\u964D\u843D\uFF01"};if(n.arrestedTimer>0)return{ok:!1,message:"\u88AB\u7A7A\u8B66\u62F7\u4F4F\u4E2D\uFF0C\u6682\u65F6\u52A8\u5F39\u4E0D\u5F97\uFF01"};if(s==="toggle_autopilot")return Sc(this,n);if(s==="toggle_gear")return Ec(this,n);if(s==="toggle_flaps")return wc(this,n);if(s==="pa_announce")return Tc(this,n);if(s==="slap")return Dc(this,n);if(s==="use_tool")return Nc(this,n);if(s==="enter_cockpit"){if(Array.from(this.players.values()).some(a=>a.id!==n.id&&a.piloting))return{ok:!1,message:"\u9A7E\u9A76\u4F4D\u5DF2\u6709\u4EBA\u5C31\u5EA7\uFF01"};let r=this.config.layout.stations.pilotSeat;return n.piloting=!0,n.x=r.x,n.z=r.z,n.yaw=0,n.pitch=-.04,{ok:!0,message:"\u5DF2\u5C31\u5EA7\u9A7E\u9A76\u4F4D\uFF01Shift \u52A0\u901F\uFF0CS \u62AC\u8F6E\uFF0CP \u81EA\u52A8\u9A7E\u9A76"}}if(s==="leave_cockpit")return n.piloting=!1,n.x=0,n.z=-5.65,{ok:!0,message:"\u5DF2\u79BB\u5F00\u9A7E\u9A76\u4F4D"};if(s==="toggle_door")return this.flight.doorOpen=!this.flight.doorOpen,this.emitEvent("thud",this.flight.doorOpen?"\u767B\u673A\u8231\u95E8\u5DF2\u6253\u5F00\uFF01":"\u767B\u673A\u8231\u95E8\u5DF2\u9501\u95ED\uFF01"),{ok:!0,message:this.flight.doorOpen?"\u8231\u95E8\u5DF2\u6253\u5F00":"\u8231\u95E8\u5DF2\u9501\u95ED"};if(s==="close_roof_hatch")return this.flight.roofHatchTorn?{ok:!1,message:"\u8231\u76D6\u5DF2\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01"}:(this.flight.roofHatchOpen=!1,this.flight.roofHatchOpenSec=0,this.emitEvent("click","\u5DF2\u968F\u624B\u5173\u95ED\u673A\u9876\u8231\u76D6\uFF01"),{ok:!0,message:"\u673A\u9876\u8231\u76D6\u5DF2\u5173\u95ED"});if(s==="toggle_roof")return n.zone==="cabin"?(this.flight.roofHatchOpen=!0,n.zone="roof",n.x=0,n.z=5.4,n.y=this.config.layout.roofBounds.y,this.emitEvent("whoosh","\u5DF2\u722C\u4E0A\u673A\u9876\uFF01\u6309 [F] \u968F\u624B\u5173\u8231\u76D6\uFF0C\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\uFF01")):(n.zone="cabin",n.x=0,n.z=6,n.y=0,this.flight.roofHatchTorn||(this.flight.roofHatchOpen=!1),this.emitEvent("click","\u5DF2\u5B89\u5168\u722C\u56DE\u5BA2\u8231\u5E76\u987A\u624B\u5173\u597D\u8231\u76D6\uFF01")),{ok:!0,message:n.zone==="roof"?"\u5230\u8FBE\u673A\u9876":"\u8FD4\u56DE\u5BA2\u8231"};if(s==="microwave")return Fc(this,n);if(s==="serve_passenger")return Ic(this,n,t.targetId);if(s==="buckle_passenger")return Pc(this,n,t.targetId);if(s==="tape_passenger")return Lc(this,n,t.targetId);if(s==="fix_hazard")return Oc(this,n,t.targetId);if(s==="grab"){if(n.held)return{ok:!1,message:"\u53CC\u624B\u5DF2\u7ECF\u62FF\u7740\u4E1C\u897F\u4E86"};let r=this.items.get(t.item);if(!r||r.owner!==null)return{ok:!1,message:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70"};if(r.infinite){let a=`${r.id}_${this.tick}_${e}`;this.items.set(a,{...r,id:a,infinite:!1,owner:e}),n.held=a}else r.owner=e,n.held=r.id;return this.emitEvent("pickup"),this.revision++,{ok:!0,message:`\u62FF\u8D77\u4E86 ${r.name}`}}if(s==="drop"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};let r=this.items.get(n.held);if(r){let a=n.x-Math.sin(n.yaw)*.68,o=n.z-Math.cos(n.yaw)*.68,c=null;if(n.zone==="cabin"){for(let h of this.config.layout.counters)if(Math.abs(a-h.x)<=h.width/2+.2&&Math.abs(o-h.z)<=h.depth/2+.2){c=h;break}}r.owner=null,c?(r.x=je(a,c.x-c.width/2+.1,c.x+c.width/2-.1),r.y=c.height+.08,r.z=je(o,c.z-c.depth/2+.1,c.z+c.depth/2-.1)):n.zone==="cabin"&&ms(a,o,this.config.layout)?(r.x=a,r.y=.16,r.z=o):n.zone==="cabin"?(r.x=n.x,r.y=.16,r.z=n.z):(r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ);let l=Array.from(this.items.values()).filter(h=>h.category==="service"&&!h.infinite&&h.owner===null);l.length>18&&this.items.delete(l[0].id),this.emitEvent("click",`\u5DF2\u653E\u4E0B ${r.name}`,{x:r.x,y:r.y,z:r.z})}return n.held=null,this.revision++,{ok:!0,message:"\u7269\u54C1\u5DF2\u653E\u4E0B"}}if(s==="throw"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u53EF\u6295\u63B7\u7269\u54C1"};let r=this.items.get(n.held),a=je(t.charge??.6,.25,1)*9.5;return n.held=null,r&&(r.owner=-1,this.projectiles.push({id:`proj_${this.tick}_${e}`,kind:r.kind,itemId:r.id,ownerId:e,zone:n.zone,x:n.x-Math.sin(n.yaw)*.45,y:n.y+1.38,z:n.z-Math.cos(n.yaw)*.45,vx:-Math.sin(n.yaw)*Math.cos(n.pitch)*a,vy:Math.sin(n.pitch)*a+2.4,vz:-Math.cos(n.yaw)*Math.cos(n.pitch)*a,age:0}),this.emitEvent("whoosh",`\u629B\u51FA\u4E86 ${r.name}\uFF01`)),{ok:!0,message:"\u5DF2\u6295\u63B7"}}if(s==="give"){let r=this.players.get(t.target);if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};if(!r||r.id===e||r.held||r.overboard)return{ok:!1,message:"\u961F\u53CB\u6682\u65F6\u65E0\u6CD5\u63A5\u6536"};let a=this.items.get(n.held);return r.held=n.held,n.held=null,a.owner=r.id,this.transfers++,this.revision++,this.emitEvent("success",`\u5DF2\u5C06 ${a.name} \u9012\u7ED9 ${r.name}`),{ok:!0,message:`\u5DF2\u9012\u7ED9 ${r.name}`}}return{ok:!1,message:"\u672A\u77E5\u64CD\u4F5C"}}step(){this.tick++;let e=this.config.layout.step;for(let n of this.players.values())n.slapCooldown>0&&(n.slapCooldown=Math.max(0,n.slapCooldown-e)),n.slapStunTimer>0&&(n.slapStunTimer=Math.max(0,n.slapStunTimer-e)),n.toolCooldown>0&&(n.toolCooldown=Math.max(0,n.toolCooldown-e)),n.arrestedTimer>0&&(n.arrestedTimer=Math.max(0,n.arrestedTimer-e));this.aiCrewEnabled&&this.players.has(99)&&this.phase!=="briefing"&&this.phase!=="debrief"&&Bc(this,this.players.get(99),e);let t=Array.from(this.players.values());for(let n of t)vc(n,e,this.config.layout,this.flight,t,this.tick).fellOff&&!n.overboard&&(n.overboard=!0,n.held&&this.performAction(n.id,{type:"drop"}),this.emitEvent("alarm",`\u60E8\u4E86\uFF01${n.name} \u88AB\u9AD8\u7A7A\u72C2\u98CE\u5439\u4E0B\u673A\u7FFC\uFF01\u8FDB\u5165\u5916\u90E8\u89C2\u6218\u89C6\u89D2\u76F4\u81F3\u843D\u5730\uFF01`)),n.ack=n.seq;Mc(this,e),!(this.phase==="briefing"||this.phase==="debrief")&&(Ac(this,e),this.phase!=="debrief"&&(Cc(this,e),Uc(this,e)))}snapshot(){let e=this.events.splice(0,this.events.length);return{type:"state",epoch:this.epoch,tick:this.tick,phase:this.phase,day:this.day,cycleFlight:this.cycleFlight,bankCash:this.bankCash,quota:this.quota,currentAirport:this.currentAirport,routeChoices:this.routeChoices,route:this.route,microwave:{...this.microwave},flight:{...this.flight},players:Array.from(this.players.values()).map(t=>({id:t.id,name:t.name,isBot:t.isBot,x:Number(t.x.toFixed(4)),y:Number(t.y.toFixed(4)),z:Number(t.z.toFixed(4)),yaw:Number(t.yaw.toFixed(4)),pitch:Number(t.pitch.toFixed(4)),crouching:t.crouching,ack:t.ack,connected:t.connected,held:t.held,colour:t.colour,zone:t.zone,piloting:t.piloting,overboard:t.overboard,arrestedTimer:Number(t.arrestedTimer.toFixed(2)),slapStunTimer:Number(t.slapStunTimer.toFixed(2)),moving:!!(t.forward||t.strafe)})),items:Array.from(this.items.values()).map(t=>({...t})),passengers:this.passengers.map(t=>({...t,need:t.need?{...t.need}:null})),hazards:this.hazards.map(t=>({...t})),projectiles:this.projectiles.map(t=>({...t})),transfers:this.transfers,revision:this.revision,events:e}}};var Li=class{constructor(){this._stateListeners=[],this._resultListeners=[],this._statusListeners=[]}onState(e){this._stateListeners.push(e)}onResult(e){this._resultListeners.push(e)}onStatus(e){this._statusListeners.push(e)}_emitState(e){for(let t of this._stateListeners)t(e)}_emitResult(e){for(let t of this._resultListeners)t(e)}_emitStatus(e){for(let t of this._statusListeners)t(e)}};var ur=class extends Li{constructor(e,t="\u673A\u957F \xB7 \u4F60"){super(),this.config=e,this.selfId=1,this.world=new hr(e),this.world.attachPlayer(this.selfId,t,!1),this._timer=null}async connect(){this._emitStatus({connected:!0,mode:"local",label:"\u672C\u5730\u5355\u673A \xB7 20Hz \u6743\u5A01\u4EFF\u771F",latencyMs:0}),this._emitState(this.world.snapshot());let e=Math.round(this.config.layout.step*1e3);return this._timer=setInterval(()=>{this.world.step(),this._emitState(this.world.snapshot())},e),{selfId:this.selfId,layout:this.config.layout}}sendInput(e){this.world.applyInput(this.selfId,e)}sendAction(e){let t=this.world.performAction(this.selfId,e);return this._emitResult(t),this._emitState(this.world.snapshot()),t}getInteractionHint(){return this.world.getBestInteraction(this.selfId)}disconnect(){this._timer&&clearInterval(this._timer),this._timer=null}};var ad={replaced:"\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u7A97\u53E3\u8FDB\u5165\u673A\u8231\uFF0C\u8BF7\u6BCF\u4EBA\u4F7F\u7528\u72EC\u7ACB\u8D26\u53F7",access_denied:"\u767B\u5F55\u6216\u623F\u95F4\u6743\u9650\u5DF2\u5931\u6548\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4",unavailable:"\u8BA4\u8BC1\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"},od=.05,dr=class extends Li{constructor(e,t,n={}){super(),this.cabinConfig=e,this.gameConfig=t,this.connectTimeoutMs=n.connectTimeoutMs??8e3,this.ticketTimeoutMs=n.ticketTimeoutMs??2e4,this.selfId=e.self,this.protocol=1,this.ws=null,this.ended=!1,this.welcomed=!1,this.lastSnapshot=null,this.pending=[],this.predicted=null,this.rendered=new Map}_status(e,t=!1,n={}){this._emitStatus({mode:"cloud",connected:t,label:e,latencyMs:null,...n})}async connect(){if(this.ws||this.ticketController)throw new Error("\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u65B0\u8FDE\u63A5");this._status("\u6B63\u5728\u7533\u8BF7\u767B\u673A\u7968\u636E\u2026",!1,{startupStage:"ticket"}),this.ticketController=new AbortController;let e=setTimeout(()=>this.ticketController.abort(),this.ticketTimeoutMs),t;try{let n=document.querySelector("#session-form input[name=csrfmiddlewaretoken]")?.value;if(!n)throw new Error("\u7F3A\u5C11\u767B\u5F55\u9A8C\u8BC1\u4FE1\u606F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4");let s=await fetch(this.cabinConfig.ticketUrl,{method:"POST",credentials:"same-origin",redirect:"error",headers:{"X-CSRFToken":n},signal:this.ticketController.signal});if(!s.ok)throw new Error(`\u767B\u673A\u9A8C\u8BC1\u5931\u8D25 (${s.status})\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4\u91CD\u8BD5`);if(t=await s.json(),t.protocol!==1||typeof t.ticket!="string")throw new Error("\u8054\u673A\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762")}catch(n){this.ended=!0;let s=n.name==="AbortError"?"\u767B\u673A\u9A8C\u8BC1\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5":n.message;throw this._status(s),new Error(s)}finally{clearTimeout(e)}if(this.ended)throw new Error("\u8FDE\u63A5\u5DF2\u53D6\u6D88");return new Promise((n,s)=>{let r=!1,a=c=>{r||(r=!0,this.ended=!0,this._clearTimers(),this._status(c),this.ws?.close(),s(new Error(c)))};this.cancelConnect=()=>a("\u8FDE\u63A5\u5DF2\u53D6\u6D88"),this.connectTimer=setTimeout(()=>a("\u673A\u8231\u63E1\u624B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),this.connectTimeoutMs);let o=location.protocol==="https:"?"wss:":"ws:";this._status("\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",!1,{startupStage:"socket"}),this.ws=new WebSocket(`${o}//${location.host}${this.cabinConfig.socketPath}`),this.ws.onopen=()=>{this.ended||(this._status("\u6B63\u5728\u8FDE\u63A5\u540C\u8231\u673A\u7EC4\u2026",!1,{startupStage:"handshake"}),this.ws.send(JSON.stringify({type:"hello",protocol:1,ticket:t.ticket})))},this.ws.onmessage=({data:c})=>{let l;try{l=JSON.parse(c)}catch{return}if(!(!l||typeof l!="object"||this.ended)){if(l.type==="session_end"){this.endReason=l.reason||"ended";let h=ad[this.endReason]||"\u672C\u6B21\u8FDE\u63A5\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4";if(!r){a(h);return}this.ended=!0,this._clearTimers(),this.pending=[],this._status(h,!1,{terminal:!0,reason:this.endReason}),this.ws.close();return}if(l.type==="welcome"&&!r){if(l.protocol!==1||l.self!==this.selfId||!l.layout||!Array.isArray(l.state?.players)||!Array.isArray(l.state?.items)){a("\u673A\u8231\u6570\u636E\u6216\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");return}this.layout=l.layout,this.welcomed=!0,r=!0,clearTimeout(this.connectTimer),this._acceptState(l.state),this._status(`\u4E91\u7AEF\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.cabinConfig.code}`,!0),this._startPing(),n({selfId:this.selfId,layout:this.layout,protocol:1});return}this.welcomed&&(l.type==="state"&&Array.isArray(l.players)&&Array.isArray(l.items)?this._acceptState(l):l.type==="result"?this._emitResult(l):l.type==="pong"&&l.time===this.pingSentAt&&this._status(`\u4E91\u7AEF\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.cabinConfig.code}`,!0,{latencyMs:Math.max(0,Math.round(performance.now()-l.time))}))}},this.ws.onerror=()=>{r||a("\u673A\u8231\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},this.ws.onclose=()=>{if(this._clearTimers(),!r){a("\u8FDE\u63A5\u5728\u767B\u673A\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5");return}this.ended=!0,this.pending=[],this.endReason||this._status("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u70B9\u51FB\u91CD\u65B0\u8FDE\u63A5")}})}_clearTimers(){clearTimeout(this.connectTimer),clearInterval(this.pingTimer)}_startPing(){let e=()=>{if(!this.ended){if(performance.now()-this.lastStateAt>8e3){this.endReason="stale",this._status("\u540C\u6B65\u8D85\u65F6\uFF0C\u5DF2\u6682\u505C\u64CD\u4F5C\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5"),this.disconnect();return}this.pingSentAt=performance.now(),this._send({type:"ping",time:this.pingSentAt})}};e(),this.pingTimer=setInterval(e,3e3)}_send(e){return this.ended||!this.welcomed||this.ws?.readyState!==WebSocket.OPEN||this.ws.bufferedAmount>=32768?!1:(this.ws.send(JSON.stringify(e)),!0)}canSendInput(){return!this.ended&&this.welcomed&&performance.now()-this.lastStateAt<1200}sendInput(e){if(!this.canSendInput())return!1;let t={type:"input",seq:e.seq,forward:e.forward??0,strafe:e.strafe??0,yaw:e.yaw??0,pitch:e.pitch??0};return this._send(t)?(this.pending.push(t),this.pending.length>100&&this.pending.shift(),this._predict(this.predicted,t),!0):!1}sendAction(e){return this.canSendInput()?e.type==="grab"&&typeof e.item=="string"?this._send({type:"grab",item:e.item}):e.type==="drop"?this._send({type:"drop"}):e.type==="give"&&Number.isInteger(e.target)?this._send({type:"give",target:e.target}):!1:!1}_acceptState(e){this.lastStateAt=performance.now(),this.lastSnapshot=this._normalizeState(e);let t=this.lastSnapshot.players.find(n=>n.id===this.selfId);if(t){this.predicted={x:t.x,z:t.z},this.pending=this.pending.filter(n=>n.seq>t.ack);for(let n of this.pending)this._predict(this.predicted,n)}this._emitState(this.lastSnapshot)}_predict(e,t){if(!e||!this.layout)return;let n=this.layout,s=n.radius,r=(l,h)=>{if(Math.abs(l)>n.width/2-s-.06||Math.abs(h)>n.length/2-s-.16)return!1;for(let u of n.colliders){let d=Math.max(u.x-u.width/2,Math.min(l,u.x+u.width/2)),f=Math.max(u.z-u.depth/2,Math.min(h,u.z+u.depth/2));if((l-d)**2+(h-f)**2<s**2)return!1}return!this.lastSnapshot.players.some(u=>u.id!==this.selfId&&(l-u.x)**2+(h-u.z)**2<(s*2)**2)},a=n.speed*od/Math.max(1,Math.hypot(t.forward,t.strafe)),o=(-Math.sin(t.yaw)*t.forward+Math.cos(t.yaw)*t.strafe)*a,c=(-Math.cos(t.yaw)*t.forward-Math.sin(t.yaw)*t.strafe)*a;r(e.x+o,e.z)&&(e.x+=o),r(e.x,e.z+c)&&(e.z+=c)}getRenderState(e,t){if(!this.lastSnapshot)return null;let n=this.lastSnapshot.players.map(s=>{let r=s.id===this.selfId&&this.predicted||s,a=this.rendered.get(s.id);(!a||Math.hypot(a.x-r.x,a.z-r.z)>1.5)&&(a={x:r.x,z:r.z});let o=Math.min(1,e*18);return a.x+=(r.x-a.x)*o,a.z+=(r.z-a.z)*o,this.rendered.set(s.id,a),{...s,...a,...s.id===this.selfId&&t?{yaw:t.yaw,pitch:t.pitch}:{}}});for(let s of this.rendered.keys())n.some(r=>r.id===s)||this.rendered.delete(s);return{...this.lastSnapshot,players:n}}getInteractionHint(e=null){if(!this.canSendInput()||!this.lastSnapshot)return null;let t=this.lastSnapshot.players.find(a=>a.id===this.selfId);if(!t)return null;let n=e?.yaw??t.yaw,s=(a,o)=>{let c=a.x-t.x,l=a.z-t.z,h=Math.hypot(c,l);return h<=o&&(h<.2||(-Math.sin(n)*c-Math.cos(n)*l)/h>=.25)};if(t.held){let a=this.lastSnapshot.players.filter(o=>o.id!==t.id&&o.connected&&!o.held&&s(o,1.7)).sort((o,c)=>Math.hypot(o.x-t.x,o.z-t.z)-Math.hypot(c.x-t.x,c.z-t.z))[0];return a?{type:"give",target:a.id,label:`\u6309 [G] \u9012\u7ED9 ${a.name}`}:null}let r=this.lastSnapshot.items.filter(a=>a.owner===null&&s(a,1.85)).sort((a,o)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(o.x-t.x,o.z-t.z))[0];return r?{type:"grab",item:r.id,label:`\u6309 [E] \u62FF\u8D77 ${r.name}`}:null}_normalizeState(e){if(!e||e.flight)return e;let t=this.gameConfig?.routes?.airports?.[0]||{id:"flatville",name:"\u4E91\u7AEF\u8054\u673A\u6D4B\u8BD5\u673A\u8231",shortName:"Cloud Cabin",skyTheme:"sunny",distanceKm:24,runwayLengthM:920,mountainHeightM:0},n=(e.items||[]).map(r=>({kind:r.kind||r.id||"pillow",category:r.category||"tool",color:r.color||"#facc15",...r})),s=(e.players||[]).map(r=>({y:0,zone:"cabin",piloting:!1,overboard:!1,crouching:!1,isBot:!1,arrestedTimer:0,slapStunTimer:0,...r}));return{type:"state",epoch:e.epoch||"",tick:e.tick||0,phase:"boarding",day:1,cycleFlight:1,bankCash:0,quota:this.gameConfig?.routes?.quotas?.[0]||1500,currentAirport:t.name,routeChoices:[],route:t,microwave:{state:"idle",timer:0},flight:{doorOpen:!1,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,distanceRemainingKm:t.distanceKm,totalDistanceKm:t.distanceKm,runwayLengthM:t.runwayLengthM,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:760,bellyLanding:!1,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!1,seatbeltSign:!0,powerOn:!0,turbulence:0,skyHazard:null,warning:null,elapsedSec:(e.tick||0)*.05,report:null},players:s,items:n,passengers:[],hazards:[],projectiles:[],transfers:e.transfers||0,revision:e.revision||0,events:[]}}disconnect(){this.ended=!0,this.pending=[],this._clearTimers(),this.ticketController?.abort(),this.cancelConnect?.(),this.ws&&this.ws.readyState<WebSocket.CLOSING&&this.ws.close()}};var mh=0,cl=1,gh=2;var vi=1,xh=2,ls=3,ri=0,Wt=1,Qt=2,Mi=0,cs=1,hl=2,ul=3,dl=4,_h=5;var bi=100,yh=101,vh=102,Mh=103,bh=104,Sh=200,Eh=201,wh=202,Th=203,fl=204,pl=205,Ah=206,Rh=207,Ch=208,Ih=209,Ph=210,Lh=211,Dh=212,Nh=213,Fh=214,Vr=0,Wr=1,Xr=2,Ji=3,qr=4,$r=5,Yr=6,Kr=7,ml=0,Uh=1,Oh=2,Pn=0,gl=1,xl=2,_l=3,yl=4,vl=5,Ml=6,bl=7;var Sl=300,Xn=301,ai=302,Ks=303,Zs=304,xi=1e3,wn=1001,Zr=1002,xt=1003,ya=1004;var El=1005;var kt=1006,Bh=1007;var Si=1008;var Xt=1009,wl=1010,Tl=1011,hs=1012,va=1013,yn=1014,an=1015,vn=1016,Ma=1017,ba=1018,Ei=1020,Al=35902,Rl=35899,Cl=1021,Il=1022,Mn=1023,An=1026,Ln=1027,Pl=1028,Sa=1029,oi=1030,Ea=1031;var wa=1033,Js=33776,Qs=33777,js=33778,er=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Na=37489,tr=37490,Fa=37491,Ua=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Ha=37813,Ga=37814,Va=37815,Wa=37816,Xa=37817,qa=37818,$a=37819,Ya=37820,Ka=37821,Za=36492,Ja=36494,Qa=36495,ja=36283,eo=36284,nr=36285,to=36286;var ws=2300,Jr=2301,Hr=2302,tl=2303,nl=2400,il=2401,sl=2402;var zh=3200;var no=0,kh=1,qn="",vt="srgb",Ts="srgb-linear",As="linear",rt="srgb";var Gr=7680;var Hh=519,Gh=512,Vh=513,Wh=514,Ll=515,Xh=516,qh=517,Dl=518,Nl=519,Fl=35044;var Ul="300 es",sn=2e3,Qi=2001;function ld(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=Rs("canvas");return i.style.display="block",i}var zc={},ji=null;function Cs(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function Yh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Yh(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=Yh(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in zc||(zc[e]=!0,Be(...i))}function Kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zh={[Vr]:Vr,[Xr]:Yr,[qr]:qr,[Ji]:$r,[Wr]:Wr,[Yr]:Xr,[Kr]:Kr,[$r]:Ji},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Ss=Math.PI/180,es=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Ol(i,e){return(i%e+e)%e}function ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dd(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function fd(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function pd(i,e=1){return e-Math.abs(Ol(i,e*2)-e)}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _d(i,e){return i+Math.random()*(e-i)}function yd(i){return i*(.5-Math.random())}function vd(i){i!==void 0&&(kc=i);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Md(i){return i*Ss}function bd(i){return i*es}function Sd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ed(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ir(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*f,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function io(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=io(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=io(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wi={DEG2RAD:Ss,RAD2DEG:es,generateUUID:li,clamp:Ze,euclideanModulo:Ol,mapLinear:ud,inverseLerp:dd,lerp:Es,damp:fd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:_d,randFloatSpread:yd,seededRandom:vd,degToRad:Md,radToDeg:bd,isPowerOfTwo:Sd,ceilPowerOfTwo:Ed,floorPowerOfTwo:ir,setQuaternionFromProperEuler:wd,normalize:zl,denormalize:Bl},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],S=r[a+3];if(u!==S||c!==d||l!==f||h!==x){let g=c*d+l*f+h*x+u*S;g<0&&(d=-d,f=-f,x=-x,S=-S,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),y=Math.sin(M);m=Math.sin(m*M)/y,o=Math.sin(o*M)/y,c=c*m+d*o,l=l*m+f*o,h=h*m+x*o,u=u*m+S*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+x*o,u=u*m+S*o;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-o*f,e[t+2]=l*x+h*f+o*d-c*u,e[t+3]=h*x-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lo=new B,Hc=new Cn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],S=s[0],g=s[3],m=s[6],M=s[1],y=s[4],_=s[7],T=s[2],w=s[5],p=s[8];return r[0]=a*S+o*M+c*T,r[3]=a*g+o*y+c*w,r[6]=a*m+o*_+c*p,r[1]=l*S+h*M+u*T,r[4]=l*g+h*y+u*w,r[7]=l*m+h*_+u*p,r[2]=d*S+f*M+x*T,r[5]=d*g+f*y+x*w,r[8]=d*m+f*_+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=u*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Do=new He,Gc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:As,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var Qe=Td();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Qr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Rs("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(No(s[a].image)):r.push(No(s[a]))}else r=No(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function No(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Rd=0,Fo=new B,Ht=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=kt,a=Si,o=Mn,c=Xt,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=li(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Sl;Ht.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(m+1)/2,w=(h+d)/4,p=(u+S)/4,E=(x+g)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=p/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-S)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jr=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,x,S,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,x,S,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,S=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-S*l,t[9]=-o*c,t[2]=S-d*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,S=l*u;t[0]=d+S*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=S+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,S=l*u;t[0]=d-S*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,S=o*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+S,t[1]=c*u,t[5]=S*l+d,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=S-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-S*u}else if(e.order==="XZY"){let d=a*c,f=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+S,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=S*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Id)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Kn.crossVectors(n,$t),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Kn.crossVectors(n,$t)),Kn.normalize(),fr.crossVectors($t,Kn),s[0]=Kn.x,s[4]=fr.x,s[8]=$t.x,s[1]=Kn.y,s[5]=fr.y,s[9]=$t.y,s[2]=Kn.z,s[6]=fr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],S=n[6],g=n[10],m=n[14],M=n[3],y=n[7],_=n[11],T=n[15],w=s[0],p=s[4],E=s[8],C=s[12],R=s[1],D=s[5],F=s[9],P=s[13],U=s[2],X=s[6],J=s[10],W=s[14],z=s[3],k=s[7],K=s[11],he=s[15];return r[0]=a*w+o*R+c*U+l*z,r[4]=a*p+o*D+c*X+l*k,r[8]=a*E+o*F+c*J+l*K,r[12]=a*C+o*P+c*W+l*he,r[1]=h*w+u*R+d*U+f*z,r[5]=h*p+u*D+d*X+f*k,r[9]=h*E+u*F+d*J+f*K,r[13]=h*C+u*P+d*W+f*he,r[2]=x*w+S*R+g*U+m*z,r[6]=x*p+S*D+g*X+m*k,r[10]=x*E+S*F+g*J+m*K,r[14]=x*C+S*P+g*W+m*he,r[3]=M*w+y*R+_*U+T*z,r[7]=M*p+y*D+_*X+T*k,r[11]=M*E+y*F+_*J+T*K,r[15]=M*C+y*P+_*W+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],S=e[7],g=e[11],m=e[15],M=c*f-l*d,y=o*f-l*u,_=o*d-c*u,T=a*f-l*h,w=a*d-c*h,p=a*u-o*h;return t*(S*M-g*y+m*_)-n*(x*M-g*T+m*w)+s*(x*y-S*T+m*p)-r*(x*_-S*w+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],S=e[13],g=e[14],m=e[15],M=t*o-n*a,y=t*c-s*a,_=t*l-r*a,T=n*c-s*o,w=n*l-r*o,p=s*l-r*c,E=h*S-u*x,C=h*g-d*x,R=h*m-f*x,D=u*g-d*S,F=u*m-f*S,P=d*m-f*g,U=M*P-y*F+_*D+T*R-w*C+p*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/U;return e[0]=(o*P-c*F+l*D)*X,e[1]=(s*F-n*P-r*D)*X,e[2]=(S*p-g*w+m*T)*X,e[3]=(d*w-u*p-f*T)*X,e[4]=(c*R-a*P-l*C)*X,e[5]=(t*P-s*R+r*C)*X,e[6]=(g*_-x*p-m*y)*X,e[7]=(h*p-d*_+f*y)*X,e[8]=(a*F-o*R+l*E)*X,e[9]=(n*R-t*F-r*E)*X,e[10]=(x*w-S*_+m*M)*X,e[11]=(u*_-h*w-f*M)*X,e[12]=(o*C-a*D-c*E)*X,e[13]=(t*D-n*C+s*E)*X,e[14]=(S*y-x*T-g*M)*X,e[15]=(h*T-u*y+d*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,x=r*u,S=a*h,g=a*u,m=o*u,M=c*l,y=c*h,_=c*u,T=n.x,w=n.y,p=n.z;return s[0]=(1-(S+m))*T,s[1]=(f+_)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+m))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(x+y)*p,s[9]=(g-M)*p,s[10]=(1-(d+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),c=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),un.copy(this);let l=1/a,h=1/o,u=1/c;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===sn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Qi)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===sn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Qi)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ni=new B,un=new ft,Cd=new B(0,0,0),Id=new B(1,1,1),Kn=new B,fr=new B,$t=new B,Wc=new ft,Xc=new Cn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,qc=new B,Fi=new Cn,Un=new ft,pr=new B,gs=new B,Ld=new B,Dd=new Cn,$c=new B(1,0,0),Yc=new B(0,1,0),Kc=new B(0,0,1),Zc={type:"added"},Nd={type:"removed"},Ui={type:"childadded",child:null},Uo={type:"childremoved",child:null},Oo=!0,Bo=!0,Gt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Gn,n=new Cn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new He}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Oo,this.matrixWorldAutoUpdate=Bo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return qc.copy(e).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pr.copy(e):pr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(gs,pr,this.up):Un.lookAt(pr,gs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Un),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo=e}};Gt.DEFAULT_UP=new B(0,1,0);var Ye=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},di={h:0,s:0,l:0};function zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ol(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Qe.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=vt){Qe.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(di),dn.s===0&&(dn.h=di.h),di.s===0&&(di.h=dn.h);let n=Es(dn.h,di.h,t),s=Es(dn.s,di.s,t),r=Es(dn.l,di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Xe;Xe.NAMES=Jh;var Ls=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new B,On=new B,ko=new B,Bn=new B,Oi=new B,Bi=new B,Jc=new B,Ho=new B,Go=new B,Vo=new B,Wo=new ct,Xo=new ct,qo=new ct,is=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),On.subVectors(n,t),ko.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(On),c=fn.dot(ko),l=On.dot(On),h=On.dot(ko),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector(Xo,r.y),a.addScaledVector(qo,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),On.subVectors(e,t),fn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),fn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Ho.subVectors(e,n);let c=Oi.dot(Ho),l=Bi.dot(Ho);if(c<=0&&l<=0)return t.copy(n);Go.subVectors(e,s);let h=Oi.dot(Go),u=Bi.dot(Go);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Oi,a);Vo.subVectors(e,r);let f=Oi.dot(Vo),x=Bi.dot(Vo);if(x>=0&&f<=x)return t.copy(r);let S=f*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Bi,o);let g=h*x-f*u;if(g<=0&&u-h>=0&&f-x>=0)return Jc.subVectors(r,s),o=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Jc,o);let m=1/(g+S+d);return a=S*m,o=d*m,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),gr.subVectors(this.max,xs),zi.subVectors(e.a,xs),ki.subVectors(e.b,xs),Hi.subVectors(e.c,xs),!$o(Ud,zi,ki,Hi,gr)))return!1;Zn.subVectors(ki,zi),Jn.subVectors(Hi,ki),fi.subVectors(zi,Hi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-fi.z,fi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,fi.z,0,-fi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-fi.y,fi.x,0];return $o(t,zi,ki,Hi,gr)?(xr.crossVectors(Zn,Jn),t=[xr.x,xr.y,xr.z],$o(t,zi,ki,Hi,gr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new B,new B,new B,new B,new B,new B,new B,new B],pn=new B,mr=new jn,zi=new B,ki=new B,Hi=new B,Zn=new B,Jn=new B,fi=new B,xs=new B,gr=new B,xr=new B,pi=new B,Ud=[1,0,0,0,1,0,0,0,1];function $o(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var St=new B,_r=new Ne,Od=0,gn=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?io(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zl(e,this.array)}};var Ns=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=new jn,_s=new B,Yo=new B,ss=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Yo)),this.expandByPoint(_s.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zd=0,nn=new ft,Ko=new Gt,Gi=new B,Yt=new jn,ys=new jn,Sn=new B,yr=new B,vr=new B,Ut=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?Fs:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,Yt.min),vr.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(Yt.min,ys.min),vr.addVectors(Yt.max,ys.max),Yt.expandByPoint(yr),Yt.expandByPoint(vr)):(Yt.expandByPoint(ys.min),Yt.expandByPoint(ys.max))}Yt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Sn.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),Sn.add(Gi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,c[C]=new B;let h=new B,u=new B,d=new B,f=new Ne,x=new Ne,S=new Ne,g=new B,m=new B;function M(C,R,D){l[C]=l[R]=l[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),S.fromBufferAttribute(r,D),u.sub(h),d.sub(h),x.sub(f),S.sub(f);let F=1/(x.x*S.y-S.x*x.y);isFinite(F)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(F),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-S.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[D].add(g),c[C].add(m),c[R].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let D=y[C],F=D.start,P=D.count;for(let U=F,X=Math.min(e.count,F+P);U<X;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new B,T=new B,w=new B,p=new B;function E(C){w.fromBufferAttribute(s,C),p.copy(w);let R=o[C];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),T.crossVectors(p,R);let F=T.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,R=n.count;C<R;++C)l[C]&&E(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),S=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let m=0;m<h;m++)d[x++]=l[f++]}return new gn(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zt=new B,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?io(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zl(e,this.data.array)}},Zo=new B,kd=new B,Hd=new He,mn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zo.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(Zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gd=0,Vn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=li(),this.name="",this.type="Material",this.blending=cs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=pl,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_i=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vi,vs=new B,Wi=new B,Xi=new B,qi=new Ne,Ms=new Ne,Qh=new ft,Mr=new B,bs=new B,br=new B,jc=new Ne,Jo=new Ne,eh=new Ne,rs=class extends Gt{constructor(e=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(t,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Us(n,3,0,!1)),Vi.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=Vi,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Qh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Sr(Mr.set(-.5,-.5,0),Xi,a,Wi,s,r),Sr(bs.set(.5,-.5,0),Xi,a,Wi,s,r),Sr(br.set(.5,.5,0),Xi,a,Wi,s,r),jc.set(0,0),Jo.set(1,0),eh.set(1,1);let o=e.ray.intersectTriangle(Mr,bs,br,!1,vs);if(o===null&&(Sr(bs.set(-.5,.5,0),Xi,a,Wi,s,r),Jo.set(0,1),o=e.ray.intersectTriangle(Mr,br,bs,!1,vs),o===null))return;let c=e.ray.origin.distanceTo(vs);c<e.near||c>e.far||t.push({distance:c,point:vs.clone(),uv:is.getInterpolation(vs,Mr,bs,br,jc,Jo,eh,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Sr(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ms.x=r*qi.x-s*qi.y,Ms.y=s*qi.x+r*qi.y):Ms.copy(qi),i.copy(e),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Qh)}var kn=new B,Qo=new B,Er=new B,wr=new B,na=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=wr.dot(this.direction),c=-wr.dot(Er),l=wr.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let S=1/h;u*=S,d*=S,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qo).addScaledVector(Er,d),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,S=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,y=n.z-a.z,_=Math.abs(c),T=Math.abs(l),w=Math.abs(h),p,E,C,R,D,F,P,U,X,J,W,z;if(_>=T&&_>=w?(C=c,F=u,X=x,z=m,c>=0?(p=l,E=h,R=d,D=f,P=S,U=g,J=M,W=y):(p=h,E=l,R=f,D=d,P=g,U=S,J=y,W=M)):T>=w?(C=l,F=d,X=S,z=M,l>=0?(p=h,E=c,R=f,D=u,P=g,U=x,J=y,W=m):(p=c,E=h,R=u,D=f,P=x,U=g,J=m,W=y)):(C=h,F=f,X=g,z=y,h>=0?(p=c,E=l,R=u,D=d,P=x,U=S,J=m,W=M):(p=l,E=c,R=d,D=u,P=S,U=x,J=M,W=m)),C===0)return null;let k=p/C,K=E/C,he=1/C,ve=R-k*F,ke=D-K*F,Z=P-k*X,$=U-K*X,te=J-k*z,ce=W-K*z,ae=te*$-ce*Z,Ie=ve*ce-ke*te,nt=Z*ke-$*ve;if(s){if(ae<0||Ie<0||nt<0)return null}else if((ae<0||Ie<0||nt<0)&&(ae>0||Ie>0||nt>0))return null;let Se=ae+Ie+nt;if(Se===0)return null;let Ae=he*(ae*F+Ie*X+nt*z);return(Se>0?Ae<0:Ae>0)?null:this.at(Ae/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},th=new ft,mi=new na,Tr=new ss,nh=new B,Ar=new B,Rr=new B,Cr=new B,ih=new B,sh=new B,rh=new B,Ir=new Ne,Pr=new Ne,Lr=new Ne,jo=new ct,Dr=new ct,ah=new B,Nr=new B,O=class extends Gt{constructor(e=new Ut,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Dr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(jo.fromBufferAttribute(a[l],t),o?Dr.addScaledVector(jo,u):Dr.addScaledVector(jo.sub(n),u))}n.add(Dr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(Tr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Tr,nh)===null||mi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),mi.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,T=y;_<T;_+=3){let w=o.getX(_),p=o.getX(_+1),E=o.getX(_+2);s=Fr(this,m,e,n,l,h,u,w,p,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let g=x,m=S;g<m;g+=3){let M=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Fr(this,a,e,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,T=y;_<T;_+=3){let w=_,p=_+1,E=_+2;s=Fr(this,m,e,n,l,h,u,w,p,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let g=x,m=S;g<m;g+=3){let M=g,y=g+1,_=g+2;s=Fr(this,a,e,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vd(i,e,t,n,s,r,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ri,o),c===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Nr);return l<t.near||l>t.far?null:{distance:l,point:Nr.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ar),i.getVertexAttribute("position",c,Rr),i.getVertexAttribute("position",l,Cr);let h=Vd(i,e,t,n,Ar,Rr,Cr,ah);if(h){let u=new B;is.getBarycoord(ah,Ar,Rr,Cr,u),s&&(i.getVertexAttribute("uv",o,Ir),i.getVertexAttribute("uv",c,Pr),i.getVertexAttribute("uv",l,Lr),h.uv=new Ne().addScaledVector(Ir,u.x).addScaledVector(Pr,u.y).addScaledVector(Lr,u.z)),r&&(i.getVertexAttribute("uv1",o,Ir),i.getVertexAttribute("uv1",c,Pr),i.getVertexAttribute("uv1",l,Lr),h.uv1=new Ne().addScaledVector(Ir,u.x).addScaledVector(Pr,u.y).addScaledVector(Lr,u.z)),a&&(i.getVertexAttribute("normal",o,ih),i.getVertexAttribute("normal",c,sh),i.getVertexAttribute("normal",l,rh),h.normal=new B().addScaledVector(ih,u.x).addScaledVector(sh,u.y).addScaledVector(rh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};is.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=u}return h}var ia=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,c,l=xt,h=xt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=new ss,Wd=new Ne(.5,.5),Ur=new B,ei=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],S=r[9],g=r[10],m=r[11],M=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,m-x,T-M).normalize(),s[1].setComponents(l+a,f+h,m+x,T+M).normalize(),s[2].setComponents(l+o,f+u,m+S,T+y).normalize(),s[3].setComponents(l-o,f-u,m-S,T-y).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,m-g,T-_).normalize();else if(s[4].setComponents(l-c,f-d,m-g,T-_).normalize(),t===sn)s[5].setComponents(l+c,f+d,m+g,T+_).normalize();else if(t===Qi)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=Wd.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new ft,sa=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Os=class extends Ht{constructor(e=[],t=Xn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends Ht{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends Ht{constructor(e,t,n=yn,s,r,a,o=xt,c=xt,l,h=An,u=1){if(h!==An&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends Wn{constructor(e,t=yn,n=Xn,s,r,a=xt,o=xt,c,l=An){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zs=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},be=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function x(S,g,m,M,y,_,T,w,p,E,C){let R=_/p,D=T/E,F=_/2,P=T/2,U=w/2,X=p+1,J=E+1,W=0,z=0,k=new B;for(let K=0;K<J;K++){let he=K*D-P;for(let ve=0;ve<X;ve++){let ke=ve*R-F;k[S]=ke*M,k[g]=he*y,k[m]=U,l.push(k.x,k.y,k.z),k[S]=0,k[g]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(ve/p),u.push(1-K/E),W+=1}}for(let K=0;K<E;K++)for(let he=0;he<p;he++){let ve=d+he+X*K,ke=d+he+X*(K+1),Z=d+(he+1)+X*(K+1),$=d+(he+1)+X*K;c.push(ve,ke,$),c.push(ke,Z,$),z+=6}o.addGroup(f,z,C),f+=z,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Vt=class i extends Ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,x=n*2+r,S=s+1,g=new B,m=new B;for(let M=0;M<=x;M++){let y=0,_=0,T=0,w=0;if(M<=n){let C=M/n,R=C*Math.PI/2;_=-h-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),y=C*u}else if(M<=n+r){let C=(M-n)/r;_=-h+C*t,T=e,w=0,y=u+C*d}else{let C=(M-n-r)/n,R=C*Math.PI/2;_=h+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),y=u+d+C*u}let p=Math.max(0,Math.min(1,y/f)),E=0;M===0?E=-.5/s:M===x&&(E=.5/s);for(let C=0;C<=s;C++){let R=C/s,D=R*Math.PI*2,F=Math.sin(D),P=Math.cos(D);m.x=-T*P,m.y=_,m.z=T*F,o.push(m.x,m.y,m.z),g.set(-T*P,w,T*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+E,p)}if(M>0){let C=(M-1)*S;for(let R=0;R<s;R++){let D=C+R,F=C+R+1,P=M*S+R,U=M*S+R+1;a.push(D,F,P),a.push(F,U,P)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yi=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new B,h=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,S=[],g=n/2,m=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function M(){let _=new B,T=new B,w=0,p=(t-e)/n;for(let E=0;E<=r;E++){let C=[],R=E/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let P=F/s,U=P*c+o,X=Math.sin(U),J=Math.cos(U);T.x=D*X,T.y=-R*n+g,T.z=D*J,u.push(T.x,T.y,T.z),_.set(X,p,J).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-R),C.push(x++)}S.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let R=S[C][E],D=S[C+1][E],F=S[C+1][E+1],P=S[C][E+1];(e>0||C!==0)&&(h.push(R,D,P),w+=3),(t>0||C!==r-1)&&(h.push(D,F,P),w+=3)}l.addGroup(m,w,0),m+=w}function y(_){let T=x,w=new Ne,p=new B,E=0,C=_===!0?e:t,R=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),x++;let D=x;for(let F=0;F<=s;F++){let U=F/s*c+o,X=Math.cos(U),J=Math.sin(U);p.x=C*J,p.y=g*R,p.z=C*X,u.push(p.x,p.y,p.z),d.push(0,R,0),w.x=X*.5+.5,w.y=J*.5*R+.5,f.push(w.x,w.y),x++}for(let F=0;F<s;F++){let P=T+F,U=D+F;_===!0?h.push(U,U+1,P):h.push(U+1,U,P),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},It=class i extends De{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new B,_=new B,T=new B;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],T),c(y,_,T,M)}function c(M,y,_,T){let w=T+1,p=[];for(let E=0;E<=w;E++){p[E]=[];let C=M.clone().lerp(_,E/w),R=y.clone().lerp(_,E/w),D=w-E;for(let F=0;F<=D;F++)F===0&&E===w?p[E][F]=C:p[E][F]=C.clone().lerp(R,F/D)}for(let E=0;E<w;E++)for(let C=0;C<2*(w-E)-1;C++){let R=Math.floor(C/2);C%2===0?(d(p[E][R+1]),d(p[E+1][R]),d(p[E][R])):(d(p[E][R+1]),d(p[E+1][R+1]),d(p[E+1][R]))}}function l(M){let y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new B;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;a.push(_,1-T)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let y=a[M+0],_=a[M+2],T=a[M+4],w=Math.max(y,_,T),p=Math.min(y,_,T);w>.9&&p<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){let _=M*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){let M=new B,y=new B,_=new B,T=new B,w=new Ne,p=new Ne,E=new Ne;for(let C=0,R=0;C<r.length;C+=9,R+=6){M.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(M).add(y).add(_).divideScalar(3);let D=g(T);S(w,R+0,M,D),S(p,R+2,y,D),S(E,R+4,_,D)}}function S(M,y,_,T){T<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_n=class i extends ks{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ti=class i extends ks{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],x=[],S=[],g=[];for(let m=0;m<h;m++){let M=m*d-a;for(let y=0;y<l;y++){let _=y*u-r;x.push(_,-M,0),S.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let y=M+l*m,_=M+l*(m+1),T=M+1+l*(m+1),w=M+1+l*m;f.push(y,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Hs=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new B,x=new Ne;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let S=0;S<s;S++){let g=S*(n+1);for(let m=0;m<n;m++){let M=m+g,y=M,_=M+n+1,T=M+n+2,w=M+1;o.push(y,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _t=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,d=new B,f=[],x=[],S=[],g=[];for(let m=0;m<=n;m++){let M=[],y=m/n,_=a+y*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),p=0;m===0&&a===0?p=.5/t:m===n&&c===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let C=E/t,R=s+C*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),x.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),g.push(C+p,1-y),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let y=h[m][M+1],_=h[m][M],T=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&f.push(y,_,w),(m!==n-1||c<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new B,f=new B,x=new B;for(let S=0;S<=n;S++){let g=a+S/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){let m=(s+1)*S+g-1,M=(s+1)*(S-1)+g-1,y=(s+1)*(S-1)+g,_=(s+1)*S+g;c.push(m,M,_),c.push(M,y,_)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lh(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var jh={clone:Ti,merge:Ot},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var aa=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oa=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:r=e,o=2*t-n;break;case sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case il:a=e,c=2*n-t;break;case sl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),S=x*x,g=S*x,m=-d*g+2*d*S-d*x,M=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*x+1,y=(-1-f)*g+(1.5+f)*S+.5*x,_=f*g-f*S;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+M*a[l+T]+y*a[c+T]+_*a[u+T];return r}},ca=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ha=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ua=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),S=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*S+a[c+g]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let S=a[l+x],g=a[c+x],m=f*d+x*2,M=u[m],y=u[m+1],_=e*d+x*2,T=h[_],w=h[_+1],p=Kd(n,t,M,T,s);r[x]=eu(p,S,y,w,g)}return r}};function eu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=eu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Yd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Or(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break;case tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Or(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Or(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&hd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let S=t[u+x];if(S!==t[d+x]||S!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Jr;var ii=class extends Jt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=ws;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Gs=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Jt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=ws;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tu=new ga,xa=class{constructor(e){this.manager=e!==void 0?e:tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new ft,uh=new B,dh=new B,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Br=new B,zr=new Cn,En=new B,Xs=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Br,zr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new B,fh=new Ne,ph=new Ne,Ft=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rl=class extends Ws{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends as{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},al=class extends Ws{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new al}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=-90,Ki=1,os=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Yi,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Yi,Ki,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Yi,Ki,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Yi,Ki,e,t);o.layers=this.layers,this.add(o);let c=new Ft(Yi,Ki,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Yi,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},_a=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hl="\\[\\]\\.:\\/",Zd=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",Jd="[^"+Hl.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Gl),jd=/(WCOD+)?/.source.replace("WCOD",Jd),ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),nf=new RegExp("^"+Qd+jd+ef+tf+"$"),sf=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],ol=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(e){let t=nf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(n)||kr.includes(t.objectIndex)||kr.includes(s)||kr.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=ol;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);var ll=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Vl(i,e,t,n){let s=rf(n);switch(t){case Cl:return i*e;case Pl:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case oi:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Il:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case Js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case tr:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Za:case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nr:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rf(i){switch(i){case Xt:case wl:return{byteLength:1,components:1};case hs:case Tl:case vn:return{byteLength:2,components:1};case Ma:case ba:return{byteLength:2,components:4};case yn:case va:case an:return{byteLength:4,components:1};case Al:case Rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Su(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function of(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let S=d[f],g=d[x];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++f,d[f]=g)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let g=d[x];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:xf,begin_vertex:_f,beginnormal_vertex:yf,bsdfs:vf,iridescence_fragment:Mf,bumpmap_pars_fragment:bf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:If,common:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Nf,emissivemap_fragment:Ff,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Hf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:jf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:$f,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Jf,lights_pars_begin:Qf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:yp,morphinstance_vertex:vp,morphcolor_vertex:Mp,morphnormal_vertex:bp,morphtarget_pars_vertex:Sp,morphtarget_vertex:Ep,normal_fragment_begin:wp,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Up,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:kp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:$p,skinning_pars_vertex:Yp,skinning_vertex:Kp,skinnormal_vertex:Zp,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:jp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:xm,equirect_frag:_m,linedashed_vert:ym,linedashed_frag:vm,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:Em,meshmatcap_vert:wm,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Fm,points_frag:Um,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},ar=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new be(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Mi});r.uniforms.tEquirect.value=t;let a=new O(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=kt),new os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ao=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new os(1,10,null),this._boxMesh=new O(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xn||e.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oo(i,e,t){return new ar(i,{minFilter:Si,generateMipmaps:e,type:vn,colorSpace:Ts,depthBuffer:t})}function ds(i,e,t){return new In({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Wt,blending:Mi,depthTest:!1,depthWrite:!1})}function nu(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function iu(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hm=256,su=256,Gm=512,ql=class{constructor(e){this._cubeMapGenerator=new ao(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ir(6/r),16),Hm),o=Math.min(2*a,su),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oo(a,!1,!1),n.texture.minFilter=kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xn||e.mapping===ai?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ir(s),su),Gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vm(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Nn={basic:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ot([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ot([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ot([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ot([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ot([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ot([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Ot([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Ot([ye.lights,ye.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Nn.physical={uniforms:Ot([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var so={r:0,b:0,g:0},Wm=new ft,Eu=new He;Eu.set(-1,0,0,0,1,0,0,0,1);function Xm(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,x=null;function S(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Xn||p===ai||p===Ks||p===Zs)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=e.get(w)}return w}function g(T){let w=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let E=T.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==E){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new ql(i)),p.renderTarget=x.fromTexture(w,E,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function m(T){let w=!1,p=S(T);p===null?y(a,o):p&&p.isColor&&(y(p,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,w){let p=S(w);p&&p.isCubeTexture?(l===void 0&&(l=new O(new be(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ti(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eu),l.material.toneMapped=Qe.getTransfer(p.colorSpace)!==rt,(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new O(new rn(2,2),new In({name:"BackgroundMaterial",uniforms:Ti(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(p.colorSpace)!==rt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,w){T.getRGB(so,kl(i)),t.buffers.color.setClear(so.r,so.g,so.b,w,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:m,addToRenderList:M,dispose:_}}function qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,F,P,U,X){let J=!1,W=u(D,U,P,F);r!==W&&(r=W,l(r.object)),J=f(D,U,P,X),J&&x(D,U,P,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(D,F,P,U),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,F,P,U){let X=U.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let W=D.isInstancedMesh===!0?D.id:0,z=J[W];z===void 0&&(z={},J[W]=z);let k=z[P.id];k===void 0&&(k={},z[P.id]=k);let K=k[X];return K===void 0&&(K=d(c()),k[X]=K),K}function d(D){let F=[],P=[],U=[];for(let X=0;X<t;X++)F[X]=0,P[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,F,P,U){let X=r.attributes,J=F.attributes,W=0,z=P.getAttributes();for(let k in z)if(z[k].location>=0){let he=X[k],ve=J[k];if(ve===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(ve=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(ve=D.instanceColor)),he===void 0||he.attribute!==ve||ve&&he.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function x(D,F,P,U){let X={},J=F.attributes,W=0,z=P.getAttributes();for(let k in z)if(z[k].location>=0){let he=J[k];he===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let ve={};ve.attribute=he,he&&he.data&&(ve.data=he.data),X[k]=ve,W++}r.attributes=X,r.attributesNum=W,r.index=U}function S(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function g(D){m(D,0)}function m(D,F){let P=r.newAttributes,U=r.enabledAttributes,X=r.attributeDivisors;P[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),X[D]!==F&&(i.vertexAttribDivisor(D,F),X[D]=F)}function M(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,U=F.length;P<U;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function y(D,F,P,U,X,J,W){W===!0?i.vertexAttribIPointer(D,F,P,X,J):i.vertexAttribPointer(D,F,P,U,X,J)}function _(D,F,P,U){S();let X=U.attributes,J=P.getAttributes(),W=F.defaultAttributeValues;for(let z in J){let k=J[z];if(k.location>=0){let K=X[z];if(K===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let he=K.normalized,ve=K.itemSize,ke=e.get(K);if(ke===void 0)continue;let Z=ke.buffer,$=ke.type,te=ke.bytesPerElement,ce=$===i.INT||$===i.UNSIGNED_INT||K.gpuType===va;if(K.isInterleavedBufferAttribute){let ae=K.data,Ie=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,nt=K.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Se=0;Se<k.locationSize;Se++)m(k.location+Se,ae.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<k.locationSize;Se++)g(k.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Se=0;Se<k.locationSize;Se++)y(k.location+Se,ve/k.locationSize,$,he,Ie*te,(nt+ve/k.locationSize*Se)*te,ce)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae,K.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<k.locationSize;ae++)g(k.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ae=0;ae<k.locationSize;ae++)y(k.location+ae,ve/k.locationSize,$,he,ve*te,ve/k.locationSize*ae*te,ce)}}else if(W!==void 0){let he=W[z];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(k.location,he);break;case 3:i.vertexAttrib3fv(k.location,he);break;case 4:i.vertexAttrib4fv(k.location,he);break;default:i.vertexAttrib1fv(k.location,he)}}}}M()}function T(){C();for(let D in n){let F=n[D];for(let P in F){let U=F[P];for(let X in U){let J=U[X];for(let W in J)h(J[W].object),delete J[W];delete U[X]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let U=F[P];for(let X in U){let J=U[X];for(let W in J)h(J[W].object),delete J[W];delete U[X]}}delete n[D.id]}function p(D){for(let F in n){let P=n[F];for(let U in P){let X=P[U];if(X[D.id]===void 0)continue;let J=X[D.id];for(let W in J)h(J[W].object),delete J[W];delete X[D.id]}}}function E(D){for(let F in n){let P=n[F],U=D.isInstancedMesh===!0?D.id:0,X=P[U];if(X!==void 0){for(let J in X){let W=X[J];for(let z in W)h(W[z].object),delete W[z];delete X[J]}delete P[U],Object.keys(P).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function $m(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Mn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let E=p===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Xt&&p!==an&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:w}}function Km(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,y=M*4,_=m.clippingState||null;c.value=_,_=h(x,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let m=f+S*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==S;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var ru=256,Zm=3,Jm=20,wu=256,Tu=16,Qm=3,jm=new B,eg=new Xe,lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ao(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(eg));let g=new os(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=x,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ru,ir(e))}_fromTexture(e,t){e.mapping===Xn||e.mapping===ai?this._setSize(e.image.length===0?ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oo(e,!1,!1),n=Math.log2(e)-Zm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tg(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ng(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ks||f===Zs)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new ar(x.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Ks||f===Zs,S=f===Xn||f===ai;if(x||S){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new lo(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return x&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new lo(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ks?d.mapping=Xn:f===Zs&&(d.mapping=ai),d}function c(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function l(d){let f=d.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(x){let S=x.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function u(x){let S=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,y=g.count>=65535?Fs:Ns,_=new y(Math.ceil(M/3)*6,1),T=_.array;if(S!==null){let p=S.array;m=S.version;for(let E=0,C=0;E<M;E+=3){let R=p[E+0],D=p[E+1],F=p[E+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=F,T[C++]=F,T[C++]=R}}else{m=g.version;for(let p=0,E=0;p<M;p+=3){let C=p+0,R=p+1,D=p+2;T[E++]=C,T[E++]=R,T[E++]=R,T[E++]=D,T[E++]=D,T[E++]=C}}_.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,_)}function d(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function og(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let g=0;g<f;g++)S+=d[g];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),S===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*u),p=new Is(w,_,T,u);p.type=an,p.needsUpdate=!0;let E=y*4;for(let R=0;R<u;R++){let D=g[R],F=m[R],P=M[R],U=_*T*4*R;for(let X=0;X<D.count;X++){let J=X*E;f===!0&&(s.fromBufferAttribute(D,X),w[U+J+0]=s.x,w[U+J+1]=s.y,w[U+J+2]=s.z,w[U+J+3]=0),x===!0&&(s.fromBufferAttribute(F,X),w[U+J+4]=s.x,w[U+J+5]=s.y,w[U+J+6]=s.z,w[U+J+7]=0),S===!0&&(s.fromBufferAttribute(P,X),w[U+J+8]=s.x,w[U+J+9]=s.y,w[U+J+10]=s.z,w[U+J+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Ne(_,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ug={[gl]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ut;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new O(h,u),f=new $s(-1,1,1,-1,0,1),x=null,S=null,g=!1,m,M=null,y=[],_=!1,T=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),c!==null&&c.setSize(w,p);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(w,p)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;let p=a.width,E=a.height;y.length>0&&o===null&&(o=new Kt(p,E,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(p,E,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Wn(p,E),r===!0&&(l.format=Ln,l.type=Ei)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let D=y[R];D.setSize&&D.setSize(p,E),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(w,p){if(g||w.toneMapping===Pn&&y.length===0)return!1;if(M=p,p!==null){let E=p.width,C=p.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return _===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Pn,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=m,g=!0;let p=performance.now(),E=(p-T)/1e3;T=p;let C=a,R=o;for(let D=0;D<y.length;D++){let F=y[D];F.enabled!==!1&&(F.render(w,R,C,E),F.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,u.defines={},Qe.getTransfer(x)===rt&&(u.defines.SRGB_TRANSFER="");let D=ug[S];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(M),w.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Au=new Ht,Ru=new Wn(1,1),Cu=new Bs(1),Iu=new Is,Pu=new ea,Lu=new Os,au=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),At(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),At(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),At(t,n)}}function vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function uo(i){return i.version===0&&(i.compareFunction=Nl,i.needsUpdate=!0),i}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uo(Ru):r=Au,t.setTexture2D(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pu,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uo(Cu):r=Lu,t.setTextureCube(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Iu,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){let t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){let t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){let t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){let t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zg(i,e){let t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uo(Ru):a=Au;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pu,r[a])}function Zg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uo(Cu):a=Lu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Iu,r[a])}function Qg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Fg;case 35666:return Ug;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function uu(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),a=Wl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){uu(t,l===void 0?new $l(o,i,e):new Yl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kl(o),uu(t,u)),t=u}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);jg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e0=37297,t0=0;function n0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fu=new He;function i0(i){Qe._getMatrix(fu,Qe.workingColorSpace,i);let e=`mat3( ${fu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case As:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(e),o)}else return r}function s0(i,e){let t=i0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r0={[gl]:"Linear",[xl]:"Reinhard",[_l]:"Cineon",[yl]:"ACESFilmic",[Ml]:"AgX",[bl]:"Neutral",[vl]:"Custom"};function a0(i,e){let t=r0[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ro=new B;function o0(){Qe.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function c0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(u0,d0)}function d0(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zl(t)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(f0,p0)}function p0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var m0={[vi]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function g0(i){return m0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x0={[ai]:"ENVMAP_MODE_REFRACTION"};function _0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y0={[ml]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function v0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y0[i.combine]||"ENVMAP_BLENDING_NONE"}function M0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=g0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_0(t),u=v0(t),d=l0(t),f=c0(r),x=s.createProgram(),S,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),g.length>0&&(g+=`
`)):(S=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),g=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Pn?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=Zl(a),a=mu(a,t),a=gu(a,t),o=Zl(o),o=mu(o,t),o=gu(o,t),a=xu(a),o=xu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+S+a,y=m+g+o,_=du(s,s.VERTEX_SHADER,M),T=du(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(T)||"",U=D.trim(),X=F.trim(),J=P.trim(),W=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,T);else{let k=pu(s,_,"vertex"),K=pu(s,T,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+k+`
`+K)}else U!==""?Be("WebGLProgram: Program Info Log:",U):(X===""||J==="")&&(z=!1);z&&(R.diagnostics={runnable:W,programLog:U,vertexShader:{log:X,prefix:S},fragmentShader:{log:J,prefix:g}})}s.deleteShader(_),s.deleteShader(T),p=new us(s,x),E=h0(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,e0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}var b0=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=b0++,this.code=e,this.usedTimes=0}};function S0(i){return i===oi||i===tr||i===nr}function E0(i,e,t,n,s,r){let a=new Ps,o=new Jl,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,E,C,R,D,F){let P=R.fog,U=D.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||X,J),z=d[p.type],k=n.precision;p.precision!==null&&(k=n.getMaxPrecision(p.precision),k!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",k,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,he=K!==void 0?K.length:0,ve=0;U.morphAttributes.position!==void 0&&(ve=1),U.morphAttributes.normal!==void 0&&(ve=2),U.morphAttributes.color!==void 0&&(ve=3);let ke,Z,$,te;if(z){let _e=Nn[z];ke=_e.vertexShader,Z=_e.fragmentShader}else{ke=p.vertexShader,Z=p.fragmentShader;let _e=o.getVertexShaderStage(p),qe=o.getFragmentShaderStage(p);o.update(p,_e,qe),$=_e.id,te=qe.id}let ce=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,nt=D.isBatchedMesh===!0,Se=!!p.map,Ae=!!p.matcap,Ve=!!W,Pe=Ve&&W.isPMREMTexture===!0,st=!!p.aoMap,at=!!p.lightMap,Mt=!!p.bumpMap&&p.wireframe===!1,pt=!!p.normalMap,on=!!p.displacementMap,Ct=!!p.emissiveMap,qt=!!p.metalnessMap,jt=!!p.roughnessMap,en=p.anisotropy>0,N=p.clearcoat>0,tn=p.diffuseRoughness>0,mt=p.dispersion>0,gt=p.retroreflectivity>0,ue=p.iridescence>0,Et=p.sheen>0,Ue=p.transmission>0,Ge=en&&!!p.anisotropyMap,A=N&&!!p.clearcoatMap,v=N&&!!p.clearcoatNormalMap,H=N&&!!p.clearcoatRoughnessMap,ne=tn&&!!p.diffuseRoughnessMap,ee=ue&&!!p.iridescenceMap,oe=ue&&!!p.iridescenceThicknessMap,de=Et&&!!p.sheenColorMap,Q=Et&&!!p.sheenRoughnessMap,j=!!p.specularMap,le=!!p.specularColorMap,Ee=!!p.specularIntensityMap,I=Ue&&!!p.transmissionMap,Y=Ue&&!!p.thicknessMap,ie=!!p.gradientMap,re=!!p.alphaMap,me=p.alphaTest>0,xe=!!p.alphaHash,Oe=!!p.extensions,se=Pn;p.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(se=i.toneMapping);let We=Pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ce={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:ke,fragmentShader:Z,defines:p.defines,customVertexShaderID:$,customFragmentShaderID:te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:k,batching:nt,batchingColor:nt&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Se,matcap:Ae,envMap:Ve,envMapMode:Ve&&W.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?We.length-1:null,envMapSize:Pe?We[0].width:null,aoMap:st,lightMap:at,bumpMap:Mt,normalMap:pt,displacementMap:on,emissiveMap:Ct,normalMapObjectSpace:pt&&p.normalMapType===kh,normalMapTangentSpace:pt&&p.normalMapType===no,packedNormalMap:pt&&p.normalMapType===no&&S0(p.normalMap.format),metalnessMap:qt,roughnessMap:jt,anisotropy:en,anisotropyMap:Ge,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:ne,dispersion:mt,retroreflection:gt,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Et,sheenColorMap:de,sheenRoughnessMap:Q,specularMap:j,specularColorMap:le,specularIntensityMap:Ee,transmission:Ue,transmissionMap:I,thicknessMap:Y,gradientMap:ie,opaque:p.transparent===!1&&p.blending===cs&&p.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:xe,combine:p.combine,mapUv:Se&&f(p.map.channel),aoMapUv:st&&f(p.aoMap.channel),lightMapUv:at&&f(p.lightMap.channel),bumpMapUv:Mt&&f(p.bumpMap.channel),normalMapUv:pt&&f(p.normalMap.channel),displacementMapUv:on&&f(p.displacementMap.channel),emissiveMapUv:Ct&&f(p.emissiveMap.channel),metalnessMapUv:qt&&f(p.metalnessMap.channel),roughnessMapUv:jt&&f(p.roughnessMap.channel),anisotropyMapUv:Ge&&f(p.anisotropyMap.channel),clearcoatMapUv:A&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:le&&f(p.specularColorMap.channel),specularIntensityMapUv:Ee&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:Y&&f(p.thicknessMap.channel),alphaMapUv:re&&f(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||en),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Se||re),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Se&&p.map.isVideoTexture===!0&&Qe.getTransfer(p.map.colorSpace)===rt,decodeVideoTextureEmissive:Ct&&p.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(p.emissiveMap.colorSpace)===rt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Qt,flipSided:p.side===Wt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Oe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&p.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function S(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)E.push(C),E.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(E,p),m(E,p)),E.push(p.customProgramCacheKey),E.join()}function g(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function m(p,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let E=d[p.type],C;if(E){let R=Nn[E];C=jh.clone(R.uniforms)}else C=p.uniforms;return C}function y(p,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new M0(i,E,p,s),l.push(C),h.set(E,C)),C}function _(p){if(--p.usedTimes===0){let E=l.indexOf(p);l[E]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:w}}function w0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,S,g,m){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:m},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=x,M.materialVariant=a(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function c(d,f,x,S,g,m,M){M.reversedDepth===!0&&(g=-g);let y=o(d,f,x,S,g,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):t.push(y)}function l(d,f,x,S,g,m){let M=o(d,f,x,S,g,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||T0),n.length>1&&n.sort(f||yu),s.length>1&&s.sort(f||yu)}function u(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vu,i.set(n,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I0=0;function P0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new R0,t=C0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ft,a=new ft;function o(l){let h=0,u=0,d=0,f=0,x=0,S=0,g=0,m=0,M=0,y=0,_=0,T=0,w=0,p=0,E=0,C=0;l.sort(P0);for(let D=0,F=l.length;D<F;D++){let P=l[D],U=P.color,X=P.intensity,J=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===oi?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*X,u+=U.g*X,d+=U.b*X;else if(P.isSunLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=W;let he=k.getViewportCount();for(let ve=0;ve<he;ve++)n.sunShadowMatrix[S+ve]=k.getMatrix(ve),n.sunShadowCascade[S+ve]=k._cascadeData[ve];S+=he,x++}n.sun[f]=z,f++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=z,g++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(U).multiplyScalar(X),z.distance=J,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[M]=z;let k=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,k.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[M]=k.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=W,p++}M++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(U).multiplyScalar(X),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=z,y++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=z,m++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(X),z.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[_]=z,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==p||R.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=M,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=p,R.numSpotMaps=E,n.version=I0++)}function c(l,h){let u=0,d=0,f=0,x=0,S=0,g=0,m=h.matrixWorldInverse;for(let M=0,y=l.length;M<y;M++){let _=l[M];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Mu(i){let e=new L0(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mu(i),e.set(s,[o])):r>=a.length?(o=new Mu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,U0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],O0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],bu=new ft,sr=new B,Xl=new B;function B0(i,e,t){let n=new ei,s=new Ne,r=new Ne,a=new ct,o=new aa,c=new oa,l={},h=t.maxTextureSize,u={[ri]:Wt,[Wt]:ri,[Qt]:Qt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:N0,fragmentShader:F0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new O(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let m=this.type;this.render=function(w,p,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===xh&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=m!==this.type;P&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(X=>X.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,X=w.length;U<X;U++){let J=w[U],W=J.shadow;if(W===void 0){Be("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let z=W.getFrameExtents();s.multiply(z),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,W.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ls){if(J.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Kt(s.x,s.y,{format:oi,type:vn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Wn(s.x,s.y,an),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=An,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xt,W.map.depthTexture.magFilter=xt}else J.isPointLight?(W.map=new ar(s.x),W.map.depthTexture=new Bs(s.x,yn)):(W.map=new Kt(s.x,s.y),W.map.depthTexture=new Wn(s.x,s.y,yn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=An,this.type===vi?(W.map.depthTexture.compareFunction=k?Dl:Ll,W.map.depthTexture.minFilter=kt,W.map.depthTexture.magFilter=kt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xt,W.map.depthTexture.magFilter=xt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,E);let he=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let ve=0;ve<K;ve++){let ke=W.getCamera(ve);if(J.isPointLight){let Z=W.camera,$=W.matrix,te=J.distance||Z.far;te!==Z.far&&(Z.far=te,Z.updateProjectionMatrix()),sr.setFromMatrixPosition(J.matrixWorld),Z.position.copy(sr),Xl.copy(Z.position),Xl.add(U0[ve]),Z.up.copy(O0[ve]),Z.lookAt(Xl),Z.updateMatrixWorld(),$.makeTranslation(-sr.x,-sr.y,-sr.z),bu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(bu,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(W.map),i.clear());let Z=W.getViewport(ve);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=W.getFrustum(ve),_(p,E,ke,J,he,this.type)}W.isPointLightShadow!==!0&&this.type===ls&&M(W,E),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,D)};function M(w,p){let E=e.update(S);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Kt(s.x,s.y,{format:oi,type:vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,E,d,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,E,f,S,null)}function y(w,p,E,C){let R=null,D=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=R.uuid,P=p.uuid,U=l[F];U===void 0&&(U={},l[F]=U);let X=U[P];X===void 0&&(X=R.clone(),U[P]=X,p.addEventListener("dispose",T)),R=X}if(R.visible=p.visible,R.wireframe=p.wireframe,C===ls?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=E}return R}function _(w,p,E,C,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===ls)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let U=e.update(w),X=w.material;if(Array.isArray(X)){let J=U.groups;for(let W=0,z=J.length;W<z;W++){let k=J[W],K=X[k.materialIndex];if(K&&K.visible){let he=y(w,K,C,D);w.onBeforeShadow(i,w,p,E,U,he,k),i.renderBufferDirect(E,null,U,he,w,k),w.onAfterShadow(i,w,p,E,U,he,k)}}}else if(X.visible){let J=y(w,X,C,D);w.onBeforeShadow(i,w,p,E,U,J,null),i.renderBufferDirect(E,null,U,J,w,null),w.onAfterShadow(i,w,p,E,U,J,null)}}let P=w.children;for(let U=0,X=P.length;U<X;U++)_(P[U],p,E,C,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let E in l){let C=l[E],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function z0(i,e){function t(){let I=!1,Y=new ct,ie=null,re=new ct(0,0,0,0);return{setMask:function(me){ie!==me&&!I&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){I=me},setClear:function(me,xe,Oe,se,We){We===!0&&(me*=se,xe*=se,Oe*=se),Y.set(me,xe,Oe,se),re.equals(Y)===!1&&(i.clearColor(me,xe,Oe,se),re.copy(Y))},reset:function(){I=!1,ie=null,re.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,ie=null,re=null,me=null;return{setReversed:function(xe){if(Y!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Y=xe;let se=me;me=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(xe){xe?ae(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!I&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if(Y&&(xe=Zh[xe]),re!==xe){switch(xe){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case $r:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=xe}},setLocked:function(xe){I=xe},setClear:function(xe){me!==xe&&(me=xe,Y&&(xe=1-xe),i.clearDepth(xe))},reset:function(){I=!1,ie=null,re=null,me=null,Y=!1}}}function s(){let I=!1,Y=null,ie=null,re=null,me=null,xe=null,Oe=null,se=null,We=null;return{setTest:function(Ce){I||(Ce?ae(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ce){Y!==Ce&&!I&&(i.stencilMask(Ce),Y=Ce)},setFunc:function(Ce,_e,qe){(ie!==Ce||re!==_e||me!==qe)&&(i.stencilFunc(Ce,_e,qe),ie=Ce,re=_e,me=qe)},setOp:function(Ce,_e,qe){(xe!==Ce||Oe!==_e||se!==qe)&&(i.stencilOp(Ce,_e,qe),xe=Ce,Oe=_e,se=qe)},setLocked:function(Ce){I=Ce},setClear:function(Ce){We!==Ce&&(i.clearStencil(Ce),We=Ce)},reset:function(){I=!1,Y=null,ie=null,re=null,me=null,xe=null,Oe=null,se=null,We=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],S=null,g=!1,m=null,M=null,y=null,_=null,T=null,w=null,p=null,E=new Xe(0,0,0),C=0,R=!1,D=null,F=null,P=null,U=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=z>=2);let K=null,he={},ve=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Z=new ct().fromArray(ve),$=new ct().fromArray(ke);function te(I,Y,ie,re){let me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(I,xe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ie;Oe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Y+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}let ce={};ce[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Ji),pt(!1),on(cl),ae(i.CULL_FACE),at(Mi);function ae(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ie(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function nt(I,Y){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(i.bindFramebuffer(I,Y),d[I]=Y,!0)}function Se(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Ae(I,Y){let ie=x,re=!1;if(I){ie=f.get(Y),ie===void 0&&(ie=[],f.set(Y,ie));let me=I.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Oe=me.length;xe<Oe;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=me.length,re=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,re=!0);re&&i.drawBuffers(ie)}function Ve(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let Pe={[bi]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};Pe[Mh]=i.MIN,Pe[bh]=i.MAX;let st={[Sh]:i.ZERO,[Eh]:i.ONE,[wh]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Nh]:i.CONSTANT_ALPHA,[Fh]:i.ONE_MINUS_CONSTANT_ALPHA};function at(I,Y,ie,re,me,xe,Oe,se,We,Ce){if(I===Mi){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(ae(i.BLEND),g=!0),I!==_h){if(I!==m||Ce!==R){if((M!==bi||T!==bi)&&(i.blendEquation(i.FUNC_ADD),M=bi,T=bi),Ce)switch(I){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}y=null,_=null,w=null,p=null,E.set(0,0,0),C=0,m=I,R=Ce}return}me=me||Y,xe=xe||ie,Oe=Oe||re,(Y!==M||me!==T)&&(i.blendEquationSeparate(Pe[Y],Pe[me]),M=Y,T=me),(ie!==y||re!==_||xe!==w||Oe!==p)&&(i.blendFuncSeparate(st[ie],st[re],st[xe],st[Oe]),y=ie,_=re,w=xe,p=Oe),(se.equals(E)===!1||We!==C)&&(i.blendColor(se.r,se.g,se.b,We),E.copy(se),C=We),m=I,R=!1}function Mt(I,Y){I.side===Qt?Ie(i.CULL_FACE):ae(i.CULL_FACE);let ie=I.side===Wt;Y&&(ie=!ie),pt(ie),I.blending===cs&&I.transparent===!1?at(Mi):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function on(I){I!==mh?(ae(i.CULL_FACE),I!==F&&(I===cl?i.cullFace(i.BACK):I===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),F=I}function Ct(I){I!==P&&(W&&i.lineWidth(I),P=I)}function qt(I,Y,ie){I?(ae(i.POLYGON_OFFSET_FILL),(U!==Y||X!==ie)&&(U=Y,X=ie,a.getReversed()&&(Y=-Y,ie=-ie),i.polygonOffset(Y,ie))):Ie(i.POLYGON_OFFSET_FILL)}function jt(I){I?ae(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function en(I){I===void 0&&(I=i.TEXTURE0+J-1),K!==I&&(i.activeTexture(I),K=I)}function N(I,Y,ie){ie===void 0&&(K===null?ie=i.TEXTURE0+J-1:ie=K);let re=he[ie];re===void 0&&(re={type:void 0,texture:void 0},he[ie]=re),(re.type!==I||re.texture!==Y)&&(K!==ie&&(i.activeTexture(ie),K=ie),i.bindTexture(I,Y||ce[I]),re.type=I,re.texture=Y)}function tn(){let I=he[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ue(){try{i.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Et(){try{i.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function H(){try{i.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ne(){try{i.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ee(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function oe(I,Y){u[I]!==Y&&(i.pixelStorei(I,Y),u[I]=Y)}function de(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I){$.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function j(I,Y){let ie=l.get(Y);ie===void 0&&(ie=new WeakMap,l.set(Y,ie));let re=ie.get(I);re===void 0&&(re=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,re,re),ie.set(I,re))}function le(I,Y,ie){let me=l.get(Y).get(I);c[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),c[me]=ie)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,he={},d={},c={},f=new WeakMap,x=[],S=null,g=!1,m=null,M=null,y=null,_=null,T=null,w=null,p=null,E=new Xe(0,0,0),C=0,R=!1,D=null,F=null,P=null,U=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ie,bindFramebuffer:nt,getBoundFramebuffer:Se,drawBuffers:Ae,useProgram:Ve,setBlending:at,setMaterial:Mt,setFlipSided:pt,setCullFace:on,setLineWidth:Ct,setPolygonOffset:qt,setScissorTest:jt,activeTexture:en,bindTexture:N,unbindTexture:tn,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:H,texImage3D:ne,pixelStorei:oe,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:le,texStorage2D:A,texStorage3D:v,texSubImage2D:ue,texSubImage3D:Et,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:de,viewport:Q,reset:Ee}}function k0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(A=>x.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return g?new OffscreenCanvas(A,v):Rs("canvas")}function M(A,v,H){let ne=1,ee=Ge(A);if((ee.width>H||ee.height>H)&&(ne=H/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let oe=Math.floor(ne*ee.width),de=Math.floor(ne*ee.height);d===void 0&&(d=m(oe,de));let Q=v?m(oe,de):d;return Q.width=oe,Q.height=de,Q.getContext("2d").drawImage(A,0,0,oe,de),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+de+")."),Q}else return"data"in A&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,v,H,ne,ee,oe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&de&&(Q=de.R16_EXT),H===i.SHORT&&de&&(Q=de.R16_SNORM_EXT)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),v===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&de&&(Q=de.RG16_EXT),H===i.SHORT&&de&&(Q=de.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_SHORT&&de&&(Q=de.RGB16_EXT),H===i.SHORT&&de&&(Q=de.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let j=oe?As:Qe.getTransfer(ee);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=j===rt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&de&&(Q=de.RGBA16_EXT),H===i.SHORT&&de&&(Q=de.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(A,v){let H;return A?v===null||v===yn||v===Ei?H=i.DEPTH24_STENCIL8:v===an?H=i.DEPTH32F_STENCIL8:v===hs&&(H=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===yn||v===Ei?H=i.DEPTH_COMPONENT24:v===an?H=i.DEPTH_COMPONENT32F:v===hs&&(H=i.DEPTH_COMPONENT16),H}function E(A,v){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==xt&&A.minFilter!==kt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);n.get(A).__ref=v,x.add(v),S.register(A,v,v)}function R(A){let v=n.get(A).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function D(A){P(A.target)}function F(A){U(A.target)}function P(A){A.removeEventListener("dispose",D),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function U(A){A.removeEventListener("dispose",F),R(A),z(A)}function X(){for(let A of x){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):P(v))}x.clear(),u.clear()}function J(A){let v=n.get(A);if(v.__webglInit===void 0)return;let H=A.source,ne=f.get(H);if(ne){let ee=ne[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(A),Object.keys(ne).length===0&&f.delete(H)}n.remove(A)}function W(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let H=A.source,ne=f.get(H);delete ne[v.__cacheKey],a.memory.textures--}function z(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&P(H),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let oe=0;oe<v.__webglFramebuffer[ee].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[ee][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[ee]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ne=A.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let de=n.get(ne[ee]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ne[ee])}n.remove(A)}let k=0;function K(){k=0}function he(){return k}function ve(A){k=A}function ke(){let A=k;return A>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function Z(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function $(A,v){let H=n.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ne=A.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{at(H,A,v);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function te(A,v){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){at(H,A,v);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function ce(A,v){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){at(H,A,v);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function ae(A,v){let H=n.get(A);if(A.version>0&&H.__version!==A.version){Mt(H,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let Ie={[xi]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},nt={[xt]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Bh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Se={[Gh]:i.NEVER,[Nl]:i.ALWAYS,[Vh]:i.LESS,[Ll]:i.LEQUAL,[Wh]:i.EQUAL,[Dl]:i.GEQUAL,[Xh]:i.GREATER,[qh]:i.NOTEQUAL};function Ae(A,v){let H=v.magFilter,ne=v.minFilter;if(v.type===an&&v.format!==An&&v.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((H!==xt||ne!==xt&&ne!==ya)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=xt,ne=ne!==xt&&ne!==kt&&v.mipmaps.length>0?ya:xt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ie[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ie[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ie[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,nt[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,nt[ne]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xt||v.minFilter!==El&&v.minFilter!==Si||v.type===an&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ve(A,v){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D),C(v));let ne=v.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let oe=Z(v);if(oe!==A.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[oe].usedTimes++;let de=ee[A.__cacheKey];de!==void 0&&(ee[A.__cacheKey].usedTimes--,de.usedTimes===0&&W(v)),A.__cacheKey=oe,A.__webglTexture=ee[oe].texture}return H}function Pe(A,v,H){return Math.floor(Math.floor(A/H)/v)}function st(A,v,H,ne){let oe=A.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,ne,v.data);else{oe.sort((Ee,I)=>Ee.start-I.start);let de=0;for(let Ee=1;Ee<oe.length;Ee++){let I=oe[de],Y=oe[Ee],ie=I.start+I.count,re=Pe(Y.start,v.width,4),me=Pe(I.start,v.width,4);Y.start<=ie+1&&re===me&&Pe(Y.start+Y.count-1,v.width,4)===re?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++de,oe[de]=Y)}oe.length=de+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ee=0,I=oe.length;Ee<I;Ee++){let Y=oe[Ee],ie=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),me=ie%v.width,xe=Math.floor(ie/v.width),Oe=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,me,xe,Oe,se,H,ne,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function at(A,v,H){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=Ve(A,v),oe=v.source;t.bindTexture(ne,A.__webglTexture,i.TEXTURE0+H);let de=n.get(oe);if(oe.version!==de.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=Qe.getPrimaries(Qe.workingColorSpace),We=v.colorSpace===qn?null:Qe.getPrimaries(v.colorSpace),Ce=v.colorSpace===qn||se===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let j=M(v.image,!1,s.maxTextureSize);j=Ue(v,j);let le=r.convert(v.format,v.colorSpace),Ee=r.convert(v.type),I=w(v.internalFormat,le,Ee,v.normalized,v.colorSpace,v.isVideoTexture);Ae(ne,v);let Y,ie=v.mipmaps,re=v.isVideoTexture!==!0,me=de.__version===void 0||ee===!0,xe=oe.dataReady,Oe=E(v,j);if(v.isDepthTexture)I=p(v.format===Ln,v.type),me&&(re?t.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,le,Ee,null));else if(v.isDataTexture)if(ie.length>0){re&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,I,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)Y=ie[se],re?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,le,Ee,Y.data):t.texImage2D(i.TEXTURE_2D,se,I,Y.width,Y.height,0,le,Ee,Y.data);v.generateMipmaps=!1}else re?(me&&t.texStorage2D(i.TEXTURE_2D,Oe,I,j.width,j.height),xe&&st(v,j,le,Ee)):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,le,Ee,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,I,ie[0].width,ie[0].height,j.depth);for(let se=0,We=ie.length;se<We;se++)if(Y=ie[se],v.format!==Mn)if(le!==null)if(re){if(xe)if(v.layerUpdates.size>0){let Ce=Vl(Y.width,Y.height,v.format,v.type);for(let _e of v.layerUpdates){let qe=Y.data.subarray(_e*Ce/Y.data.BYTES_PER_ELEMENT,(_e+1)*Ce/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,_e,Y.width,Y.height,1,le,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,j.depth,le,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,I,Y.width,Y.height,j.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,j.depth,le,Ee,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,I,Y.width,Y.height,j.depth,0,le,Ee,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,I,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)Y=ie[se],v.format!==Mn?le!==null?re?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,le,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,se,I,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,le,Ee,Y.data):t.texImage2D(i.TEXTURE_2D,se,I,Y.width,Y.height,0,le,Ee,Y.data)}else if(v.isDataArrayTexture)if(re){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,I,j.width,j.height,j.depth),xe)if(v.layerUpdates.size>0){let se=Vl(j.width,j.height,v.format,v.type);for(let We of v.layerUpdates){let Ce=j.data.subarray(We*se/j.data.BYTES_PER_ELEMENT,(We+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,j.width,j.height,1,le,Ee,Ce)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,Ee,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,le,Ee,j.data);else if(v.isData3DTexture)re?(me&&t.texStorage3D(i.TEXTURE_3D,Oe,I,j.width,j.height,j.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,Ee,j.data)):t.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,le,Ee,j.data);else if(v.isFramebufferTexture){if(me)if(re)t.texStorage2D(i.TEXTURE_2D,Oe,I,j.width,j.height);else{let se=j.width,We=j.height;for(let Ce=0;Ce<Oe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,I,se,We,0,le,Ee,null),se>>=1,We>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),u.add(v),se.onpaint=qe=>{let bt=qe.changedElements;for(let ln of u)bt.includes(ln.image)&&(ln.needsUpdate=!0)},se.requestPaint();return}let We;try{We=se.getElementImageDefaultSize(j)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;se.requestPaint();return}let Ce=Math.ceil(We.width),_e=Math.ceil(We.height);if(Ce===0||_e===0)return;(me||A.__width!==Ce||A.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ce,A.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ce,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&me){let se=Ge(ie[0]);t.texStorage2D(i.TEXTURE_2D,Oe,I,se.width,se.height)}for(let se=0,We=ie.length;se<We;se++)Y=ie[se],re?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,Ee,Y):t.texImage2D(i.TEXTURE_2D,se,I,le,Ee,Y);v.generateMipmaps=!1}else if(re){if(me){let se=Ge(j);t.texStorage2D(i.TEXTURE_2D,Oe,I,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Ee,j)}else t.texImage2D(i.TEXTURE_2D,0,I,le,Ee,j);y(v)&&v.mipmapsAutoUpdate===!0&&_(ne),de.__version=oe.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Mt(A,v,H){if(v.image.length!==6)return;let ne=Ve(A,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let oe=n.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let de=Qe.getPrimaries(Qe.workingColorSpace),Q=v.colorSpace===qn?null:Qe.getPrimaries(v.colorSpace),j=v.colorSpace===qn||de===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,I=[];for(let _e=0;_e<6;_e++)!le&&!Ee?I[_e]=M(v.image[_e],!0,s.maxCubemapSize):I[_e]=Ee?v.image[_e].image:v.image[_e],I[_e]=Ue(v,I[_e]);let Y=I[0],ie=r.convert(v.format,v.colorSpace),re=r.convert(v.type),me=w(v.internalFormat,ie,re,v.normalized,v.colorSpace),xe=v.isVideoTexture!==!0,Oe=oe.__version===void 0||ne===!0,se=ee.dataReady,We=E(v,Y);Ae(i.TEXTURE_CUBE_MAP,v);let Ce;if(v.isDepthTexture){if(me=p(v.format===Ln,v.type),Oe)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,Y.width,Y.height,0,ie,re,null)}else if(le){xe&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,Y.width,Y.height);for(let _e=0;_e<6;_e++){Ce=I[_e].mipmaps;for(let qe=0;qe<Ce.length;qe++){let bt=Ce[qe];v.format!==Mn?ie!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,bt.width,bt.height,ie,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,me,bt.width,bt.height,0,bt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,bt.width,bt.height,ie,re,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,me,bt.width,bt.height,0,ie,re,bt.data)}}}else{if(Ce=v.mipmaps,xe&&Oe){Ce.length>0&&We++;let _e=Ge(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,me,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ee){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,I[_e].width,I[_e].height,ie,re,I[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,I[_e].width,I[_e].height,0,ie,re,I[_e].data);for(let qe=0;qe<Ce.length;qe++){let ln=Ce[qe].image[_e].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,ln.width,ln.height,ie,re,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,me,ln.width,ln.height,0,ie,re,ln.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,re,I[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,ie,re,I[_e]);for(let qe=0;qe<Ce.length;qe++){let bt=Ce[qe];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,ie,re,bt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,me,ie,re,bt.image[_e])}}}y(v)&&v.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),oe.__version=ee.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function pt(A,v,H,ne,ee,oe){let de=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),j=w(H.internalFormat,de,Q,H.normalized,H.colorSpace),le=n.get(v),Ee=n.get(H);if(Ee.__renderTarget=v,!le.__hasExternalTextures){let I=Math.max(1,v.width>>oe),Y=Math.max(1,v.height>>oe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,j,I,Y,v.depth,0,de,Q,null):t.texImage2D(ee,oe,j,I,Y,0,de,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Ee.__webglTexture,0,gt(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Ee.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(A,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let ne=v.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=p(v.stencilBuffer,ee),de=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),oe,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,A)}else{let ne=v.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],de=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),j=w(oe.internalFormat,de,Q,oe.normalized,oe.colorSpace);ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),j,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,v,H){let ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(v.depthTexture);ee.__renderTarget=v;let oe=ne?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),ne?ae(v.depthTexture,0):$(v.depthTexture,0);let de=ee.__webglTexture,Q=gt(v),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,le=v.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===An)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,j,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,le,j,de,0);else if(v.depthTexture.format===Ln)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,j,de,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,le,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(A){let v=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ne=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ne}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)Ct(v.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?Ct(v.__webglFramebuffer[0],A,0):Ct(v.__webglFramebuffer,A,0);else if(H){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),on(v.__webglDepthbuffer[ne],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),on(v.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(A,v,H){let ne=n.get(A);v!==void 0&&pt(ne.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&qt(A)}function en(A){let v=A.texture,H=n.get(A),ne=n.get(v);A.addEventListener("dispose",F),C(A);let ee=A.textures,oe=A.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<v.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(de)for(let Q=0,j=ee.length;Q<j;Q++){let le=n.get(ee[Q]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){let j=ee[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let le=r.convert(j.format,j.colorSpace),Ee=r.convert(j.type),I=w(j.internalFormat,le,Ee,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Y=gt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),on(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)pt(H.__webglFramebuffer[Q][j],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else pt(H.__webglFramebuffer[Q],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(v)?_(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Q=0,j=ee.length;Q<j;Q++){let le=ee[Q],Ee=n.get(le),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),Ae(I,le),pt(H.__webglFramebuffer,A,le,i.COLOR_ATTACHMENT0+Q,I,0),y(le)&&_(I)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),Ae(Q,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)pt(H.__webglFramebuffer[j],A,v,i.COLOR_ATTACHMENT0,Q,j);else pt(H.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Q,0);y(v)?_(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&qt(A)}function N(A){let v=A.textures;for(let H=0,ne=v.length;H<ne;H++){let ee=v[H];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let oe=T(A),de=n.get(ee).__webglTexture;t.bindTexture(oe,de),_(oe),t.unbindTexture()}}}let tn=[];function mt(A){if(A.samples>0){if(ue(A)===!1){let v=A.textures,H=A.width,ne=A.height,ee=i.COLOR_BUFFER_BIT,oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(A),Q=v.length>1;if(Q)for(let le=0;le<v.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<v.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let Ee=n.get(v[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,H,ne,0,0,H,ne,ee,i.NEAREST),c===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&tn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<v.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let Ee=n.get(v[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function ue(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ue(A,v){let H=A.colorSpace,ne=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ts&&H!==qn&&(Qe.getTransfer(H)===rt?(ne!==Mn||ee!==Xt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",H)),v}function Ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ke,this.resetTextureUnits=K,this.getTextureUnits=he,this.setTextureUnits=ve,this.setTexture2D=$,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=ae,this.rebindTextures=jt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ue,this.dispose=X}function H0(i,e){function t(n,s=qn){let r,a=Qe.getTransfer(s);if(n===Xt)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Il)return i.RGB;if(n===Mn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Js||n===Qs||n===js||n===er)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===tr||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ua||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ja||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===eo||n===nr||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:G0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",g=new jl,m={},M=t.getContextAttributes(),y=null,_=null,T=[],w=[],p=new Ne,E=null,C=null,R=new Ft;R.viewport=new ct;let D=new Ft;D.viewport=new ct;let F=[R,D],P=new _a,U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=T[Z];return $===void 0&&($=new ns,T[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=T[Z];return $===void 0&&($=new ns,T[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=T[Z];return $===void 0&&($=new ns,T[Z]=$),$.getHandSpace()};function J(Z){let $=w.indexOf(Z.inputSource);if($===-1)return;let te=T[$];te!==void 0&&(te.update(Z.inputSource,Z.frame,l||a),te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<T.length;Z++){let $=w[Z];$!==null&&(w[Z]=null,T[Z].disconnect($))}U=null,X=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ce=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=M.stencil?Ln:An,ce=M.stencil?Ei:yn);let Ie={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Kt(d.textureWidth,d.textureHeight,{format:Mn,type:Xt,depthTexture:new Wn(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Kt(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Z){for(let $=0;$<Z.removed.length;$++){let te=Z.removed[$],ce=w.indexOf(te);ce>=0&&(w[ce]=null,T[ce].disconnect(te))}for(let $=0;$<Z.added.length;$++){let te=Z.added[$],ce=w.indexOf(te);if(ce===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=w.length){w.push(te),ce=Ie;break}else if(w[Ie]===null){w[Ie]=te,ce=Ie;break}if(ce===-1)break}let ae=T[ce];ae&&ae.connect(te)}}function k(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let $=Z.near,te=Z.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(te=g.depthFar)),P.near=D.near=R.near=$,P.far=D.far=R.far=te,(U!==P.near||X!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,X=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let ce=Z.parent,ae=P.cameras;k(P,ce);for(let Ie=0;Ie<ae.length;Ie++)k(ae[Ie],ce);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,P,ce)};function K(Z,$,te){te===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=es*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let he=null;function ve(Z,$){if(h=$.getViewerPose(l||a),x=$,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ce=!1;te.length!==P.cameras.length&&(P.cameras.length=0,ce=!0);for(let Se=0;Se<te.length;Se++){let Ae=te[Se],Ve=null;if(f!==null)Ve=f.getViewport(Ae);else{let st=u.getViewSubImage(d,Ae);Ve=st.viewport,Se===0&&(e.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(_))}let Pe=F[Se];Pe===void 0&&(Pe=new Ft,Pe.layers.enable(Se),Pe.viewport=new ct,F[Se]=Pe),Pe.matrix.fromArray(Ae.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ae.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Se===0&&(P.matrix.copy(Pe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ce===!0&&P.cameras.push(Pe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Se=u.getDepthInformation(te[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,s.renderState)}if(ae&&ae.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<te.length;Se++){let Ae=te[Se].camera;if(Ae){let Ve=m[Ae];Ve||(Ve=new zs,m[Ae]=Ve);let Pe=u.getCameraImage(Ae);Ve.sourceTexture=Pe}}}}for(let te=0;te<T.length;te++){let ce=w[te],ae=T[te];ce!==null&&ae!==void 0&&ae.update(ce,$,l||a)}he&&he(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let ke=new Su;ke.setAnimationLoop(ve),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},W0=new ft,Du=new He;Du.set(-1,0,0,0,1,0,0,0,1);function X0(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,kl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Du),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={};function a(M,y){let _=y.program;n.uniformBlockBinding(M,_,s[M.id])}function o(M,y){let _=s[M.id];_===void 0&&(x(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(M,T);let w=e.render.frame;r[M.id]!==w&&(l(M),r[M.id]=w)}function c(M){let y=i.createBuffer(),_=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(M){let y=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,p=_.length;w<p;w++){let E=_[w];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)h(E[C],w,C,T);else h(E,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,_,T){if(d(M,y,_,T)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let E=0;for(let C=0;C<p.length;C++){let R=p[C],D=S(R,!0);u(R,M.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,y,_){typeof M=="number"||typeof M=="boolean"?y[_]=M:M.isMatrix3?(y[_]=M.elements[0],y[_+1]=M.elements[1],y[_+2]=M.elements[2],y[_+3]=0,y[_+4]=M.elements[3],y[_+5]=M.elements[4],y[_+6]=M.elements[5],y[_+7]=0,y[_+8]=M.elements[6],y[_+9]=M.elements[7],y[_+10]=M.elements[8],y[_+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-_),_):M.toArray(y,_)}function d(M,y,_,T){let w=M.value,p=y+"_"+_;if(Array.isArray(w)){T[p]===void 0&&(T[p]=[]);let E=T[p],C=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(C=!0);return C}return f(w,T,p)}function f(M,y,_){if(y[_]===void 0)return typeof M=="number"||typeof M=="boolean"?y[_]=M:ArrayBuffer.isView(M)?y[_]=M.slice():y[_]=M.clone(),!0;{let T=y[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return y[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function x(M){let y=M.uniforms,_=0,T=16;for(let p=0,E=y.length;p<E;p++){let C=Array.isArray(y[p])?y[p]:[y[p]];for(let R=0,D=C.length;R<D;R++){let F=C[R],P=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(y[p])||Array.isArray(F.value),X=_;for(let W=0,z=P.length;W<z;W++){let k=P[W],K=S(k,U),he=_%T,ve=he%K.boundary,ke=he+ve;_+=ve,ke!==0&&T-ke<K.storage&&(_+=T-ke),W===0&&(X=_),_+=K.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((_-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let w=_%T;return w>0&&(_+=T-w),M.__size=_,M.__cache={},this}function S(M,y){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(M){let y=M.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var $0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function Y0(){return Dn===null&&(Dn=new ia($0,16,16,oi,vn),Dn.name="DFG_LUT",Dn.minFilter=kt,Dn.magFilter=kt,Dn.wrapS=wn,Dn.wrapT=wn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var co=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=f,g=new Set([wa,Ea,Sa]),m=new Set([Xt,yn,hs,Ei,Ma,ba]),M=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,p=[],E=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,P=null,U=null,X=null;this._outputColorSpace=vt;let J=0,W=0,z=null,k=-1,K=null,he=new ct,ve=new ct,ke=null,Z=new Xe(0),$=0,te=t.width,ce=t.height,ae=1,Ie=null,nt=null,Se=new ct(0,0,te,ce),Ae=new ct(0,0,te,ce),Ve=!1,Pe=new ei,st=new sa,at=!1,Mt=!1,pt=new ft,on=new B,Ct=new ct,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function en(){return z===null?ae:1}let N=n;function tn(b,L){return t.getContext(b,L)}let mt,gt,ue,Et,Ue,Ge,A,v,H,ne,ee,oe,de,Q,j,le,Ee,I,Y,ie,re,me,xe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let L="webgl2";if(N=tn(L,b),N===null)throw tn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(b){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Fe("WebGLRenderer: "+b.message),b}function Oe(){mt=new rg(N),mt.init(),re=new H0(N,mt),gt=new Ym(N,mt,e,re),ue=new z0(N,mt),gt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),P=N.createFramebuffer(),U=N.createFramebuffer(),X=N.createFramebuffer(),Et=new lg(N),Ue=new w0,Ge=new k0(N,mt,ue,Ue,gt,re,Et),A=new sg(R),v=new of(N),me=new qm(N,v),H=new ag(N,v,Et,me),ne=new hg(N,H,v,me,Et),I=new cg(N,gt,Ge),j=new Km(Ue),ee=new E0(R,A,mt,gt,me,j),oe=new X0(R,Ue),de=new A0,Q=new D0(mt),Ee=new Xm(R,A,ue,ne,x,c),le=new B0(R,ne,gt),xe=new q0(N,Et,gt,ue),Y=new $m(N,mt,Et),ie=new og(N,mt,Et),Et.programs=ee.programs,R.capabilities=gt,R.extensions=mt,R.properties=Ue,R.renderLists=de,R.shadowMap=le,R.state=ue,R.info=Et}S!==Xt&&(C=new dg(S,t.width,t.height,o,s,r));let se=new ec(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b===void 0||b===ae||(ae=b,this.setSize(te,ce,!1))},this.getSize=function(b){return b.set(te,ce)},this.setSize=function(b,L,q=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}te=b,ce=L,t.width=Math.floor(b*ae),t.height=Math.floor(L*ae),q===!0&&(t.style.width=b+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(te*ae,ce*ae).floor()},this.setDrawingBufferSize=function(b,L,q){te=b,ce=L,ae=q,t.width=Math.floor(b*q),t.height=Math.floor(L*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(S===Xt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(he)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,L,q,G){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,L,q,G),ue.viewport(he.copy(Se).multiplyScalar(en()).round())},this.getScissor=function(b){return b.copy(Ae)},this.setScissor=function(b,L,q,G){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,L,q,G),ue.scissor(ve.copy(Ae).multiplyScalar(en()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){ue.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){nt=b},this.getClearColor=function(b){return b.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,q=!0){let G=0;if(b){let V=!1;if(z!==null){let fe=z.texture.format;V=g.has(fe)}if(V){let fe=z.texture.type,we=m.has(fe),pe=Ee.getClearColor(),Me=Ee.getClearAlpha(),Le=pe.r,ze=pe.g,Je=pe.b;we?(M[0]=Le,M[1]=ze,M[2]=Je,M[3]=Me,N.clearBufferuiv(N.COLOR,0,M)):(y[0]=Le,y[1]=ze,y[2]=Je,y[3]=Me,N.clearBufferiv(N.COLOR,0,y))}else G|=N.COLOR_BUFFER_BIT}L&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C!==null&&C.dispose(),Ee.dispose(),de.dispose(),Q.dispose(),Ge.dispose(),Ue.dispose(),A.dispose(),ne.dispose(),H.dispose(),me.dispose(),xe.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",oc),se.removeEventListener("sessionend",lc),ci.stop()};function We(b){b.preventDefault(),Cs("WebGLRenderer: Context Lost."),D=!0}function Ce(){Cs("WebGLRenderer: Context Restored."),D=!1;let b=Et.autoReset,L=le.enabled,q=le.autoUpdate,G=le.needsUpdate,V=le.type;Oe(),Et.autoReset=b,le.enabled=L,le.autoUpdate=q,le.needsUpdate=G,le.type=V}function _e(b){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let L=b.target;L.removeEventListener("dispose",qe),bt(L)}function bt(b){ln(b),Ue.remove(b)}function ln(b){let L=Ue.get(b).programs;L!==void 0&&(L.forEach(function(q){ee.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,q,G,V,fe){L===null&&(L=qt);let we=V.isMesh&&V.matrixWorld.determinantAffine()<0,pe=Ju(b,L,q,G,V);ue.setMaterial(G,we);let Me=q.index,Le=1;if(G.wireframe===!0){if(Me=H.getWireframeAttribute(q),Me===void 0)return;Le=2}let ze=q.drawRange,Je=q.attributes.position,Re=ze.start*Le,Ke=(ze.start+ze.count)*Le;fe!==null&&(Re=Math.max(Re,fe.start*Le),Ke=Math.min(Ke,(fe.start+fe.count)*Le)),Me!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,Me.count)):Je!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,Je.count));let yt=Ke-Re;if(yt<0||yt===1/0)return;me.setup(V,G,pe,q,Me);let lt,ot=Y;if(Me!==null&&(lt=v.get(Me),ot=ie,ot.setIndex(lt)),V.isMesh)G.wireframe===!0?(ue.setLineWidth(G.wireframeLinewidth*en()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(V.isLine){let Pt=G.linewidth;Pt===void 0&&(Pt=1),ue.setLineWidth(Pt*en()),V.isLineSegments?ot.setMode(N.LINES):V.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else V.isPoints?ot.setMode(N.POINTS):V.isSprite&&ot.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pt=V._multiDrawStarts,Te=V._multiDrawCounts,Bt=V._multiDrawCount,it=Me?v.get(Me).bytesPerElement:1,hi=Ue.get(G).currentProgram.getUniforms();for(let Lt=0;Lt<Bt;Lt++)hi.setValue(N,"_gl_DrawID",Lt),ot.render(Pt[Lt]/it,Te[Lt])}else if(V.isInstancedMesh)ot.renderInstances(Re,yt,V.count);else if(q.isInstancedBufferGeometry){let Pt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Pt);ot.renderInstances(Re,yt,Te)}else ot.render(Re,yt)};function ac(b,L,q,G){F!==null&&b.isNodeMaterial&&F.setObject(G,b),at===!0&&j.setState(b,q,!1),b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,ps(b,L,G),b.side=ri,b.needsUpdate=!0,ps(b,L,G),b.side=Qt):ps(b,L,G)}this.compile=function(b,L,q=null){q===null&&(q=b),F!==null&&F.renderStart(b,L,q),w=Q.get(q),w.init(L),E.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Mt=this.localClippingEnabled,at=j.init(this.clippingPlanes,Mt),at===!0&&j.setGlobalState(this.clippingPlanes,L),F!==null&&le.render(w.state.shadowsArray,q,L);let G=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let pe=fe[we];ac(pe,q,L,V),G.add(pe)}else ac(fe,q,L,V),G.add(fe)}),w=E.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(b,L,q=null){let G=this.compile(b,L,q);return new Promise(V=>{function fe(){if(G.forEach(function(we){let Me=Ue.get(we).currentProgram;(Me===void 0||Me.isReady())&&G.delete(we)}),G.size===0){V(b);return}setTimeout(fe,10)}mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let bo=null;function Ku(b){bo&&bo(b)}function oc(){ci.stop()}function lc(){ci.start()}let ci=new Su;ci.setAnimationLoop(Ku),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(b){bo=b,se.setAnimationLoop(b),b===null?ci.stop():ci.start()},se.addEventListener("sessionstart",oc),se.addEventListener("sessionend",lc),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(b,L);let q=se.enabled===!0&&se.isPresenting===!0,G=C!==null&&(z===null||q)&&C.begin(R,z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,z),w=Q.get(b,E.length),w.init(L),w.state.textureUnits=Ge.getTextureUnits(),E.push(w),pt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?st.setFromArrayCamera(L):Pe.setFromProjectionMatrix(pt,sn,L.reversedDepth),Mt=this.localClippingEnabled,at=j.init(this.clippingPlanes,Mt),T=de.get(b,p.length),T.init(),p.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&So(we,L,-1/0,R.sortObjects)}So(b,L,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ie,nt),jt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,jt&&Ee.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),at===!0&&j.beginShadows();let V=w.state.shadowsArray;if(le.render(V,b,L),at===!0&&j.endShadows(),(G&&C.hasRenderPass())===!1){let we=T.opaque,pe=T.transmissive;if(w.setupLights(),L.isArrayCamera){let Me=L.cameras;if(pe.length>0)for(let Le=0,ze=Me.length;Le<ze;Le++){let Je=Me[Le];hc(we,pe,b,Je)}jt&&Ee.render(b);for(let Le=0,ze=Me.length;Le<ze;Le++){let Je=Me[Le];cc(T,b,Je,Je.viewport)}}else pe.length>0&&hc(we,pe,b,L),jt&&Ee.render(b),cc(T,b,L)}z!==null&&W===0&&(Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z)),G&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),me.resetDefaultState(),k=-1,K=null,E.pop(),E.length>0?(w=E[E.length-1],Ge.setTextureUnits(w.state.textureUnits),at===!0&&j.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,F!==null&&F.renderEnd()};function So(b,L,q,G){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let we=L.isArrayCamera?st:Pe;if(!b.frustumCulled||b.intersectsFrustum(we)){G&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);let pe=ne.update(b),Me=b.material;Me.visible&&T.push(b,pe,Me,q,Ct.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let we=L.isArrayCamera?st:Pe;if(!b.frustumCulled||b.intersectsFrustum(we)){let pe=ne.update(b),Me=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ct.copy(pe.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(Me)){let Le=pe.groups;for(let ze=0,Je=Le.length;ze<Je;ze++){let Re=Le[ze],Ke=Me[Re.materialIndex];Ke&&Ke.visible&&T.push(b,pe,Ke,q,Ct.z,Re,L)}}else Me.visible&&T.push(b,pe,Me,q,Ct.z,null,L)}}}let fe=b.children;for(let we=0,pe=fe.length;we<pe;we++)So(fe[we],L,q,G)}function cc(b,L,q,G){let{opaque:V,transmissive:fe,transparent:we}=b;w.setupLightsView(q),at===!0&&j.setGlobalState(R.clippingPlanes,q),G&&ue.viewport(he.copy(G)),V.length>0&&or(V,L,q),fe.length>0&&or(fe,L,q),we.length>0&&or(we,L,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function hc(b,L,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Re=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Kt(1,1,{generateMipmaps:!0,type:Re?vn:Xt,minFilter:Si,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let fe=w.state.transmissionRenderTarget[G.id],we=G.viewport||he;fe.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Z),$=R.getClearAlpha(),$<1&&R.setClearColor(16777215,.5),R.clear(),jt&&Ee.render(q);let ze=R.toneMapping;R.toneMapping=Pn;let Je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),at===!0&&j.setGlobalState(R.clippingPlanes,G),or(b,q,G),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,yt=L.length;Ke<yt;Ke++){let lt=L[Ke],{object:ot,geometry:Pt,material:Te,group:Bt}=lt;if(Te.side===Qt&&ot.layers.test(G.layers)){let it=Te.side;Te.side=Wt,Te.needsUpdate=!0,uc(ot,q,G,Pt,Te,Bt),Te.side=it,Te.needsUpdate=!0,Re=!0}}Re===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,Me,Le),R.setClearColor(Z,$),Je!==void 0&&(G.viewport=Je),R.toneMapping=ze}function or(b,L,q){let G=L.isScene===!0?L.overrideMaterial:null;for(let V=0,fe=b.length;V<fe;V++){let we=b[V],{object:pe,geometry:Me,group:Le}=we,ze=we.material;ze.allowOverride===!0&&G!==null&&(ze=G),pe.layers.test(q.layers)&&uc(pe,L,q,Me,ze,Le)}}function uc(b,L,q,G,V,fe){F!==null&&V.isNodeMaterial&&F.setObject(b,V),b.onBeforeRender(R,L,q,G,V,fe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,L,q,G,b,fe),V.transparent===!0&&V.side===Qt&&V.forceSinglePass===!1?(V.side=Wt,V.needsUpdate=!0,R.renderBufferDirect(q,L,G,V,b,fe),V.side=ri,V.needsUpdate=!0,R.renderBufferDirect(q,L,G,V,b,fe),V.side=Qt):R.renderBufferDirect(q,L,G,V,b,fe),b.onAfterRender(R,L,q,G,V,fe)}function dc(b){let L=0;for(let q of b)q.texture!==null&&L++;return L}function ps(b,L,q){L.isScene!==!0&&(L=qt);let G=Ue.get(b),V=w.state.lights,fe=w.state.shadowsArray,we=V.state.version,pe=ee.getParameters(b,V.state,fe,L,q,w.state.lightProbeGridArray),Me=ee.getProgramCacheKey(pe),Le=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,ze),G.envMapRotation=G.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",qe),Le=new Map,G.programs=Le,G.programVariants=new Map);let Je=Le.get(Me);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===we)return pc(b,pe),Je}else pe.uniforms=ee.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,q,pe),b.onBeforeCompile(pe,R),Je=ee.acquireProgram(pe,Me),Le.set(Me,Je),G.uniforms=pe.uniforms;let Re=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=j.uniform),pc(b,pe),G.needsLights=ju(b),G.lightsStateVersion=we,G.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=dc(w.state.lightProbeGridArray),G.currentProgram=Je,G.uniformsList=null,Je}function Zu(b,L,q,G,V){let fe=Ue.get(b),we=fe.currentProgram.id+","+G+","+V,pe=fe.programVariants.get(we);return pe===void 0?(pe=ps(b,L,q),fe.programVariants.set(we,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=G,fe.toneMapping=V),pe}function fc(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=us.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function pc(b,L){let q=Ue.get(b);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Ju(b,L,q,G,V){L.isScene!==!0&&(L=qt),Ge.resetTextureUnits();let fe=L.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,pe=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qe.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=A.get(G.envMap||we,Me),ze=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,yt=!!q.morphAttributes.color,lt=Pn;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(lt=R.toneMapping);let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pt=ot!==void 0?ot.length:0,Te=Ue.get(G),Bt=w.state.lights;if(at===!0&&(Mt===!0||b!==K)){let ut=b===K&&G.id===k;j.setState(G,b,ut)}let it=!1,hi=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Bt.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Le||G.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==Je||Te.morphTargets!==Re||Te.morphNormals!==Ke||Te.morphColors!==yt||Te.morphTargetsCount!==Pt||Te.numLightProbeGrids!==dc(w.state.lightProbeGridArray)?it=!0:(Te.outputColorSpace!==pe||Te.toneMapping!==lt)&&(hi=!0):(it=!0,Te.__version=G.version);let Lt=Te.currentProgram;(it===!0||hi===!0)&&(Lt=hi===!0?Zu(G,L,V,pe,lt):ps(G,L,V),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Lt,Te));let lr=!1,$n=!1,ui=!1,et=Lt.getUniforms(),Rt=Te.uniforms;if(ue.useProgram(Lt.program)&&(lr=!0,$n=!0,ui=!0),G.id!==k&&(k=G.id,$n=!0),lr||K!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),et.setValue(N,"projectionMatrix",b.projectionMatrix),et.setValue(N,"viewMatrix",b.matrixWorldInverse);let wt=et.map.cameraPosition;wt!==void 0&&wt.setValue(N,on.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&et.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&et.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,$n=!0,ui=!0)}if(Te.needsLights&&(Bt.state.sunShadowMap.length>0&&et.setValue(N,"sunShadowMap",Bt.state.sunShadowMap,Ge),Bt.state.directionalShadowMap.length>0&&et.setValue(N,"directionalShadowMap",Bt.state.directionalShadowMap,Ge),Bt.state.spotShadowMap.length>0&&et.setValue(N,"spotShadowMap",Bt.state.spotShadowMap,Ge),Bt.state.pointShadowMap.length>0&&et.setValue(N,"pointShadowMap",Bt.state.pointShadowMap,Ge)),V.isSkinnedMesh){et.setOptional(N,V,"bindMatrix"),et.setOptional(N,V,"bindMatrixInverse");let ut=V.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),et.setValue(N,"boneTexture",ut.boneTexture,Ge))}V.isBatchedMesh&&(et.setOptional(N,V,"batchingTexture"),et.setValue(N,"batchingTexture",V._matricesTexture,Ge),et.setOptional(N,V,"batchingIdTexture"),et.setValue(N,"batchingIdTexture",V._indirectTexture,Ge),et.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&et.setValue(N,"batchingColorTexture",V._colorsTexture,Ge));let cn=q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&I.update(V,q,Lt),($n||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,et.setValue(N,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(Rt.envMapIntensity.value=L.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=Y0()),$n){if(et.setValue(N,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Qu(Rt,ui),fe&&G.fog===!0&&oe.refreshFogUniforms(Rt,fe),oe.refreshMaterialUniforms(Rt,G,ae,ce,w.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let ut=_,wt=0;for(let bn of w.state.lightProbeGridArray)bn.texture!==null&&(ut.textures[wt]=bn.texture,ut.min[wt]=bn.boundingBox.min,ut.max[wt]=bn.boundingBox.max,ut.resolution[wt]=bn.resolution,ut.intensity[wt]=bn.intensity,wt++);for(let bn in ut)ut[bn].length=wt;Rt.probesSH.value=ut.textures,Rt.probesMin.value=ut.min,Rt.probesMax.value=ut.max,Rt.probesResolution.value=ut.resolution,Rt.probesIntensity.value=ut.intensity}us.upload(N,fc(Te),Rt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(us.upload(N,fc(Te),Rt,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&et.setValue(N,"center",V.center),et.setValue(N,"modelViewMatrix",V.modelViewMatrix),et.setValue(N,"normalMatrix",V.normalMatrix),et.setValue(N,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let ut=G.uniformsGroups;for(let wt=0,bn=ut.length;wt<bn;wt++){let gc=ut[wt];xe.update(gc,Lt),xe.bind(gc,Lt)}}return Lt}function Qu(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function ju(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,L,q){let G=Ue.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=L,Ue.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let q=Ue.get(b);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,q=0){z=b,J=L,W=q;let G=null,V=!1,fe=!1;if(b){let pe=Ue.get(b);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),he.copy(b.viewport),ve.copy(b.scissor),ke=b.scissorTest,ue.viewport(he),ue.scissor(ve),ue.setScissorTest(ke),k=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(pe.__hasExternalTextures)Ge.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(pe.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}let Me=b.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Le=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?G=Le[L][q]:G=Le[L],V=!0):b.samples>0&&Ge.useMultisampledRTT(b)===!1?G=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[q]:G=Le,he.copy(b.viewport),ve.copy(b.scissor),ke=b.scissorTest}else he.copy(Se).multiplyScalar(ae).round(),ve.copy(Ae).multiplyScalar(ae).round(),ke=Ve;if(q!==0&&(G=P),ue.bindFramebuffer(N.FRAMEBUFFER,G)&&ue.drawBuffers(b,G),ue.viewport(he),ue.scissor(ve),ue.setScissorTest(ke),V){let pe=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,q)}else if(fe){let pe=L;for(let Me=0;Me<b.textures.length;Me++){let Le=Ue.get(b.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Le.__webglTexture,q,pe)}}else if(b!==null&&q!==0){let pe=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,q)}k=-1};function mc(b){let L=Ue.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=gt.textureFormatReadable(b.format),L.__typeReadable=gt.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,q,G,V,fe,we,pe=0){if(!(b&&b.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me){let Le=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Me);try{let ze=b.textures[pe],Je=ze.format,Re=ze.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ke=mc(ze);if(Ke.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-G&&q>=0&&q<=b.height-V&&N.readPixels(L,q,G,V,re.convert(Je),re.convert(Re),fe)}finally{ue.bindFramebuffer(N.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,L,q,G,V,fe,we,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me)if(L>=0&&L<=b.width-G&&q>=0&&q<=b.height-V){let Le=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Me);let ze=b.textures[pe],Je=ze.format,Re=ze.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ke=mc(ze);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(L,q,G,V,re.convert(Je),re.convert(Re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(N.READ_FRAMEBUFFER,Le);let lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kh(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(yt),N.deleteSync(lt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,q=0){let G=Math.pow(2,-q),V=Math.floor(b.image.width*G),fe=Math.floor(b.image.height*G),we=L!==null?L.x:0,pe=L!==null?L.y:0;Ge.setTexture2D(b,0),ue.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,we,pe,V,fe),ue.unbindTexture()},this.copyTextureToTexture=function(b,L,q=null,G=null,V=0,fe=0){let we,pe,Me,Le,ze,Je,Re,Ke,yt,lt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(q!==null)we=q.max.x-q.min.x,pe=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Le=q.min.x,ze=q.min.y,Je=q.isBox3?q.min.z:0;else{let et=Math.pow(2,-V);we=Math.floor(b.width*et),pe=Math.floor(b.height*et),b.isDataArrayTexture?Me=lt.depth:b.isData3DTexture?Me=Math.floor(lt.depth*et):Me=1,Le=0,ze=0,Je=0}G!==null?(Re=G.x,Ke=G.y,yt=G.z):(Re=0,Ke=0,yt=0);let ot=re.convert(L.format),Pt=re.convert(L.type),Te;L.isData3DTexture?(Ge.setTexture3D(L,0),Te=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Te=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Te=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Bt=ue.getParameter(N.UNPACK_ROW_LENGTH),it=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),hi=ue.getParameter(N.UNPACK_SKIP_PIXELS),Lt=ue.getParameter(N.UNPACK_SKIP_ROWS),lr=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),ue.pixelStorei(N.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let $n=b.isDataArrayTexture||b.isData3DTexture,ui=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let et=Ue.get(b),Rt=Ue.get(L),cn=Ue.get(et.__renderTarget),ut=Ue.get(Rt.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let wt=0;wt<Me;wt++)$n&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,V,Je+wt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,fe,yt+wt)),N.blitFramebuffer(Le,ze,Le+we,ze+pe,Re,Ke,Re+we,Ke+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Ue.has(b)){let et=Ue.get(b),Rt=Ue.get(L);ue.bindFramebuffer(N.READ_FRAMEBUFFER,U),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let cn=0;cn<Me;cn++)$n?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.__webglTexture,V,Je+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,et.__webglTexture,V),ui?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,fe,yt+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rt.__webglTexture,fe),V!==0?N.blitFramebuffer(Le,ze,Le+we,ze+pe,Re,Ke,Re+we,Ke+pe,N.COLOR_BUFFER_BIT,N.NEAREST):ui?N.copyTexSubImage3D(Te,fe,Re,Ke,yt+cn,Le,ze,we,pe):N.copyTexSubImage2D(Te,fe,Re,Ke,Le,ze,we,pe);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ui?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Te,fe,Re,Ke,yt,we,pe,Me,ot,Pt,lt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,fe,Re,Ke,yt,lt.width,lt.height,Me,ot,lt.data):N.texSubImage3D(Te,fe,Re,Ke,yt,we,pe,Me,ot,Pt,lt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,Re,Ke,we,pe,ot,Pt,lt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,Re,Ke,lt.width,lt.height,ot,lt.data):N.texSubImage2D(N.TEXTURE_2D,fe,Re,Ke,we,pe,ot,Pt,lt);ue.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,hi),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,lr),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Te),ue.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ge.setTextureCube(b,0):b.isData3DTexture?Ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ge.setTexture2DArray(b,0):Ge.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){J=0,W=0,z=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var tc=new Map;function Nu(i="solid",e="#2563eb"){let t=`${i}_${e}`;if(tc.has(t))return tc.get(t);let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");if(s.fillStyle=e,s.fillRect(0,0,256,256),i==="hawaiian"){let a=["#fde047","#38bdf8","#ffffff","#4ade80"];for(let o=0;o<28;o++){let c=o*67%240+8,l=o*93%240+8;s.fillStyle=a[o%a.length];for(let h=0;h<5;h++){let u=h/5*Math.PI*2;s.beginPath(),s.arc(c+Math.cos(u)*9,l+Math.sin(u)*9,6,0,Math.PI*2),s.fill()}s.fillStyle="#f97316",s.beginPath(),s.arc(c,l,4,0,Math.PI*2),s.fill()}}else if(i==="knit"){s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=3;for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)s.beginPath(),s.moveTo(o+16,a),s.lineTo(o+32,a+16),s.lineTo(o+16,a+32),s.lineTo(o,a+16),s.closePath(),s.stroke()}else i==="uniform"&&(s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=4,s.beginPath(),s.moveTo(128,0),s.lineTo(128,256),s.stroke());let r=new xn(n);return r.colorSpace=vt,r.userData.shared=!0,tc.set(t,r),r}function Fu(){let i=document.createElement("canvas");i.width=320,i.height=128;let e=i.getContext("2d"),t=new xn(i);t.colorSpace=vt;let n=new _i({map:t,transparent:!0,depthTest:!1}),s=new rs(n);return s.scale.set(1.15,.46,1),s.userData={canvas:i,ctx:e,tex:t,lastKey:""},s}function Ri(i,e,t,n="#38bdf8",s=null){let{canvas:r,ctx:a,tex:o}=i.userData,c=`${e}|${t}|${n}|${s!==null?Math.round(s*20):-1}`;if(i.userData.lastKey!==c){if(i.userData.lastKey=c,a.clearRect(0,0,r.width,r.height),!e){i.visible=!1;return}i.visible=!0,a.fillStyle="rgba(15, 23, 42, 0.9)",a.strokeStyle=n,a.lineWidth=6,a.beginPath(),a.roundRect(10,10,300,96,22),a.fill(),a.stroke(),a.fillStyle=n,a.beginPath(),a.moveTo(148,106),a.lineTo(172,106),a.lineTo(160,124),a.closePath(),a.fill(),a.fillStyle="#f8fafc",a.font="bold 28px -apple-system, BlinkMacSystemFont, sans-serif",a.textAlign="center",a.fillText(e.slice(0,14),160,50),t&&(a.fillStyle="#cbd5e1",a.font="20px -apple-system, BlinkMacSystemFont, sans-serif",a.fillText(t.slice(0,18),160,80)),s!==null&&(a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(28,88,264,10),a.fillStyle=s<.3?"#ef4444":n,a.fillRect(28,88,Math.max(0,Math.min(264,264*s)),10)),o.needsUpdate=!0}}function Uu(i,e="rgba(15,23,42,0.85)",t="#facc15"){let n=document.createElement("canvas");n.width=220,n.height=64;let s=n.getContext("2d");s.fillStyle=e,s.strokeStyle=t,s.lineWidth=4,s.beginPath(),s.roundRect(6,6,208,52,14),s.fill(),s.stroke(),s.fillStyle="#f8fafc",s.font="bold 26px -apple-system, BlinkMacSystemFont, sans-serif",s.textAlign="center",s.fillText(i,110,41);let r=new xn(n);r.colorSpace=vt;let a=new rs(new _i({map:r,transparent:!0}));return a.scale.set(.56,.16,1),a}function Ou(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#16383a",e.fillRect(0,0,256,256),e.fillStyle="#1c4749";for(let n=0;n<256;n+=16)for(let s=0;s<256;s+=16)(s+n)/16%2===0&&e.fillRect(s,n,8,8);e.fillStyle="rgba(248, 250, 252, 0.76)",e.fillRect(88,0,5,256),e.fillRect(163,0,5,256);let t=new xn(i);return t.wrapS=xi,t.wrapT=xi,t.repeat.set(1,5),t.colorSpace=vt,t}function Bu(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=new xn(i);return t.colorSpace=vt,{canvas:i,ctx:e,tex:t}}function zu(i,e){let{ctx:t,tex:n}=i;if(t.fillStyle="#090f1d",t.fillRect(0,0,512,256),!e.powerOn){t.fillStyle="#ef4444",t.font="bold 30px monospace",t.textAlign="center",t.fillText("NO POWER / CHECK BREAKER",256,134),n.needsUpdate=!0;return}t.save(),t.beginPath(),t.rect(14,16,224,224),t.clip(),t.translate(126,128),t.rotate(-e.rollDeg*Math.PI/180);let s=e.pitchDeg*4.5;t.fillStyle="#0284c7",t.fillRect(-200,-220+s,400,220),t.fillStyle="#92400e",t.fillRect(-200,s,400,220),t.strokeStyle="#ffffff",t.lineWidth=3,t.beginPath(),t.moveTo(-180,s),t.lineTo(180,s),t.stroke(),t.restore(),t.strokeStyle="#facc15",t.lineWidth=4,t.beginPath(),t.moveTo(94,128),t.lineTo(118,128),t.moveTo(134,128),t.lineTo(158,128),t.stroke(),t.strokeStyle="#334155",t.lineWidth=2,t.strokeRect(256,16,242,224),t.strokeStyle="#22c55e",t.setLineDash([8,6]),t.beginPath(),t.moveTo(377,26),t.lineTo(377,154),t.stroke(),t.setLineDash([]);let r=Math.max(-90,Math.min(90,e.headingOffsetKm*18));t.fillStyle=Math.abs(e.headingOffsetKm)>2.2?"#ef4444":"#38bdf8",t.beginPath(),t.moveTo(377+r,95),t.lineTo(366+r,118),t.lineTo(388+r,118),t.closePath(),t.fill(),t.fillStyle="#e2e8f0",t.font="bold 20px monospace",t.textAlign="left",t.fillText(`SPD ${Math.round(e.speedKmh)} km/h`,270,184),t.fillText(`ALT ${Math.round(e.altitudeM)} m`,270,210),t.fillStyle=e.autopilot?"#4ade80":"#facc15",t.fillText(`AP:${e.autopilot?"ON":"OFF"}  DST:${e.distanceRemainingKm.toFixed(1)}km`,270,234),n.needsUpdate=!0}function ku(){let i=document.createElement("canvas");i.width=768,i.height=72;let e=i.getContext("2d"),t=new xn(i);return t.colorSpace=vt,{canvas:i,ctx:e,tex:t,lastKey:""}}function Hu(i,e,t){let n=t.some(u=>u.kind.includes("fire")),r=[{label:"STALL",on:e.warning==="STALL",color:"#ef4444"},{label:"FIRE",on:n,color:"#ef4444"},{label:"GEAR",on:e.gearDown,color:"#22c55e"},{label:"AUTO",on:e.autopilot,color:"#38bdf8"},{label:"BELTS",on:e.seatbeltSign,color:"#facc15"},{label:"FLAPS",on:e.flapsDown,color:"#facc15"},{label:"BRAKE",on:e.braking,color:"#f97316"},{label:"POWER",on:e.powerOn,color:"#22c55e"},{label:"DOOR",on:e.doorOpen,color:"#ef4444"}],a=r.map(u=>u.on?"1":"0").join("");if(i.lastKey===a)return;i.lastKey=a;let{ctx:o,tex:c}=i;o.fillStyle="#0b1220",o.fillRect(0,0,768,72);let l=78,h=6;r.forEach((u,d)=>{let f=10+d*(l+h);o.fillStyle=u.on?u.color:"#1e293b",o.beginPath(),o.roundRect(f,12,l,48,8),o.fill(),o.fillStyle=u.on?"#090f1d":"#475569",o.font="bold 17px monospace",o.textAlign="center",o.fillText(u.label,f+l/2,42)}),c.needsUpdate=!0}function nc(i,e){let t=document.createElement("canvas");t.width=160,t.height=160;let n=t.getContext("2d"),s=new xn(t);return s.colorSpace=vt,{canvas:t,ctx:n,tex:s,title:i,maxVal:e,lastVal:-999}}function ic(i,e){let t=Math.round(e);if(Math.abs(t-i.lastVal)<2)return;i.lastVal=t;let{ctx:n,tex:s,title:r,maxVal:a}=i;n.clearRect(0,0,160,160),n.fillStyle="#0f172a",n.beginPath(),n.arc(80,80,74,0,Math.PI*2),n.fill(),n.strokeStyle="#facc15",n.lineWidth=6,n.stroke();let o=(h,u,d)=>{n.strokeStyle=d,n.lineWidth=10,n.beginPath(),n.arc(80,80,56,h,u),n.stroke()};o(Math.PI*.75,Math.PI*1.45,"#22c55e"),o(Math.PI*1.45,Math.PI*1.9,"#facc15"),o(Math.PI*1.9,Math.PI*2.25,"#ef4444"),n.fillStyle="#cbd5e1",n.font="bold 16px monospace",n.textAlign="center",n.fillText(r,80,56),n.fillStyle="#f8fafc",n.font="bold 20px monospace",n.fillText(String(t),80,128);let c=Math.max(0,Math.min(1,e/a)),l=Math.PI*.75+c*Math.PI*1.5;n.strokeStyle="#f97316",n.lineWidth=5,n.beginPath(),n.moveTo(80,80),n.lineTo(80+Math.cos(l)*52,80+Math.sin(l)*52),n.stroke(),n.fillStyle="#f8fafc",n.beginPath(),n.arc(80,80,7,0,Math.PI*2),n.fill(),s.needsUpdate=!0}function Ci(i,e="#ffffff"){let t=new Ye,n=new ge({color:e,roughness:.42,metalness:.12}),s=new ge({color:"#f8fafc",roughness:.48}),r=new ge({color:"#fef3c7",roughness:.55}),a=new ge({color:"#1e293b",roughness:.38,metalness:.3}),o=new ge({color:"#cbd5e1",roughness:.22,metalness:.78}),c=new ge({color:"#b45309",roughness:.72}),l=new ge({color:"#f59e0b",roughness:.28,metalness:.65});if(i==="coffee"){let h=new O(new De(.068,.048,.16,16),r);h.position.y=.085;let u=new O(new De(.066,.058,.065,16),n);u.position.y=.085;let d=new O(new Zt(.068,.009,8,18),s);d.rotation.x=Math.PI/2,d.position.y=.165;let f=new O(new De(.072,.074,.022,16),a);f.position.y=.175,t.add(h,u,d,f)}else if(i==="soda"){let h=new O(new De(.048,.048,.145,16),n);h.position.y=.078;let u=new O(new De(.0495,.0495,.036,16),s);u.position.y=.08;let d=new O(new De(.042,.048,.018,16),o);d.position.y=.156;let f=new O(new De(.048,.042,.014,16),o);f.position.y=.007,t.add(h,u,d,f)}else if(i==="frozen_meal"||i==="hot_meal"){let h=i==="hot_meal",u=new O(new be(.32,.045,.22),a);u.position.y=.025;let d=new O(new be(.28,.025,.18),new ge({color:h?"#fbbf24":"#93c5fd",roughness:.35,metalness:h?.2:.4,emissive:h?"#ea580c":"#000000",emissiveIntensity:h?.28:0}));d.position.y=.05;let f=new O(new be(.11,.035,.09),new ge({color:h?"#9a3412":"#60a5fa",roughness:.6}));f.position.set(-.06,.072,0);let x=new O(new _n(.038,0),new ge({color:"#16a34a",roughness:.7}));x.position.set(.07,.075,-.03);let S=new O(new _t(.036,10,8),new ge({color:"#f59e0b",roughness:.65}));S.scale.set(1.1,.7,1),S.position.set(.07,.072,.045),t.add(u,d,f,x,S)}else if(i==="pillow"){let h=new O(new _t(.18,16,12),n);h.scale.set(1.15,.45,.9),h.position.y=.085;let u=new O(new Zt(.17,.012,8,20),s);u.rotation.x=Math.PI/2,u.scale.set(1.12,.88,1),u.position.y=.085,t.add(h,u)}else if(i==="extinguisher"){let h=new O(new De(.09,.09,.36,18),n);h.position.y=.19;let u=new O(new _t(.09,16,10),n);u.position.y=.37;let d=new O(new De(.092,.092,.1,18),s);d.position.y=.22;let f=new O(new De(.03,.035,.07,10),o);f.position.y=.46;let x=new O(new be(.12,.02,.035),a);x.position.set(-.05,.49,0),x.rotation.z=.22;let S=new O(new It(.048,.14,12),a);S.position.set(.11,.41,0),S.rotation.z=-1.1;let g=new O(new De(.024,.024,.02,12),l);g.rotation.x=Math.PI/2,g.position.set(0,.45,.045),t.add(h,u,d,f,x,S,g)}else if(i==="mop"){let h=new O(new De(.02,.02,.88,12),c);h.position.y=.48;let u=new O(new De(.024,.024,.14,12),n);u.position.y=.86;let d=new O(new be(.18,.05,.07),o);d.position.y=.09,t.add(h,u,d);let f=new ge({color:"#38bdf8",roughness:.85});for(let x=-3;x<=3;x++){let S=new O(new Vt(.026,.08,5,8),f);S.position.set(x*.036,.04,x%2*.035),S.rotation.z=x*.12,t.add(S)}}else if(i==="ice_hammer"){let h=new O(new De(.022,.025,.42,12),c);h.position.y=.21;let u=new O(new De(.028,.028,.14,12),n);u.position.y=.08;let d=new O(new be(.08,.07,.07),o);d.position.y=.41;let f=new O(new It(.035,.16,8),o);f.rotation.z=-Math.PI/2-.18,f.position.set(.1,.4,0);let x=new O(new be(.09,.06,.06),o);x.position.set(-.08,.41,0),t.add(h,u,d,f,x)}else if(i==="duct_tape"){let h=new O(new Zt(.095,.04,14,24),o);h.rotation.x=Math.PI/2,h.position.y=.045;let u=new O(new De(.058,.058,.075,18,1,!0),c);u.position.y=.045,t.add(h,u)}else if(i==="cork_blaster"){let h=new O(new De(.042,.052,.34,14),l);h.rotation.x=Math.PI/2,h.position.set(0,.17,-.06);let u=new O(new be(.055,.15,.075),c);u.position.set(0,.075,.04),u.rotation.x=.2;let d=new O(new De(.038,.03,.07,12),c);d.rotation.x=Math.PI/2,d.position.set(0,.17,-.25),t.add(h,u,d)}else if(i==="megaphone"){let h=new O(new It(.14,.3,18,1,!0),n);h.rotation.x=-Math.PI/2,h.position.set(0,.17,-.06);let u=new O(new Zt(.14,.015,8,20),s);u.position.set(0,.17,-.21);let d=new O(new De(.05,.05,.12,12),a);d.rotation.x=Math.PI/2,d.position.set(0,.17,.1);let f=new O(new be(.045,.14,.055),a);f.position.set(0,.07,.08),f.rotation.x=.2,t.add(h,u,d,f)}else{let h=new O(new be(.18,.18,.18),n);h.position.y=.09,t.add(h)}return t}function Gu(i,e,t){if(!(!i||e.has(i))&&(e.add(i),!i.userData?.shared)){for(let n of Object.values(i))n&&typeof n=="object"&&n.isTexture&&!t.has(n)&&(t.add(n),n.userData?.shared||n.dispose());i.dispose()}}function Ii(i,e={geoms:new Set,mats:new Set,texs:new Set}){if(!i)return;let{geoms:t,mats:n,texs:s}=e;i.traverse(r=>{if(!r.isSprite&&r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.userData?.shared||r.geometry.dispose()),r.material)if(Array.isArray(r.material))for(let a of r.material)Gu(a,n,s);else Gu(r.material,n,s)})}function fo(i){if(!i)return;let e={geoms:new Set,mats:new Set,texs:new Set};for(;i.children.length>0;){let t=i.children[i.children.length-1];i.remove(t),Ii(t,e)}}var po=["#f97316","#22c55e","#7c3aed","#0ea5e9","#ec4899","#eab308"];function K0(i,e,t){let n=new ge({color:"#0f172a",roughness:.32}),s=new ge({color:"#1d7874",roughness:.42}),r=new ge({color:"#fef3c7",roughness:.45}),a=new ge({color:"#facc15",roughness:.25,metalness:.78}),o=new ge({color:"#f97316",roughness:.38});if(e==="captain"||t){let c=new O(new De(.27,.215,.17,22),s);c.position.set(0,.29,-.01),c.rotation.x=-.08;let l=new O(new De(.222,.222,.045,22),r);l.position.set(0,.215,0);let h=new O(new De(.25,.26,.024,18,1,!1,-.9,1.8),n);h.position.set(0,.195,.11),h.rotation.x=.16;let u=new O(new De(.052,.052,.022,16),o);u.rotation.x=Math.PI/2,u.position.set(0,.295,.235);let d=new O(new be(.11,.025,.018),a);d.position.set(-.08,.295,.23),d.rotation.z=.18;let f=d.clone();f.position.x=.08,f.rotation.z=-.18,i.add(c,l,h,u,d,f);return}if(e==="glasses"){for(let l of[-.095,.095]){let h=new O(new Zt(.082,.012,8,20),n);h.position.set(l,.04,.265),i.add(h)}let c=new O(new be(.05,.014,.014),n);c.position.set(0,.04,.265),i.add(c)}else if(e==="shades"){for(let l of[-.095,.095]){let h=new O(new be(.15,.095,.03),n);h.position.set(l,.04,.27),i.add(h)}let c=new O(new be(.32,.02,.025),a);c.position.set(0,.08,.27),i.add(c)}else if(e==="tinfoil"){let c=new ge({color:"#e2e8f0",roughness:.16,metalness:.92}),l=new O(new It(.22,.36,9),c);l.position.set(0,.34,0);let h=new O(new Zt(.22,.028,7,14),c);h.rotation.x=Math.PI/2,h.position.set(0,.18,0);let u=new O(new De(.008,.008,.14,6),c);u.position.set(0,.54,0),i.add(l,h,u)}else if(e==="fedora"){let c=new O(new De(.32,.32,.026,20),n);c.position.set(0,.2,0);let l=new O(new De(.17,.21,.16,16),n);l.position.set(0,.28,0);let h=new O(new De(.2,.205,.036,16),new ge({color:"#dc2626"}));h.position.set(0,.225,0),i.add(c,l,h)}else if(e==="cap"){let c=new ge({color:"#a855f7",roughness:.48}),l=new O(new _t(.245,18,12,0,Math.PI*2,0,Math.PI/2),c);l.position.set(0,.12,0);let h=new O(new be(.28,.028,.2),c);h.position.set(0,.13,.22),h.rotation.x=.14,i.add(l,h)}else if(e==="headband"){let c=new O(new Zt(.245,.032,8,22),new ge({color:"#ef4444",roughness:.65}));c.rotation.x=Math.PI/2,c.position.set(0,.15,0),i.add(c)}}function sc({shirt:i="#1d7874",skin:e=null,hair:t="#1e293b",accessory:n=null,archetype:s=null,isCrew:r=!1,colourIndex:a=0,bulky:o=!1}){let c=new Ye,l=new Ye;c.add(l);let h=r?po[a%po.length]:e||po[(a+2)%po.length],u=new ge({color:h,roughness:.45,metalness:.04}),d=new ge({color:"#f8fafc",roughness:.48}),f=new ge({color:"#ea580c",roughness:.42}),x=new ge({color:"#facc15",roughness:.28,metalness:.72}),S=new ge({color:"#0f172a",roughness:.35}),g=new ge({color:"#1e293b",roughness:.7}),m=r?"uniform":"solid";s==="sunburnt_tourist"?m="hawaiian":s==="nervous_flyer"&&(m="knit");let M=r?"#1d7874":i,y=new ge({map:Nu(m,M),roughness:.56}),_=o?.265:.23,T=new O(new Vt(_,.72,14,24),u);T.position.y=.96,T.castShadow=!0,l.add(T);let w=new O(new De(_*1.03,_*1.01,.48,22),y);w.position.y=.68,l.add(w);let p=new O(new be(.13,.09,.04),d);p.position.set(-.075,.91,_*.95),p.rotation.z=-.45;let E=p.clone();if(E.position.x=.075,E.rotation.z=.45,l.add(p,E),r||s==="air_marshal"){let Se=new O(new be(.065,.26,.032),f);Se.position.set(0,.77,_*1.01);let Ae=new O(new ti(.042,0),f);Ae.position.set(0,.9,_*1.02),l.add(Se,Ae);for(let Ve of[-1,1]){let Pe=new O(new be(.12,.028,.07),x);Pe.position.set(Ve*(_*.95),.93,0),Pe.rotation.z=-Ve*.22,l.add(Pe)}}let C=new Ye;C.position.set(0,1.24,0),l.add(C);let R=new ge({color:"#ffffff",roughness:.18}),D=new ge({color:"#0f172a",roughness:.12,metalness:.1}),F=new ge({color:h,roughness:.45}),P=new ge({color:t,roughness:.7}),U=Se=>{let Ae=new Ye;Ae.position.set(Se*.095,.04,_*.86);let Ve=new O(new _t(.088,18,16),R),Pe=new O(new _t(.036,12,12),D);Pe.position.set(0,0,.072);let st=new O(new _t(.013,8,8),new ht({color:"#ffffff"}));st.position.set(.014,.018,.098);let at=new O(new _t(.093,16,12,0,Math.PI*2,0,Math.PI*.52),F);at.rotation.x=-.75;let Mt=new O(new Vt(.018,.085,5,8),P);return Mt.rotation.z=Math.PI/2,Mt.position.set(0,.115,.02),Ae.add(Ve,Pe,st,at,Mt),C.add(Ae),{eyePivot:Ae,pupil:Pe,lid:at,brow:Mt}},X=U(-1),J=U(1),W=new Ye;W.position.set(0,-.11,_*.96);let z=new O(new _t(.055,14,12),new ge({color:"#7f1d1d",roughness:.7}));z.scale.set(1.25,.65,.45);let k=new O(new _t(.034,10,8),new ge({color:"#fb7185",roughness:.5}));if(k.position.set(0,-.02,.012),W.add(z,k),C.add(W),s==="shifty_character"||r&&a===2)for(let Se of[-1,1]){let Ae=new O(new Vt(.022,.075,5,8),S);Ae.rotation.z=Se*1.15,Ae.position.set(Se*.055,-.055,_*1.02),C.add(Ae)}K0(C,n,r);let K=Se=>{let Ae=new Ye;Ae.position.set(Se*(_+.04),.88,0);let Ve=new O(new De(.068,.062,.14,12),y);Ve.position.y=-.06;let Pe=new O(new Vt(.052,.24,8,12),u);Pe.position.y=-.22;let st=new O(new _t(.072,12,10),u);return st.position.y=-.38,Ae.add(Ve,Pe,st),l.add(Ae),Ae},he=K(-1),ve=K(1),ke=Se=>{let Ae=new Ye;Ae.position.set(Se*.11,.42,0);let Ve=new O(new Vt(.072,.2,6,10),g);Ve.position.y=-.15;let Pe=new O(new be(.12,.09,.21),S);return Pe.position.set(0,-.34,.045),Ae.add(Ve,Pe),l.add(Ae),Ae},Z=ke(-1),$=ke(1),te=new Ye,ce=new ge({color:"#cbd5e1",roughness:.2,metalness:.82});for(let Se of[.64,.78,.92]){let Ae=new O(new Zt(_+.035,.026,8,22),ce);Ae.rotation.x=Math.PI/2,Ae.position.y=Se,te.add(Ae)}te.visible=!1,l.add(te);let ae=new O(new be(_*2.2,.055,.06),new ge({color:"#facc15",roughness:.4}));ae.position.set(0,.62,_*.88),ae.visible=!1,l.add(ae);let Ie=new Ye;Ie.position.set(0,.82,.42),l.add(Ie);let nt=Fu();return nt.position.set(0,2.02,0),c.add(nt),{root:c,bodyGroup:l,headGroup:C,leftEye:X,rightEye:J,mouthGroup:W,leftArm:he,rightArm:ve,leftLeg:Z,rightLeg:$,tapeGroup:te,beltMesh:ae,heldMount:Ie,bubble:nt,blinkPhase:Math.random()*5,currentHeldKind:null}}function Vu(i,e,t){let n=(t+i.blinkPhase)%3.8>3.65;if(e==="panic")i.leftEye.lid.rotation.x=-1.2,i.rightEye.lid.rotation.x=-1.2,i.leftEye.pupil.scale.setScalar(.65),i.rightEye.pupil.scale.setScalar(.65),i.leftEye.brow.rotation.z=Math.PI/2+.35,i.rightEye.brow.rotation.z=Math.PI/2-.35,i.mouthGroup.scale.set(1.3,1.9+Math.sin(t*24)*.25,1);else if(e==="angry")i.leftEye.lid.rotation.x=-.35,i.rightEye.lid.rotation.x=-.35,i.leftEye.pupil.scale.setScalar(.95),i.rightEye.pupil.scale.setScalar(.95),i.leftEye.brow.rotation.z=Math.PI/2-.42,i.rightEye.brow.rotation.z=Math.PI/2+.42,i.mouthGroup.scale.set(1.2,.5,1);else if(e==="sick")i.leftEye.lid.rotation.x=-.2,i.rightEye.lid.rotation.x=-.2,i.leftEye.pupil.position.x=Math.sin(t*8)*.025,i.rightEye.pupil.position.x=-Math.sin(t*8)*.025,i.mouthGroup.scale.set(.8,1.2,1);else{let s=n?.35:e==="waiting"?-.45:-.82;i.leftEye.lid.rotation.x=s,i.rightEye.lid.rotation.x=s,i.leftEye.pupil.scale.setScalar(1),i.rightEye.pupil.scale.setScalar(1),i.leftEye.pupil.position.x=0,i.rightEye.pupil.position.x=0,i.leftEye.brow.rotation.z=Math.PI/2,i.rightEye.brow.rotation.z=Math.PI/2,i.mouthGroup.scale.set(e==="thrilled"?1.35:.95,e==="thrilled"?1.25:.65,1)}}function Wu(i,e,t){if(e.lost){i.root.visible=!1;return}i.root.visible=!0;let n=e.wandering?0:-.22;if(i.root.position.set(e.x,n+e.bounceY,e.z),i.root.rotation.y=e.wandering?Math.atan2(e.aisleX-e.x,1):Math.PI,i.bodyGroup.scale.y=1+Math.sin(t*2.8+i.blinkPhase)*.018,Vu(i,e.expression||"happy",t),i.tapeGroup.visible=!!e.taped,i.beltMesh.visible=!!(e.buckled&&!e.wandering&&!e.taped),e.slapStunTimer>0?(i.headGroup.rotation.z=Math.sin(t*38)*.45,i.headGroup.rotation.y=Math.cos(t*30)*.55):(i.headGroup.rotation.z=Math.sin(t*1.4+i.blinkPhase)*.04,i.headGroup.rotation.y=Math.sin(t*1.5+e.seatX)*.16),e.bounceY>.08||e.expression==="panic")i.leftArm.rotation.x=-2.55+Math.sin(t*19)*.52,i.rightArm.rotation.x=-2.55-Math.sin(t*19)*.52;else if(e.wandering){let s=Math.sin(t*9.5);i.leftArm.rotation.x=s*.72,i.rightArm.rotation.x=-s*.72,i.leftLeg.rotation.x=-s*.62,i.rightLeg.rotation.x=s*.62}else i.leftArm.rotation.x=-.52,i.rightArm.rotation.x=-.52,i.leftLeg.rotation.x=-1.25,i.rightLeg.rotation.x=-1.25;if(e.bubbleText)Ri(i.bubble,e.bubbleText,`${e.seatLabel} ${e.name}`,"#f43f5e",null);else if(e.need){let s=Math.max(0,e.need.timer/e.need.maxTimer);Ri(i.bubble,`${e.need.icon} ${e.need.label}`,`${e.seatLabel} ${e.name} (+$${e.need.reward})`,"#38bdf8",s)}else e.stolenCash>0?Ri(i.bubble,`\u{1F4B0} \u5077\u4E86 $${e.stolenCash}!`,"\u6309 [R] \u6247\u5DF4\u638C\u8FFD\u56DE","#f59e0b",null):!e.buckled&&!e.taped?Ri(i.bubble,"\u{1F513} \u672A\u7CFB\u5B89\u5168\u5E26",`${e.seatLabel} \u6309 [E] \u6263\u7D27`,"#facc15",null):Ri(i.bubble,"","","#38bdf8",null)}function Xu(i,e,t,n){if(i.root.visible=e.connected&&!e.overboard,!i.root.visible)return;i.root.position.set(e.x,e.y+(e.crouching?-.25:0),e.z),i.root.rotation.y=e.yaw+Math.PI,i.bodyGroup.scale.y=1+Math.sin(n*3+i.blinkPhase)*.018,Vu(i,e.slapStunTimer>0?"panic":"happy",n);let s=e.moving?Math.sin(n*12)*.68:0;i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,e.held?(i.leftArm.rotation.x=-1.2,i.rightArm.rotation.x=-1.2):(i.leftArm.rotation.x=-s*.8,i.rightArm.rotation.x=s*.8),e.slapStunTimer>0?i.headGroup.rotation.z=Math.sin(n*36)*.45:i.headGroup.rotation.z=0;let r=t?t.kind:null;i.currentHeldKind!==r&&(i.currentHeldKind=r,fo(i.heldMount),t&&i.heldMount.add(Ci(t.kind,t.color))),Ri(i.bubble,e.name,e.isBot?"AI \u526F\u4E58\u961F\u53CB":"\u673A\u7EC4\u961F\u53CB","#22c55e",null)}var mo=class{constructor(e){this.group=new Ye,e.add(this.group),this.itemMount=new Ye,this.itemMount.position.set(.32,-.28,-.52),this.group.add(this.itemMount);let t=new ge({color:"#38bdf8",roughness:.4}),n=new ge({color:"#1d7874",roughness:.5});this.holdHand=new Ye;let s=new O(new _t(.068,12,10),t),r=new O(new Vt(.048,.24,6,10),t);r.position.set(.05,-.16,.08),r.rotation.set(.45,0,-.25);let a=new O(new De(.058,.064,.12,10),n);a.position.set(.08,-.26,.15),a.rotation.set(.45,0,-.25),this.holdHand.add(s,r,a),this.holdHand.position.set(.04,-.06,.05),this.holdHand.visible=!1,this.itemMount.add(this.holdHand),this.itemSlot=new Ye,this.itemMount.add(this.itemSlot);let o=new ge({color:"#38bdf8",roughness:.4});this.slapHand=new Ye;let c=new O(new be(.14,.16,.045),o),l=new O(new De(.055,.06,.14,10),n);l.position.y=-.14,this.slapHand.add(c,l),this.slapHand.position.set(.45,-.35,-.46),this.slapHand.visible=!1,this.group.add(this.slapHand),this.currentKind=null,this.slapAnim=0,this.useAnim=0,this.equipAnim=0,this.smoothX=.32,this.smoothY=-.28,this.smoothZ=-.52}triggerSlap(){this.slapAnim=1}triggerUse(){this.useAnim=1}update(e,t,n,s,r,a){if(this.group.visible=!s,s)return;let o=e?e.kind:null;if(o!==this.currentKind)if(this.currentKind=o,fo(this.itemSlot),e){let M=Ci(e.kind,e.color);M.scale.setScalar(1.06),this.itemSlot.add(M),this.holdHand.visible=!0,this.equipAnim=1}else this.holdHand.visible=!1;this.equipAnim>0&&(this.equipAnim=Math.max(0,this.equipAnim-r*4.8));let c=-Math.pow(this.equipAnim,2)*.36,l=Math.pow(this.equipAnim,2)*.75,h=t?Math.cos(a*9.5)*.02:0,u=t?Math.abs(Math.sin(a*9.5))*.022:Math.sin(a*2.2)*.005;this.useAnim>0&&(this.useAnim=Math.max(0,this.useAnim-r*4.6));let d=Math.sin(this.useAnim*Math.PI)*-.15,f=n*.19,x=.32+h,S=-.28+u+c+n*.06,g=-.52+d+f,m=Math.min(1,r*16);if(this.smoothX+=(x-this.smoothX)*m,this.smoothY+=(S-this.smoothY)*m,this.smoothZ+=(g-this.smoothZ)*m,this.itemMount.position.set(this.smoothX,this.smoothY,this.smoothZ),this.itemMount.rotation.set(n*.55-this.useAnim*.32-l,.24+h*.8,-h*1.1),this.slapAnim>0){this.slapAnim=Math.max(0,this.slapAnim-r*4.2),this.slapHand.visible=!0;let M=1-this.slapAnim;this.slapHand.position.set(.45-Math.sin(M*Math.PI)*.85,-.16,-.48),this.slapHand.rotation.set(.15,-.5+M*1.4,.4-M*.9)}else this.slapHand.visible=!1}};var qu={sunny:{sky:6333946,fog:9684477,sun:16776171,ambient:.72},sunset:{sky:16347926,fog:16628340,sun:16707722,ambient:.65},storm:{sky:3359061,fog:4674921,sun:13358561,ambient:.48},arctic:{sky:9741240,fog:13358561,sun:14742270,ambient:.68},night_storm:{sky:988970,fog:1976635,sun:6583435,ambient:.36}},go=class{constructor(e){this.scene=e,this.worldPivot=new Ye,e.add(this.worldPivot),this.clouds=[],this.mountains=[],this.currentTheme=null,this.lowQuality=!1,this._buildClouds(),this._buildMountains(),this._buildRunway(),this._buildSkyHazardMeshes()}setLowQuality(e){this.lowQuality=!!e;for(let t of this.clouds)t.visible=!this.lowQuality;for(let t of this.mountains)this.lowQuality&&(t.visible=!1)}_buildClouds(){let e=new ge({color:16777215,roughness:.95});for(let t=0;t<36;t++){let n=new Ye,s=new O(new _n(3.5+t%4,1),e),r=new O(new _n(2.6,1),e);r.position.set(2.8,-.6,.5);let a=new O(new _n(2.4,1),e);a.position.set(-2.6,-.4,-.4),n.add(s,r,a);let c=(t%2===0?-1:1)*(12+t*17%65),l=-8+t*13%34,h=-260+t*15;n.position.set(c,l,h),this.worldPivot.add(n),this.clouds.push(n)}}_buildMountains(){let e=new ge({color:4674921,roughness:.9}),t=new ge({color:16317180,roughness:.8});for(let n=0;n<16;n++){let s=new Ye,r=34+n%5*14,a=new O(new It(24,r,7),e);a.position.y=r/2;let o=new O(new It(8.5,r*.34,7),t);o.position.y=r*.84,s.add(a,o);let c=n%2===0?-1:1;s.position.set(c*(35+n%4*26),-62,-280+n*32),this.worldPivot.add(s),this.mountains.push(s)}}_buildRunway(){this.runwayGroup=new Ye;let e=new O(new rn(520,560),new ge({color:4153874,roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.25,-110),this.runwayGroup.add(e);let t=new O(new be(24,.25,240),new ge({color:1976635,roughness:.85}));t.position.set(0,-2.1,-110),this.runwayGroup.add(t);let n=new ht({color:16317180});for(let u=-9;u<=9;u+=3){let d=new O(new be(1.4,.09,7.5),n);d.position.set(u,-1.94,-4),this.runwayGroup.add(d)}let s=new O(new rn(21,150),new ht({color:2278750,transparent:!0,opacity:.32}));s.rotation.x=-Math.PI/2,s.position.set(0,-1.93,-108),this.runwayGroup.add(s);let r=new O(new rn(22,34),new ht({color:15680580,transparent:!0,opacity:.48}));r.rotation.x=-Math.PI/2,r.position.set(0,-1.93,-203),this.runwayGroup.add(r);let a=new ge({color:15680580,roughness:.45}),o=new ge({color:16317180,roughness:.45});for(let u=0;u<8;u++){let d=new O(new be(3,2.2,1.4),u%2===0?a:o);d.position.set(-10.5+u*3,-.9,-221),this.runwayGroup.add(d)}let c=new ht({color:16436245}),l=new ht({color:4906624}),h=new ht({color:15680580});for(let u=-216;u<=0;u+=14){let d=new O(new be(.9,.08,6.5),n);d.position.set(0,-1.92,u),this.runwayGroup.add(d);let f=u<-185?h:u<-30?l:c;for(let x of[-11.5,11.5]){let S=new O(new _t(.48,8,8),f);S.position.set(x,-1.65,u),this.runwayGroup.add(S)}}this.worldPivot.add(this.runwayGroup)}_buildSkyHazardMeshes(){this.balloon=new Ye;let e=new O(new _t(3.4,16,14),new ge({color:15680580,roughness:.5})),t=new O(new be(1.4,1.1,1.4),new ge({color:9584654}));t.position.y=-4.6,this.balloon.add(e,t),this.balloon.visible=!1,this.worldPivot.add(this.balloon),this.birds=new Ye;let n=new ge({color:988970});for(let s=0;s<8;s++){let r=new O(new It(.35,1.2,5),n);r.rotation.x=Math.PI/2,r.position.set((s-3.5)*1.4,Math.sin(s)*1.2,s%3*1.5),this.birds.add(r)}this.birds.visible=!1,this.worldPivot.add(this.birds)}applyTheme(e,t,n){if(this.currentTheme===e)return;this.currentTheme=e;let s=qu[e]||qu.sunny;this.scene.background=new Xe(s.sky),this.scene.fog=new Ls(s.fog,e.includes("storm")?.0085:.0042),t&&(t.intensity=s.ambient),n&&n.color.setHex(s.sun)}update(e,t){let n=e.flight,s=n.speedKmh/3.6*.65;if(this.worldPivot.rotation.z=wi.degToRad(-n.rollDeg*.65),this.worldPivot.rotation.x=wi.degToRad(-n.pitchDeg*.65),!this.lowQuality)for(let a of this.clouds)a.position.z+=Math.max(3,s)*t,a.position.z>60&&(a.position.z=-260);let r=!this.lowQuality&&(e.route?.mountainHeightM||0)>0;for(let a of this.mountains)a.visible=r&&n.altitudeM>80,a.visible&&(a.position.z+=Math.max(5,s*.7)*t,a.position.y=-20-n.altitudeM*.035,a.position.z>80&&(a.position.z=-290));if(e.phase==="boarding"||e.phase==="takeoff")this.runwayGroup.visible=!0,this.runwayGroup.position.set(0,-n.altitudeM*.2,20+n.elapsedSec*s%28);else if(e.phase==="rollout"){this.runwayGroup.visible=!0;let o=n.runwayPosM/Math.max(1,n.runwayLengthM)*220,c=-n.headingOffsetKm*9;this.runwayGroup.position.set(c,0,o)}else if(e.phase==="approach"||n.distanceRemainingKm<=9){this.runwayGroup.visible=!0;let a=-n.distanceRemainingKm*28,o=-n.headingOffsetKm*12;this.runwayGroup.position.set(o,-n.altitudeM*.09,a)}else this.runwayGroup.visible=!1;if(n.skyHazard){let o=-130+(1-n.skyHazard.timer/n.skyHazard.maxTimer)*125;this.birds.visible=n.skyHazard.kind==="BIRDS",this.balloon.visible=n.skyHazard.kind==="BALLOON",this.birds.position.set(0,1.5,o),this.balloon.position.set(2.5,2,o)}else this.birds.visible=!1,this.balloon.visible=!1}};var xo=class{constructor(e,t=140){this.particles=[];let n=new _n(.08,0);for(let s=0;s<t;s++){let r=new ht({color:16777215,transparent:!0,opacity:.9}),a=new O(n,r);a.visible=!1,e.add(a),this.particles.push({mesh:a,active:!1,vx:0,vy:0,vz:0,life:0,maxLife:1,gravity:0})}}spawnBurst(e,t,n,s,r=12,a=2.4,o=5){let c=0;for(let l of this.particles){if(l.active)continue;l.active=!0,l.mesh.visible=!0,l.mesh.position.set(e,t,n),l.mesh.material.color.setHex(s),l.mesh.material.opacity=.95,l.mesh.scale.setScalar(.6+Math.random()*.9);let h=Math.random()*Math.PI*2,u=(.35+Math.random()*.65)*a;if(l.vx=Math.cos(h)*u,l.vy=(.4+Math.random()*.9)*a,l.vz=Math.sin(h)*u,l.life=0,l.maxLife=.45+Math.random()*.45,l.gravity=o,++c>=r)break}}update(e){for(let t of this.particles)if(t.active){if(t.life+=e,t.life>=t.maxLife){t.active=!1,t.mesh.visible=!1;continue}t.vy-=t.gravity*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.material.opacity=1-t.life/t.maxLife}}};var _o=class{constructor(e,t){this.canvas=e,this.config=t,this.renderer=new co({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vi,this.scene=new Ds,this.camera=new Ft(72,window.innerWidth/window.innerHeight,.08,450),this.scene.add(this.camera),this.viewModel=new mo(this.camera),this.sky=new go(this.scene),this.particles=new xo(this.scene,160),this.passengerRigs=new Map,this.crewRigs=new Map,this.itemMeshes=new Map,this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.cockpitScreen=Bu(),this.annunciatorBar=ku(),this.speedDial=nc("SPD",500),this.altDial=nc("ALT",3e3),this.engineBlades=[],this.cabinLights=[],this.oxygenMasks=[],this.timeSec=0,this.quality="high",this._tmpScaleVec=new B,this._setupLights(),this._buildAircraft(),this._buildTargetHighlight(),window.addEventListener("resize",()=>this._onResize()),window.addEventListener("cabin:quality",n=>{n?.detail?.level&&this.setQuality(n.detail.level)});try{window.localStorage?.getItem("cabin_quality_mode")==="low"&&this.setQuality("low")}catch{}}getQuality(){return this.quality}setQuality(e){this.quality=e==="low"?"low":"high";let t=this.quality==="low";this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!t,this.sunLight&&(this.sunLight.castShadow=!t),this.sky.setLowQuality(t),this.cabinLights.forEach((n,s)=>{n.visible=!t||s===1||s===3})}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}_setupLights(){this.hemiLight=new Vs(16317180,3359061,.78),this.scene.add(this.hemiLight),this.sunLight=new Ys(16776171,1.08),this.sunLight.position.set(16,26,12),this.sunLight.castShadow=!0,this.scene.add(this.sunLight);for(let e of[-4.2,-.8,2.4,5.2]){let t=new qs(16775149,1.48,7.8);t.position.set(0,2.38,e),this.scene.add(t),this.cabinLights.push(t)}}_buildTargetHighlight(){this.targetRing=new O(new Hs(.18,.27,24),new ht({color:16436245,side:Qt,transparent:!0,opacity:.9})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.visible=!1,this.scene.add(this.targetRing)}_buildAircraft(){let e=this.config.layout,t=new ge({color:15986662,roughness:.68}),n=new ge({color:1788234,roughness:.5}),s=new ge({color:1929082,roughness:.45}),r=new ge({color:1976635,roughness:.45}),a=new ge({color:9741240,roughness:.55}),o=new ge({color:12131356,roughness:.58}),c=new ge({color:10115890,roughness:.64}),l=new ge({color:16317180,roughness:.38}),h=new ge({color:14870768,roughness:.22,metalness:.85}),u=new ge({color:16708551,roughness:.4,metalness:.18}),d=new ge({color:1931380,roughness:.38,metalness:.28}),f=new ge({color:16347926,roughness:.38}),x=new ge({color:16436245,roughness:.42}),S=new ht({color:16775133}),g=new O(new be(e.width,.14,e.length),new ge({map:Ou(),roughness:.85}));g.position.set(0,-.07,0),g.receiveShadow=!0,this.scene.add(g);let m=new O(new be(e.width,.18,e.length),u);m.position.set(0,e.height+.04,0),this.scene.add(m);for(let $=-5.4;$<=6.2;$+=1.45){let te=new O(new be(e.width-.16,.09,.12),n);te.position.set(0,e.height-.05,$),this.scene.add(te)}for(let $=-4.2;$<=5.4;$+=1.9){let te=new O(new De(.24,.24,.04,16),S);te.scale.set(.85,1,1.8),te.position.set(0,e.height-.06,$),this.scene.add(te)}let M=new ge({color:16317180,roughness:.6});for(let $ of[-1,1])for(let te of[-3.5,-1.6,.3,2.2]){let ce=new Ye,ae=new O(new De(.008,.008,.62,6),M);ae.position.y=-.31;let Ie=new O(new It(.065,.11,10),x);Ie.rotation.x=Math.PI,Ie.position.y=-.64,ce.add(ae,Ie),ce.position.set($*1.12,e.height-.08,te),ce.visible=!1,this.scene.add(ce),this.oxygenMasks.push(ce)}let y=new O(new be(.95,.03,12.2),r);y.position.set(0,e.roofBounds.y-.02,.5),this.scene.add(y);for(let $ of[-1,1]){let te=$*(e.width/2+.06),ce=new O(new be(.14,.95,e.length-1.2),t);ce.position.set(te,.475,.6);let ae=new O(new be(.14,.82,e.length-1.2),t);ae.position.set(te,2.24,.6),this.scene.add(ce,ae);let Ie=new O(new be(.68,.06,9.2),t);Ie.position.set($*1.48,2.02,-.5);let nt=new O(new De(.02,.02,9.2,8),h);nt.rotation.x=Math.PI/2,nt.position.set($*1.14,2.14,-.5),this.scene.add(Ie,nt);for(let st=-5.2;st<=6.2;st+=1.45){if($===-1&&st>5&&st<6.8)continue;let at=new O(new be(.16,.92,.46),t);at.position.set(te,1.39,st);let Mt=new O(new be(.17,.92,.08),r);Mt.position.set(te,1.39,st+.24),this.scene.add(at,Mt)}let Se=new O(new be(4.4,.16,2.85),d);Se.position.set($*3.8,e.roofBounds.y-.12,-.7);let Ae=new O(new be(.16,.72,1.6),f);Ae.position.set($*5.95,e.roofBounds.y+.2,-.9),this.scene.add(Se,Ae);let Ve=new O(new De(.56,.48,1.85,18),f);Ve.rotation.x=Math.PI/2,Ve.position.set($*3.85,e.roofBounds.y-.55,-.8),this.scene.add(Ve);let Pe=new O(new De(.45,.45,.08,8),r);Pe.rotation.x=Math.PI/2,Pe.position.set($*3.85,e.roofBounds.y-.55,-1.72),this.scene.add(Pe),this.engineBlades.push(Pe)}let _=new O(new be(e.width,e.height,.16),t);_.position.set(0,e.height/2,e.length/2),this.scene.add(_);for(let $ of e.bulkheadWalls){let te=new O(new be($.width,e.height,$.depth),n);te.position.set($.x,e.height/2,$.z),this.scene.add(te)}let T=new O(new be(e.width,1.02,.2),r);T.position.set(0,.51,-7.45);let w=new O(new be(e.width,.52,.2),r);w.position.set(0,2.4,-7.45);let p=new O(new be(.12,1.28,.14),r);p.position.set(0,1.6,-7.42),this.scene.add(T,w,p);let E=new O(new be(3.32,.94,.68),s);E.position.set(0,.47,-6.98);let C=new O(new be(3.36,.08,.72),f);C.position.set(0,.96,-6.96),this.scene.add(E,C);let R=new O(new rn(1.92,.18),new ht({map:this.annunciatorBar.tex}));R.position.set(0,1.26,-6.78),R.rotation.x=-.18,this.scene.add(R);let D=new O(new rn(1.24,.62),new ht({map:this.cockpitScreen.tex}));D.position.set(0,.92,-6.62),D.rotation.x=-.26,this.scene.add(D);let F=new O(new yi(.16,20),new ht({map:this.speedDial.tex}));F.position.set(-.88,.98,-6.63),F.rotation.x=-.24;let P=new O(new yi(.16,20),new ht({map:this.altDial.tex}));P.position.set(.88,.98,-6.63),P.rotation.x=-.24,this.scene.add(F,P),this.yokeGroup=new Ye,this.yokeGroup.position.set(-.42,.94,-6.54);let U=new O(new De(.032,.038,.34,10),r);U.rotation.x=Math.PI/2,U.position.z=-.15;let X=new ge({color:9584654,roughness:.55}),J=new O(new be(.38,.048,.048),r);this.yokeGroup.add(U,J);for(let $ of[-1,1]){let te=new O(new De(.03,.032,.22,10),X);te.position.set($*.17,.08,0),te.rotation.z=$*.18;let ce=new O(new De(.036,.034,.025,10),f);ce.position.set($*.19,.19,0),ce.rotation.z=$*.18,this.yokeGroup.add(te,ce)}this.pilotHands=new Ye;let W=new ge({color:3718648,roughness:.38});for(let $ of[-1,1]){let te=new O(new _t(.055,10,10),W);te.position.set($*.17,.08,.03);let ce=new O(new Vt(.038,.28,6,8),W);ce.position.set($*.25,-.04,.18),ce.rotation.set(.75,0,$*.35),this.pilotHands.add(te,ce)}this.yokeGroup.add(this.pilotHands),this.scene.add(this.yokeGroup);let z=new O(new be(.58,.88,.56),n);z.position.set(-.42,.44,-6.12),this.scene.add(z);for(let $ of e.seats){let te=new Ye,ce=new O(new be(.52,.42,.52),c);ce.position.set(0,.21,0);let ae=new O(new be(.52,.72,.13),a);ae.position.set(0,.7,.22);let Ie=new O(new be(.53,.22,.14),o);Ie.position.set(0,.96,.22);let nt=new O(new be(.38,.28,.025),l);nt.position.set(0,.68,.295);let Se=new O(new be(.08,.025,.03),r);Se.position.set(0,.84,.298),te.add(ce,ae,Ie,nt,Se);for(let Ae of[-.26,.26]){let Ve=new O(new be(.06,.1,.46),r);Ve.position.set(Ae,.48,.02),te.add(Ve)}te.position.set($.x,0,$.z),this.scene.add(te)}for(let $ of e.counters){let te=new O(new be($.width,$.height,$.depth),n);te.position.set($.x,$.height/2,$.z);let ce=new O(new be($.width+.04,.06,$.depth+.04),t);ce.position.set($.x,$.height+.02,$.z),this.scene.add(te,ce)}let k=e.stations.microwave,K=new O(new be(.52,.36,.42),r);K.position.set(k.x,k.y,k.z),this.mwDoorMat=new ge({color:3718648,emissive:0,emissiveIntensity:.6});let he=new O(new be(.04,.22,.28),this.mwDoorMat);he.position.set(k.x-.26,k.y,k.z),this.scene.add(K,he);let ve=e.stations.fuseBox,ke=new O(new be(.14,.46,.36),x);ke.position.set(ve.x,ve.y,ve.z),this.scene.add(ke),this.cabinDoorMesh=new O(new be(.14,1.98,1.05),f),this.cabinDoorMesh.position.set(-1.92,1,6.08),this.scene.add(this.cabinDoorMesh);let Z=new Ye;for(let $ of[-.22,.22]){let te=new O(new De(.025,.025,2.55,8),x);te.position.set($,1.28,7.18),Z.add(te)}for(let $=.35;$<=2.35;$+=.38){let te=new O(new De(.02,.02,.44,8),x);te.rotation.z=Math.PI/2,te.position.set(0,$,7.18),Z.add(te)}this.scene.add(Z),this.roofHatchLid=new O(new be(.92,.08,.92),x),this.roofHatchLid.position.set(0,e.roofBounds.y+.02,6.4),this.scene.add(this.roofHatchLid),this.roofAntenna=new O(new De(.03,.05,.85,8),x),this.roofAntenna.position.set(0,e.roofBounds.y+.42,-3.8),this.scene.add(this.roofAntenna)}triggerSlapAnim(){this.viewModel.triggerSlap()}triggerUseAnim(){this.viewModel.triggerUse()}handleEvents(e){for(let t of e)t.pos&&(t.sound==="slap"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16436245,14,2.8,6):t.sound==="spray"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16317180,22,3.2,1.5):t.sound==="hammer"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,8246268,18,3.4,7.5):t.sound==="boing"||t.sound==="bonk"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16347926,10,2.5,5):t.sound==="click"&&this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,14870768,6,1.4,4))}render(e,t,n,s,r=null){this.timeSec+=s;let a=e.flight;this.sky.applyTheme(e.route?.skyTheme||"sunny",this.hemiLight,this.sunLight),this.sky.update(e,s);let o=this.quality==="low"?1.95:1.48;for(let y of this.cabinLights)a.powerOn?(y.color.setHex(16775149),y.intensity=o):(y.color.setHex(15680580),y.intensity=.65+Math.sin(this.timeSec*8)*.35);let c=a.turbulence>.45||e.hazards.some(y=>y.kind==="hull_breach");for(let y=0;y<this.oxygenMasks.length;y++){let _=this.oxygenMasks[y];_.visible=c,c&&(_.rotation.z=Math.sin(this.timeSec*4.5+y)*.22,_.rotation.x=Math.cos(this.timeSec*3.8+y)*.14)}let l=a.doorOpen?7.05:6.08;this.cabinDoorMesh.position.z+=(l-this.cabinDoorMesh.position.z)*.18,a.roofHatchTorn?this.roofHatchLid.visible=!1:(this.roofHatchLid.visible=!0,this.roofHatchLid.rotation.x=a.roofHatchOpen?-1.35:0);let h=e.hazards.some(y=>y.kind==="antenna_broken");this.roofAntenna.rotation.z=h?1.15:0,e.microwave.state==="cooking"?this.mwDoorMat.emissive.setHex(16347926):e.microwave.state==="ready"?this.mwDoorMat.emissive.setHex(2278750):e.microwave.state==="burned"?this.mwDoorMat.emissive.setHex(15680580):this.mwDoorMat.emissive.setHex(0),zu(this.cockpitScreen,a),Hu(this.annunciatorBar,a,e.hazards),ic(this.speedDial,a.speedKmh),ic(this.altDial,a.altitudeM),this.yokeGroup.rotation.z=wi.degToRad(-a.rollDeg*1.4),this.yokeGroup.rotation.x=wi.degToRad(a.pitchDeg*.8);for(let y of this.engineBlades)y.rotation.z+=(4+a.throttle*28)*s;let u=new Set;for(let y of e.passengers){u.add(y.id);let _=this.passengerRigs.get(y.id);if(!_){let T=typeof y.id=="number"?y.id:String(y.id).split("").reduce((w,p)=>w+p.charCodeAt(0),0);_=sc({shirt:y.shirt,skin:y.skin,hair:y.hair,accessory:y.accessory,archetype:y.archetype,colourIndex:T,bulky:y.archetype==="bulk_bro"}),this.scene.add(_.root),this.passengerRigs.set(y.id,_)}Wu(_,y,this.timeSec)}for(let[y,_]of this.passengerRigs.entries())u.has(y)||(this.scene.remove(_.root),Ii(_.root),this.passengerRigs.delete(y));let d=new Map(e.items.map(y=>[y.id,y])),f=new Set,x=null;for(let y of e.players){if(y.id===t){x=y;continue}f.add(y.id);let _=this.crewRigs.get(y.id);if(!_){let T=this.config.layout.crewPalette[y.colour%this.config.layout.crewPalette.length];_=sc({shirt:T.coat,accessory:T.hat,colourIndex:y.colour,isCrew:!0}),this.scene.add(_.root),this.crewRigs.set(y.id,_)}Xu(_,y,y.held?d.get(y.held):null,this.timeSec)}for(let[y,_]of this.crewRigs.entries())f.has(y)||(this.scene.remove(_.root),Ii(_.root),this.crewRigs.delete(y));let S=new Set,g=null;for(let y of e.items){if(y.owner!==null)continue;S.add(y.id);let _=this.itemMeshes.get(y.id);if(!_){if(_=Ci(y.kind,y.color),y.category==="tool"||y.category==="gag"||y.category==="service"){let p=y.category==="tool"?"#facc15":y.category==="gag"?"#f472b6":"#38bdf8",E=Uu(y.name,"rgba(15,23,42,0.88)",p);E.position.set(0,.44,0),_.add(E)}this.scene.add(_),this.itemMeshes.set(y.id,_)}let T=y.id===r;T&&(g=y);let w=T?1.15+Math.sin(this.timeSec*8)*.04:1;this._tmpScaleVec.set(w,w,w),_.scale.lerp(this._tmpScaleVec,Math.min(1,s*14)),_.position.set(y.x,y.y+(T?.04:0),y.z),_.rotation.y=Math.sin(this.timeSec*1.4+y.z)*.12}for(let[y,_]of this.itemMeshes.entries())S.has(y)||(this.scene.remove(_),Ii(_),this.itemMeshes.delete(y));if(g){this.targetRing.visible=!0,this.targetRing.position.set(g.x,Math.max(.03,g.y-.11),g.z);let y=1+Math.sin(this.timeSec*9)*.12;this.targetRing.scale.setScalar(y)}else this.targetRing.visible=!1;let m=new Set;for(let y of e.hazards){m.add(y.id);let _=this.hazardMeshes.get(y.id);if(_||(_=this._createHazardMesh(y.kind),this.scene.add(_),this.hazardMeshes.set(y.id,_)),_.position.set(y.x,y.y,y.z),y.kind.includes("fire")){let T=.85+Math.sin(this.timeSec*22+y.x)*.25;_.scale.set(T,T*1.2,T),Math.random()<.35&&this.particles.spawnBurst(y.x,y.y+.35,y.z,16347926,1,1.2,-1.8)}}for(let[y,_]of this.hazardMeshes.entries())m.has(y)||(this.scene.remove(_),Ii(_),this.hazardMeshes.delete(y));let M=new Set;for(let y of e.projectiles){M.add(y.id);let _=this.projectileMeshes.get(y.id);_||(_=y.kind==="cork"?new O(new De(.05,.04,.1,10),new ge({color:14251782})):Ci(y.kind,"#facc15"),this.scene.add(_),this.projectileMeshes.set(y.id,_)),_.position.set(y.x,y.y,y.z),_.rotation.x+=8*s,_.rotation.y+=6*s}for(let[y,_]of this.projectileMeshes.entries())M.has(y)||(this.scene.remove(_),Ii(_),this.projectileMeshes.delete(y));if(x){this.pilotHands.visible=!!x.piloting;let y=e.phase==="rollout"&&a.speedKmh>25?a.bellyLanding?.06:.022:0,_=a.turbulence*.055+y+(x.zone==="roof"&&a.speedKmh>120?.025:0),T=(Math.random()-.5)*_,w=(Math.random()-.5)*_;if(x.overboard)this.camera.position.set(Math.sin(this.timeSec*.4)*9,6.5,14.5+Math.cos(this.timeSec*.4)*2),this.camera.lookAt(0,1.5,0);else if(x.piloting)this.camera.position.set(-.42+T,1.48+w,-6.12),this.camera.rotation.order="YXZ",this.camera.rotation.y=x.yaw*.35,this.camera.rotation.x=Math.max(-.55,Math.min(.45,x.pitch));else{let E=x.y+(x.crouching?1.05:1.56);this.camera.position.set(x.x+T,E+w,x.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=x.yaw,this.camera.rotation.x=x.pitch}let p=x.held?d.get(x.held):null;this.viewModel.update(p,x.moving,n,x.piloting||x.overboard,s,this.timeSec)}this.particles.update(s),this.renderer.render(this.scene,this.camera)}_createHazardMesh(e){let t=new Ye;if(e==="cabin_fire"||e==="engine_fire"){let n=new O(new It(.36,.85,8),new ht({color:16347926}));n.position.y=.4;let s=new O(new It(.2,.52,8),new ht({color:16707722}));s.position.y=.3,t.add(n,s)}else if(e==="vomit"){let n=new O(new De(.45,.52,.04,16),new ge({color:8702998,roughness:.25}));t.add(n)}else if(e==="wing_ice"){let n=new ge({color:8246268,roughness:.15,metalness:.2});for(let s of[-.3,0,.32]){let r=new O(new ti(.28,0),n);r.position.set(s,.18,s*.4),t.add(r)}}else if(e==="hull_breach"){let n=new O(new yi(.38,12),new ht({color:132631,side:Qt}));n.rotation.y=Math.PI/2,t.add(n)}else{let n=new O(new ti(.26,0),new ht({color:15680580,wireframe:!0}));t.add(n)}return t}};var yo=class{constructor(e,t){this.canvas=e,this.cb=t,this.keys=new Set,this.yaw=0,this.pitch=-.05,this.seq=0,this.locked=!1,this.dragging=!1,this.lastX=0,this.lastY=0,this.throwCharging=!1,this.throwStartMs=0,this.enabled=!1,this.mode="local",this._bind()}setMode(e){this.mode=e==="cloud-training"?"cloud-training":"local",this.mode==="cloud-training"&&(this.throwCharging=!1)}setEnabled(e){this.enabled=e,e||(this.keys.clear(),this.dragging=!1,this.throwCharging=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock?.())}getThrowCharge(){if(this.mode==="cloud-training"||!this.throwCharging)return 0;let e=performance.now()-this.throwStartMs;return e<180?0:Math.min(1,(e-180)/820)}_bind(){window.addEventListener("keydown",e=>{this.enabled&&(["Space","ArrowUp","ArrowDown"].includes(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),e.code==="KeyE"?this.cb.onInteract?.():e.code==="KeyG"?this.cb.onGive?.():e.code==="KeyQ"||e.code==="KeyX"?this.cb.onDrop?.():e.code==="KeyH"?this.cb.onToggleHelp?.():this.mode!=="cloud-training"&&(e.code==="KeyR"?this.cb.onSlap?.():e.code==="KeyP"?this.cb.onAutopilot?.():e.code==="KeyL"?this.cb.onGear?.():e.code==="KeyF"?this.cb.onFlapsOrHatch?.():e.code==="KeyB"&&this.cb.onBroadcast?.())))}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1,this.throwCharging=!1}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("mousedown",e=>{if(this.enabled)if(this.cb.onUserGesture?.(),e.button===0)if(this.locked)this.cb.onPrimaryUse?.();else{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY;try{let t=this.canvas.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}else e.button===2&&(this.mode==="cloud-training"?this.cb.onDrop?.():(this.throwCharging=!0,this.throwStartMs=performance.now()))}),window.addEventListener("mouseup",e=>{if(e.button===0&&(this.dragging=!1),e.button===2&&this.throwCharging){let t=performance.now()-this.throwStartMs,n=this.getThrowCharge();if(this.throwCharging=!1,this.mode==="cloud-training")return;t<180?this.cb.onDrop?.():this.cb.onThrow?.(Math.max(.25,n))}}),window.addEventListener("mousemove",e=>{if(this.enabled){if(this.locked)this.yaw-=e.movementX*.0023,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-e.movementY*.0022));else if(this.dragging){let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.yaw-=t*.0045,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-n*.0042))}}})}sampleInput(e){this.seq++;let t=this.keys.has("KeyW")?1:0,n=this.keys.has("KeyS")?1:0,s=this.keys.has("KeyA")?1:0,r=this.keys.has("KeyD")?1:0;if(this.mode==="cloud-training")return{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?1:0,o=this.keys.has("ControlLeft")||this.keys.has("ControlRight")?1:0,c=this.keys.has("KeyC"),l=this.keys.has("Space");return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:a-o,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:l,pilotBrake:!!(o||l)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:c,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1}}};var vo=class{constructor(){this.ctx=null,this.muted=!1,this.engineOsc=null,this.engineGain=null,this.windGain=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._initAmbience()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=!!e,this.ctx&&this.muted&&(this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.windGain&&this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08))}_initAmbience(){let e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=50;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=145;let n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.engineOsc=e,this.engineGain=n;let s=this.ctx.sampleRate*2,r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=Math.random()*2-1;let o=this.ctx.createBufferSource();o.buffer=r,o.loop=!0;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=460,c.Q.value=.85;let l=this.ctx.createGain();l.gain.value=0,o.connect(c),c.connect(l),l.connect(this.ctx.destination),o.start(),this.windGain=l}updateAmbience({throttle:e=0,turbulence:t=0,onRoof:n=!1,doorOpen:s=!1,airborne:r=!1}){if(!this.ctx||this.muted)return;let a=this.ctx.currentTime;this.engineOsc.frequency.setTargetAtTime(46+e*56+(r?14:0),a,.14),this.engineGain.gain.setTargetAtTime(.012+e*.04,a,.14);let o=(n?.095:0)+(s&&r?.055:0)+t*.045;this.windGain.gain.setTargetAtTime(Math.min(.14,o),a,.12)}play(e){if(!this.ctx||this.muted||!e)return;let t=this.ctx.currentTime;switch(e){case"chime":case"pa":this._tone(880,t,.15,.08,"sine"),this._tone(659.25,t+.16,.26,.08,"sine");break;case"ding":this._tone(1318.5,t,.35,.09,"sine");break;case"pickup":this._tone(520,t,.06,.07,"triangle"),this._tone(740,t+.05,.08,.07,"triangle");break;case"click":this._tone(620,t,.045,.06,"square");break;case"success":this._tone(523.25,t,.08,.07,"triangle"),this._tone(659.25,t+.08,.08,.07,"triangle"),this._tone(783.99,t+.16,.16,.08,"triangle");break;case"error":this._tone(210,t,.12,.07,"sawtooth"),this._tone(155,t+.11,.16,.07,"sawtooth");break;case"alarm":this._tone(960,t,.11,.06,"square"),this._tone(710,t+.12,.11,.06,"square");break;case"slap":this._noiseBurst(t,.085,1600,.22),this._tone(240,t,.06,.1,"triangle");break;case"tape":this._noiseBurst(t,.18,2400,.12);break;case"spray":this._noiseBurst(t,.28,3200,.12);break;case"hammer":this._tone(420,t,.06,.12,"square"),this._tone(280,t+.07,.09,.1,"triangle");break;case"pop":this._sweep(220,680,t,.07,.14);break;case"boing":this._sweep(260,720,t,.16,.11);break;case"bonk":this._sweep(310,120,t,.11,.14);break;case"megaphone":this._tone(580,t,.12,.1,"sawtooth"),this._tone(780,t+.12,.24,.1,"sawtooth");break;case"whoosh":this._noiseBurst(t,.14,900,.09);break;case"thud":this._sweep(125,34,t,.26,.18);break;default:break}}_tone(e,t,n,s,r="sine"){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=r,a.frequency.setValueAtTime(e,t),o.gain.setValueAtTime(s,t),o.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(o),o.connect(this.ctx.destination),a.start(t),a.stop(t+n+.02)}_sweep(e,t,n,s,r){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,n),a.frequency.exponentialRampToValueAtTime(t,n+s),o.gain.setValueAtTime(r,n),o.gain.exponentialRampToValueAtTime(.001,n+s),a.connect(o),o.connect(this.ctx.destination),a.start(n),a.stop(n+s+.02)}_noiseBurst(e,t,n,s){let r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),o=a.getChannelData(0);for(let u=0;u<r;u++)o[u]=Math.random()*2-1;let c=this.ctx.createBufferSource();c.buffer=a;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n;let h=this.ctx.createGain();h.gain.setValueAtTime(s,e),h.gain.exponentialRampToValueAtTime(.001,e+t),c.connect(l),l.connect(h),h.connect(this.ctx.destination),c.start(e)}};var $u="cabin_quality_mode";function Z0(){try{return window.localStorage?.getItem($u)==="low"?"low":"high"}catch{return"high"}}function J0(i){try{window.localStorage?.setItem($u,i)}catch{}}var Mo=class{constructor(e={}){this.cb=e,this.el={quotaText:document.getElementById("quota-text"),netStatus:document.getElementById("net-status"),speed:document.getElementById("m-speed"),alt:document.getElementById("m-alt"),dist:document.getElementById("m-dist"),hull:document.getElementById("m-hull"),fuel:document.getElementById("m-fuel"),ap:document.getElementById("m-ap"),gear:document.getElementById("m-gear"),trRoom:document.getElementById("tr-room"),trOnline:document.getElementById("tr-online"),trRtt:document.getElementById("tr-rtt"),trTransfers:document.getElementById("tr-transfers"),sidePanelTitle:document.getElementById("side-panel-title"),taskList:document.getElementById("task-list"),warningBanner:document.getElementById("warning-banner"),prompt:document.getElementById("interaction-prompt"),toast:document.getElementById("toast"),heldItem:document.getElementById("held-item"),throwBar:document.getElementById("throw-bar"),throwFill:document.getElementById("throw-fill"),briefingOverlay:document.getElementById("briefing-overlay"),briefingSub:document.getElementById("briefing-sub"),routeGrid:document.getElementById("route-grid"),aiToggle:document.getElementById("ai-toggle"),debriefOverlay:document.getElementById("debrief-overlay"),receiptBox:document.getElementById("receipt-box"),continueBtn:document.getElementById("continue-btn"),helpOverlay:document.getElementById("help-overlay"),helpTitle:document.getElementById("help-title"),helpLocalBody:document.getElementById("help-local-body"),helpTrainingBody:document.getElementById("help-training-body"),qualityBtn:document.getElementById("quality-btn"),muteBtn:document.getElementById("mute-btn"),helpBtn:document.getElementById("help-btn"),closeHelpBtn:document.getElementById("close-help-btn")},this.mode="local",this.roomCode="",this.isOnline=!0,this.netStatusLabel="",this.lastLatencyMs=null,this.toastTimer=null,this.lastPhase=null,this.lastRouteKey="",this.lastTrainingPanelKey="",this.muted=!1,this.quality=Z0(),this.el.continueBtn?.addEventListener("click",()=>this.cb.onContinueDebrief?.()),this.el.muteBtn?.addEventListener("click",()=>{this.muted=!this.muted,this.el.muteBtn&&(this.el.muteBtn.textContent=this.muted?"\u{1F507} \u9759\u97F3":"\u{1F50A} \u97F3\u6548"),this.cb.onMuteToggle?.(this.muted)}),this.el.qualityBtn?.addEventListener("click",()=>{this.setQuality(this.quality==="low"?"high":"low")}),this.el.helpBtn?.addEventListener("click",()=>this.toggleHelp()),this.el.closeHelpBtn?.addEventListener("click",()=>this.toggleHelp(!1)),this._syncQualityUi(),this.setMode("local")}setMode(e,t={}){this.mode=e==="cloud-training"?"cloud-training":"local",t.roomCode&&(this.roomCode=String(t.roomCode)),this.lastTrainingPanelKey="",document.body&&(document.body.dataset.hudMode=this.mode);let n=this.mode==="cloud-training";this.el.briefingOverlay&&n&&this.el.briefingOverlay.classList.add("hidden"),this.el.debriefOverlay&&n&&this.el.debriefOverlay.classList.add("hidden"),this.el.throwBar&&n&&this.el.throwBar.classList.add("hidden"),this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent=n?"\u{1F465} \u5728\u7EBF\u673A\u7EC4\u4E0E\u4EA4\u4E92\u6307\u5F15":"\u{1F4CB} \u5BA2\u8231\u5B9E\u65F6\u7A81\u53D1\u6E05\u5355"),this.el.helpTitle&&(this.el.helpTitle.textContent=n?"\u{1F4D6} \u4E91\u7AEF\u8BAD\u7EC3\u64CD\u4F5C\u8BF4\u660E (V1)":"\u{1F4D6} \u673A\u7EC4\u64CD\u4F5C\u4E0E\u5F69\u86CB\u624B\u518C"),this.el.helpLocalBody?.classList.toggle("hidden",n),this.el.helpTrainingBody?.classList.toggle("hidden",!n),n&&(this.isOnline=!1,this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.quotaText&&(this.el.quotaText.textContent=this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231"))}setQuality(e){this.quality=e==="low"?"low":"high",J0(this.quality),this._syncQualityUi(),this.cb.onQualityToggle?.(this.quality),window.dispatchEvent(new CustomEvent("cabin:quality",{detail:{level:this.quality}}))}_syncQualityUi(){if(!this.el.qualityBtn)return;let e=this.quality==="low";this.el.qualityBtn.textContent=e?"\u26A1 \u4F4E\u753B\u8D28":"\u2728 \u6807\u51C6\u753B\u8D28",this.el.qualityBtn.classList.toggle("active",e),this.el.qualityBtn.title=e?"\u5F53\u524D\u4E3A\u4F4E\u753B\u8D28\uFF08\u5DF2\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\u4EE5\u4FDD\u969C\u6D41\u7545\u5EA6\uFF09\uFF0C\u70B9\u51FB\u5207\u6362\u56DE\u6807\u51C6\u753B\u8D28":"\u70B9\u51FB\u5207\u6362\u5230\u4F4E\u753B\u8D28\uFF08\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\uFF0C\u63D0\u5347\u4F4E\u914D\u8BBE\u5907\u5E27\u7387\uFF09"}toggleHelp(e=null){if(!this.el.helpOverlay)return;let t=e!==null?e:this.el.helpOverlay.classList.contains("hidden");this.el.helpOverlay.classList.toggle("hidden",!t)}setNetStatus(e){if(e){if(this.isOnline=!!e.connected,this.netStatusLabel=e.label||"",this.lastLatencyMs=typeof e.latencyMs=="number"?e.latencyMs:null,this.el.netStatus){let t=this.lastLatencyMs!==null?` (${this.lastLatencyMs}ms)`:"";this.el.netStatus.textContent=`${this.netStatusLabel}${t}`}this.mode==="cloud-training"&&(this.el.trRtt&&(this.isOnline?this.lastLatencyMs===null?(this.el.trRtt.textContent="\u6D4B\u91CF\u4E2D\u2026",this.el.trRtt.className="warn"):(this.el.trRtt.textContent=`${this.lastLatencyMs} ms`,this.el.trRtt.className=this.lastLatencyMs>180?"danger":this.lastLatencyMs>90?"warn":"ok"):(this.el.trRtt.textContent="\u5DF2\u65AD\u5F00",this.el.trRtt.className="danger")),this.isOnline||(this.el.prompt?.classList.add("hidden"),this.el.warningBanner&&(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))))}}showActionResult(e){if(!e||!e.message)return;if(this.mode==="cloud-training"&&!this.isOnline){this.showToast("\u5F53\u524D\u5DF2\u79BB\u7EBF\uFF0C\u64CD\u4F5C\u672A\u9001\u8FBE\u670D\u52A1\u7AEF","err");return}let t=!!e.ok,n=t?"\u2705 ":"\u26A0 ";this.showToast(`${n}${e.message}`,t?"ok":"err")}showToast(e,t="info"){!e||!this.el.toast||(this.el.toast.textContent=e,this.el.toast.classList.remove("hidden","ok","err"),t==="ok"?this.el.toast.classList.add("ok"):t==="err"&&this.el.toast.classList.add("err"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.el.toast?.classList.add("hidden"),3200))}update(e,t,n,s){if(e){if(this.mode==="cloud-training"){this._updateCloudTraining(e,t,n);return}this._updateLocal(e,t,n,s)}}_updateCloudTraining(e,t,n){let s=e.players||[],r=e.items||[],a=s.find(l=>l.id===t),o=s.filter(l=>l.connected!==!1);this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.trOnline&&(this.el.trOnline.textContent=`${o.length} \u4EBA`,this.el.trOnline.className=o.length>=2?"ok":"warn"),this.el.trTransfers&&(this.el.trTransfers.textContent=String(e.transfers||0)),this.el.quotaText&&(this.el.quotaText.textContent=this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231");let c=a?.held?r.find(l=>l.id===a.held):null;this.el.heldItem&&(this.isOnline?c?this.el.heldItem.textContent=`${c.name}  \xB7  [Q / \u53F3\u952E] \u653E\u4E0B  \xB7  \u9762\u5411\u7A7A\u624B\u961F\u53CB\u6309 [G] \u9012\u4EA4`:this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\u6309 [E] \u62FF\u53D6\uFF09":this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u79BB\u7EBF\u72B6\u6001\u4E0B\u65E0\u6CD5\u62FF\u53D6\u6216\u9012\u4EA4\uFF09"),this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.debriefOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner&&(this.isOnline?this.el.warningBanner.classList.add("hidden"):(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))),this._renderTrainingSidePanel(o,r,t)}_renderTrainingSidePanel(e,t,n){let s=this.el.taskList;if(!s)return;let r=new Map;for(let l of t)r.set(l.id,l.name);let a=[this.isOnline?"1":"0",String(n??"")];for(let l of e){let h=l.held?r.get(l.held)||String(l.held):"";a.push(`${l.id}:${l.name}:${l.held||""}:${h}`)}let o=a.join("|");if(o===this.lastTrainingPanelKey)return;this.lastTrainingPanelKey=o,s.textContent="";let c=(l,h,u=!1)=>{let d=document.createElement("div");d.className=u?"task-item urgent":"task-item";let f=document.createElement("span");f.textContent=l;let x=document.createElement("strong");x.textContent=h,d.append(f,x),s.appendChild(d)};for(let l of e){let h=l.held?r.get(l.held)||String(l.held):null,u=l.id===n?`${l.name} (\u4F60)`:l.name;c(`\u{1F9D1}\u200D\u2708\uFE0F ${u}`,h?`\u624B\u6301: ${h}`:"\u7A7A\u624B",!1)}e.length===0&&c("\u7B49\u5F85\u673A\u7EC4\u52A0\u5165\u2026","0 \u4EBA",!this.isOnline),c("\u62FF\u53D6\u8DDD\u79BB/\u671D\u5411","\u22641.85m \u4E14\u6B63\u5BF9",!1),c("\u9012\u4EA4\u8DDD\u79BB/\u671D\u5411","\u22641.70m \u4E14\u961F\u53CB\u7A7A\u624B",!1)}_updateLocal(e,t,n,s){let r=e.flight,a=e.players.find(h=>h.id===t);this.el.quotaText&&(this.el.quotaText.textContent=`Day ${e.day} \xB7 \u7B2C ${Math.max(1,e.cycleFlight)}/3 \u8D9F \xB7 \u8D44\u91D1 $${e.bankCash} / \u914D\u989D $${e.quota}`),this.el.speed&&(this.el.speed.textContent=`${Math.round(r.speedKmh)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(r.altitudeM)} m`),this.el.dist&&(this.el.dist.textContent=`${r.distanceRemainingKm.toFixed(1)} km`),this.el.hull&&(this.el.hull.textContent=`${Math.round(r.hull)}%`,this.el.hull.className=r.hull<45?"danger":r.hull<75?"warn":"ok"),this.el.fuel&&(this.el.fuel.textContent=`${Math.round(r.fuel)}%`,this.el.fuel.className=r.fuel<20?"danger":r.fuel<45?"warn":""),this.el.ap&&(this.el.ap.textContent=r.autopilot?"ON":"OFF",this.el.ap.className=r.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=r.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=r.gearDown?"warn":"ok");let o=a?.held?e.items.find(h=>h.id===a.held):null;if(this.el.heldItem&&(this.el.heldItem.textContent=o?`${o.name}  \xB7  [Q / \u53F3\u952E\u77ED\u6309] \u653E\u4E0B  \xB7  [\u53F3\u952E\u957F\u6309] \u629B\u51FA`:"\u53CC\u624B\u7A7A\u7A7A\uFF08\u6309 [E] \u62FE\u53D6 \xB7 \u6309 [R] \u6247\u5DF4\u638C\uFF09"),this.el.throwBar&&this.el.throwFill&&(s>.02?(this.el.throwBar.classList.remove("hidden"),this.el.throwFill.style.width=`${Math.round(s*100)}%`):this.el.throwBar.classList.add("hidden")),this.el.prompt&&(n&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let h=[];if(e.phase==="rollout"){let u=r.runwayPosM>=r.brakeZoneStartM&&r.runwayPosM<=r.brakeZoneEndM,d=Math.max(0,Math.round(r.runwayLengthM-r.runwayPosM));h.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${u?"\u2705 \u5DF2\u8FDB\u5165\u7EFF\u8272\u505C\u673A\u533A":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934\u62A4\u680F ${d}m | \u901F\u5EA6 ${Math.round(r.speedKmh)} km/h`)}else e.phase==="approach"&&h.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${r.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u6309L\u653E\u4E0B!"} | \u895F\u7FFC:${r.flapsDown?"\u2705\u5DF2\u653E":"\u274C\u6309F\u5C55\u5F00"} | \u9AD8\u5EA6 ${Math.round(r.altitudeM)}m | \u504F\u822A ${r.headingOffsetKm.toFixed(1)}km`);r.warning&&h.push(`\u26A0 ${r.warning}`),r.doorOpen&&(e.phase==="takeoff"||e.phase==="cruise"||e.phase==="approach")&&h.push("\u540E\u8231\u95E8\u655E\u5F00\uFF01"),r.roofHatchOpen&&!r.roofHatchTorn&&r.altitudeM>60&&r.speedKmh>270&&h.push(`\u673A\u9876\u8231\u76D6\u5373\u5C06\u88AB\u5439\u98DE (${(3-r.roofHatchOpenSec).toFixed(1)}s)`),r.skyHazard&&h.push(`${r.skyHazard.kind==="BIRDS"?"BIRDS AHEAD":"\u70ED\u6C14\u7403\u78B0\u649E\u9884\u8B66"} ${r.skyHazard.timer.toFixed(1)}s`),h.length>0&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.warningBanner.textContent=h.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderTasks(e);let c=e.phase==="briefing",l=e.phase==="debrief";this.el.briefingOverlay?.classList.toggle("hidden",!c),this.el.debriefOverlay?.classList.toggle("hidden",!l),c&&this._renderRouteBoard(e),l&&this.lastPhase!=="debrief"&&r.report&&this._renderDebriefReceipt(r.report),this.lastPhase=e.phase}_renderTasks(e){let t=this.el.taskList;if(!t)return;t.textContent="";let n=(s,r,a=!1)=>{let o=document.createElement("div");o.className=a?"task-item urgent":"task-item";let c=document.createElement("span");c.textContent=s;let l=document.createElement("strong");l.textContent=r,o.append(c,l),t.appendChild(o)};e.phase==="boarding"&&(n(e.flight.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u5FC5\u5907",e.flight.doorOpen),n("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","220km/h S\u62AC\u8F6E",!1));for(let s of e.hazards||[])n(`\u{1F525} ${s.label}`,s.zone==="roof"?"\u4E0A\u673A\u9876!":s.toolLabel,!0);e.microwave?.state==="ready"&&n("\u{1F371} \u5FAE\u6CE2\u7089\u70ED\u9910\u51FA\u7089","\u5FEB\u53D6\u51FA\u9632\u8D77\u706B!",!0);for(let s of e.passengers||[])s.lost||(s.stolenCash>0?n(`\u{1F4B0} ${s.seatLabel} \u5077\u94B1 $${s.stolenCash}`,"\u6309 R \u6247\u5DF4\u638C",!0):s.need?n(`${s.need.icon} ${s.seatLabel} ${s.need.label}`,`${Math.ceil(s.need.timer)}s`,s.need.timer<12):!s.buckled&&!s.taped&&e.flight.turbulence>.25&&n(`\u{1F513} ${s.seatLabel} \u6CA1\u7CFB\u5B89\u5168\u5E26`,"\u5FEB\u6263\u7D27",!0));t.children.length===0&&n("\u2728 \u5BA2\u8231\u6682\u65F6\u592A\u5E73","\u76EF\u7D27\u822A\u7EBF",!1)}_renderRouteBoard(e){if(!this.el.routeGrid||!this.el.briefingSub)return;let t=`${e.day}_${e.cycleFlight}_${e.currentAirport}`;if(this.lastRouteKey!==t){this.lastRouteKey=t,this.el.briefingSub.textContent=`\u5F53\u524D\u505C\u9760\uFF1A${e.currentAirport}  |  \u672C\u5468\u671F\u914D\u989D\uFF1A$${e.bankCash} / $${e.quota}\uFF08\u5269\u4F59 ${3-e.cycleFlight} \u8D9F\uFF09`,this.el.routeGrid.textContent="";for(let n of e.routeChoices||[]){let s=document.createElement("div");s.className="route-card";let r=document.createElement("h3");r.textContent=n.name;let a=document.createElement("div");a.className="mult",a.textContent=`\u7968\u4EF7\u500D\u7387 x${n.baseMultiplier.toFixed(2)}`;let o=document.createElement("div");o.className="danger-row",o.textContent=`\u5371\u9669\u7B49\u7EA7\uFF1A${"\u2620\uFE0F".repeat(n.danger)}  \xB7  ${n.weatherLabel}`;let c=document.createElement("div");c.className="meta",c.textContent=`\u822A\u7A0B ${n.distanceKm} km \xB7 \u4E58\u5BA2 ${n.passengers} \u4EBA \xB7 \u9884\u4ED8\u8D27\u8FD0 +$${n.upfrontFreight} \xB7 ${n.runwayNote}`;let l=document.createElement("button");l.className="primary-btn",l.type="button",l.textContent="\u7B7E\u6D3E\u8D77\u98DE \u2197",l.addEventListener("click",()=>{let h=!!this.el.aiToggle?.checked;this.cb.onSelectRoute?.(n.id,h)}),s.append(r,a,o,c,l),this.el.routeGrid.appendChild(s)}}}_renderDebriefReceipt(e){let t=this.el.receiptBox;if(!t)return;t.textContent="";let n=document.createElement("h2");n.textContent=`TRASH JETS \u7ED3\u7B97\u5C0F\u7968 \xB7 ${e.grade}`,t.appendChild(n);let s=(r,a,o="")=>{let c=document.createElement("div");c.className=o==="total"?"receipt-row total":"receipt-row";let l=document.createElement("span");l.textContent=r;let h=document.createElement("span");h.textContent=a,(o==="pos"||o==="neg")&&(h.className=o),c.append(l,h),t.appendChild(c)};s("\u9884\u4ED8\u8D27\u8FD0 (\u5760\u673A\u4E0D\u9000!)",`+$${e.upfrontFreight}`,"pos"),s("\u9001\u8FBE\u8D27\u8FD0\u5C3E\u6B3E",`+$${e.deliveryFreightPaid}`,"pos"),s("\u4E58\u5BA2\u7968\u4EF7\u6536\u5165",`+$${e.faresEarned}`,"pos"),s("\u5BA2\u8231\u670D\u52A1\u4E0E\u7EF4\u4FEE\u5C0F\u8D39",`+$${e.serviceEarned}`,"pos"),s("\u7740\u9646\u8BC4\u7EA7\u5956\u91D1",`+$${e.landingBonus}`,"pos"),s(`\u8239\u4F53\u7EF4\u4FEE (${e.hullDamagePct}% \u635F\u4F24)`,`-$${e.repairCost}`,"neg"),s("\u71C3\u6CB9\u8865\u7ED9\u8D39",`-$${e.fuelCost}`,"neg"),e.fines>0&&s("\u504F\u822A\u7A7A\u7BA1\u7F5A\u6B3E",`-$${e.fines}`,"neg"),e.lawsuits>0&&s(`\u4E58\u5BA2\u5438\u51FA\u8BC9\u8BBC\u8D39 (${e.lostPassengers}\u4EBA)`,`-$${e.lawsuits}`,"neg"),e.netSteal>0&&s("\u9B3C\u795F\u4E58\u5BA2\u672A\u8FFD\u56DE\u5931\u7A83",`-$${e.netSteal}`,"neg"),e.wreckFee>0&&s("\u5760\u673A\u6B8B\u9AB8\u4E0E\u8D54\u507F\u8D39",`-$${e.wreckFee}`,"neg"),e.waterRescue>0&&s("\u6D77\u4E0A\u8FEB\u964D\u6551\u63F4\u8D39",`-$${e.waterRescue}`,"neg"),s("\u672C\u8D9F\u51C0\u6536\u76CA",`${e.netFlightProfit>=0?"+":"-"}$${Math.abs(e.netFlightProfit)}`,"total"),s(`\u516C\u53F8\u8D26\u6237 / \u5468\u671F\u914D\u989D (${e.cycleFlight}/${e.flightsPerCycle})`,`$${e.bankCash} / $${e.quota}`,"total"),this.el.continueBtn&&(e.cycleEnded?this.el.continueBtn.textContent=e.quotaMet?"\u{1F389} \u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F \u2197":"\u{1F4B8} \u672A\u8FBE\u914D\u989D\u7834\u4EA7\uFF01\u91CD\u56DE Day 1 \u21BB":this.el.continueBtn.textContent="\u524D\u5F80\u4E0B\u4E00\u8D9F\u822A\u7EBF\u7B7E\u6D3E \u2197")}};var Yu={assets:"\u6B63\u5728\u52A0\u8F7D 3D \u8D44\u6E90\u2026",config:"\u6B63\u5728\u51C6\u5907\u673A\u8231\u914D\u7F6E\u2026",ticket:"\u6B63\u5728\u9A8C\u8BC1\u767B\u673A\u8D44\u683C\u2026",socket:"\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",handshake:"\u6B63\u5728\u540C\u6B65\u540C\u8231\u673A\u7EC4\u2026",scene:"\u6B63\u5728\u5E03\u7F6E 3D \u673A\u8231\u2026",frame:"\u6B63\u5728\u7ED8\u5236\u7B2C\u4E00\u5E27\u2026",ready:"\u673A\u8231\u5DF2\u51C6\u5907\u597D\uFF0C\u53EF\u4EE5\u8FDB\u5165\u3002",failed:"\u51C6\u5907\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4\u3002"};function Pi(i){let e=document.getElementById("cloud-startup");!e||!Yu[i]||["ready","failed"].includes(e.dataset.stage)||(e.dataset.stage=i,e.textContent=Yu[i],performance.mark(`cabin:startup:${i}`),window.dispatchEvent(new CustomEvent("cabin:startup",{detail:{stage:i,at:Math.round(performance.now())}})))}function rc(i){Pi("failed");let e=document.getElementById("cloud-enter");e&&(e.disabled=!0);let t=document.getElementById("cloud-error-message");t&&(t.textContent=i),document.getElementById("cloud-entry")?.classList.add("hidden"),document.getElementById("cloud-error")?.classList.remove("hidden")}async function Q0(){let i=document.getElementById("cabin-config"),e=!!i,t=e?JSON.parse(i.textContent):null;e&&Pi("config");let n=await _c();e&&Ao(n,t.layout);let s=document.getElementById("scene");s.tabIndex=0;let r=new vo,a=e?new dr(t,n):new ur(n,"\u673A\u957F \xB7 \u4F60"),o=null,c=null,l=t?.self??1,h=!e,u=!e,d=!0,f=!0,x=performance.now(),S=0,g=x,m=0,M=0,y="",_=document.getElementById("cloud-entry"),T=document.getElementById("cloud-enter"),w=document.getElementById("cloud-error"),p=document.getElementById("cloud-error-message"),E=new Mo({onSelectRoute:(z,k)=>{r.unlock(),U({type:"start_route",routeId:z,aiCrewEnabled:k})},onContinueDebrief:()=>U({type:"continue_debrief"}),onMuteToggle:z=>r.setMuted(z)});E.setMode(e?"cloud-training":"local",{roomCode:t?.code});let C=()=>a.getInteractionHint(D),R=()=>{let z=C();z&&z.type!=="hint"?U(z):e&&E.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\uFF0C\u518D\u6309 E\uFF1B\u9012\u4EA4\u65F6\u8BF7\u9762\u5411\u7A7A\u624B\u961F\u53CB")},D=new yo(s,{onUserGesture:()=>r.unlock(),onInteract:R,onPrimaryUse:()=>{let z=c?.players.find(K=>K.id===l),k=c?.items.find(K=>K.id===z?.held);!e&&["cork_blaster","megaphone"].includes(k?.kind)?U({type:"use_tool"}):R()},onGive:()=>{let z=C();z?.type==="give"?U(z):E.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u4E00\u540D\u7A7A\u624B\u961F\u53CB\uFF0C\u518D\u6309 G")},onDrop:()=>U({type:"drop"}),onSlap:()=>{e||(o?.triggerSlapAnim(),U({type:"slap"}))},onThrow:z=>{e||U({type:"throw",charge:z})},onAutopilot:()=>{e||U({type:"toggle_autopilot"})},onGear:()=>{e||U({type:"toggle_gear"})},onFlapsOrHatch:()=>{if(e)return;let z=c?.players.find(k=>k.id===l);U({type:z?.piloting?"toggle_flaps":"close_roof_hatch"})},onBroadcast:()=>{e||U({type:"pa_announce"})},onToggleHelp:()=>E.toggleHelp()});D.setMode(e?"cloud-training":"local");let F=()=>D.setEnabled(h&&u&&c&&!["briefing","debrief"].includes(c.phase));function P(){if(e&&!a.canSendInput())return;let z=c?.players.find(he=>he.id===l),k=D.sampleInput(!!z?.piloting);(!D.enabled||document.hidden)&&(k.forward=0,k.strafe=0);let K=a.sendInput(k);e&&!K&&D.seq--}function U(z){if(!h||!u)return;e&&P();let k=a.sendAction(z);e&&!k&&E.showToast("\u6682\u65F6\u65E0\u6CD5\u64CD\u4F5C\uFF0C\u8BF7\u7B49\u5F85\u540C\u6B65\u6216\u91CD\u65B0\u8FDE\u63A5"),e||o?.triggerUseAnim()}a.onStatus(z=>{e&&z.startupStage&&Pi(z.startupStage),h=!!z.connected,E.setNetStatus(z),F(),e&&!h&&(T&&(T.disabled=!0),u&&p&&(p.textContent=z.label,w?.classList.remove("hidden"),document.getElementById("cloud-retry")?.classList.toggle("hidden",!!z.terminal)))}),a.onResult(z=>{E.showActionResult(z),e&&z.ok&&(o?.triggerUseAnim(),r.play("pickup"))}),a.onState(z=>{c=z,F();for(let k of z.events||[])o?.handleEvents([k]),k.sound&&r.play(k.sound),k.toast&&E.showToast(k.toast)}),document.getElementById("cloud-retry")?.addEventListener("click",()=>location.reload()),T?.addEventListener("click",()=>{!h||!o||(u=!0,_.classList.add("hidden"),r.unlock(),F(),s.focus(),s.requestPointerLock?.()?.catch?.(()=>{}))}),window.addEventListener("pagehide",()=>{d=!1,a.disconnect()},{once:!0}),window.addEventListener("pageshow",z=>{z.persisted&&location.reload()});let X;try{X=await a.connect()}catch(z){throw p&&(p.textContent=z.message),_?.classList.add("hidden"),w?.classList.remove("hidden"),z}l=X.selfId;let J=c?.players.find(z=>z.id===l);e&&(Ao(n,X.layout),D.seq=J?.ack??0,D.yaw=J?.yaw??0,D.pitch=J?.pitch??-.05),e&&(Pi("scene"),await new Promise(z=>setTimeout(z,0)));try{o=new _o(s,n)}catch(z){throw a.disconnect(),z}e&&Pi("frame"),F();function W(z){if(!d)return;m++,z-g>=1e3&&(M=Math.round(m*1e3/(z-g)),m=0,g=z);let k=Math.min(.05,(z-x)/1e3);if(x=z,c){S+=k,S>=.05&&(S%=.05,P());let K=e?a.getRenderState(k,D):c,he=K.players.find(ce=>ce.id===l);r.updateAmbience({throttle:K.flight.throttle,turbulence:K.flight.turbulence,onRoof:he?.zone==="roof",doorOpen:K.flight.doorOpen,airborne:["cruise","approach"].includes(K.phase)});let ve=e?0:D.getThrowCharge(),ke=C();E.update(K,l,ke,ve);let Z=K.players.filter(ce=>ce.connected).length,$=document.getElementById("cloud-summary"),te=`${Z} / 6 \u4EBA\u5728\u7EBF \xB7 ${K.transfers} \u6B21\u6210\u529F\u9012\u4EA4 \xB7 ${M||"\u2014"} FPS`;$&&te!==y&&($.textContent=te,y=te);try{o.render(K,l,ve,k,ke?.type==="grab"?ke.item:null)}catch(ce){if(!f||!e)throw ce;d=!1,a.disconnect(),rc("3D \u753B\u9762\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u652F\u6301 WebGL \u7684\u6D4F\u89C8\u5668\u3002");return}f&&(f=!1,e&&h&&(Pi("ready"),T&&(T.disabled=!1,T.textContent="\u8FDB\u5165 3D \u673A\u8231")))}requestAnimationFrame(W)}requestAnimationFrame(W)}Q0().catch(i=>{console.error("\u673A\u8231\u542F\u52A8\u5931\u8D25:",i.message);let e=document.getElementById("net-status");e&&(e.textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${i.message}`),rc(i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
