var Fn={step:.05,width:3.8,length:15,height:2.65,radius:.23,speed:2.55,roofSpeed:2.05,crouchSpeed:1.25,reach:2.1,giveReach:1.95,slapReach:2.05,seatRows:[-3.7,-1.8,.1,2],seatCols:[-1.48,-.91,.91,1.48],seatCollider:{width:.55,depth:.86},counters:[{id:"counter_left",x:-1.32,z:4.7,width:.86,depth:1.85,height:.92},{id:"counter_right",x:1.32,z:4.7,width:.86,depth:1.85,height:.92}],bulkheadWalls:[{id:"bulkhead_left",x:-1.21,z:-5.35,width:1.38,depth:.24},{id:"bulkhead_right",x:1.21,z:-5.35,width:1.38,depth:.24}],cockpitConsole:{id:"cockpit_console",x:0,z:-6.95,width:3.4,depth:.65},spawns:[[-.32,5.85],[.32,5.85],[-.32,6.45],[.32,6.45],[-.32,5.15],[.32,5.15]],roofBounds:{fuselage:{minX:-1.35,maxX:1.35,minZ:-5.6,maxZ:6.8},wings:{minX:-5.5,maxX:5.5,minZ:-2.15,maxZ:.75},y:2.74},stations:{pilotSeat:{id:"pilot_seat",name:"\u9A7E\u9A76\u4F4D",x:-.42,y:.95,z:-6.15,reach:1.95},cabinDoor:{id:"cabin_door",name:"\u767B\u673A\u8231\u95E8",x:-1.72,y:1.15,z:6.1,reach:2.05},roofHatch:{id:"roof_hatch",name:"\u673A\u9876\u68C0\u4FEE\u68AF",x:0,y:1.65,z:6.65,reach:2.15},microwave:{id:"microwave",name:"\u914D\u9910\u5FAE\u6CE2\u7089",x:1.28,y:1.22,z:5.32,reach:1.95},fuseBox:{id:"fuse_box",name:"\u673A\u5C3E\u914D\u7535\u7BB1",x:-1.68,y:1.32,z:6.72,reach:2.05},register:{id:"register",name:"\u7968\u52A1\u6536\u94F6\u53F0",x:1.26,y:1,z:3.92,reach:1.9}},crewPalette:[{name:"\u673A\u957F\u84DD",coat:"#2563eb",accent:"#facc15",hat:"captain"},{name:"\u4E58\u52A1\u7EA2",coat:"#e11d48",accent:"#fde047",hat:"beret"},{name:"\u7A7A\u7BA1\u7EFF",coat:"#059669",accent:"#fef08a",hat:"headset"},{name:"\u673A\u52A1\u6A59",coat:"#ea580c",accent:"#ffffff",hat:"cap"},{name:"\u7D2B\u7F57\u5170",coat:"#7c3aed",accent:"#f9a8d4",hat:"beret"},{name:"\u6D77\u6E7E\u9752",coat:"#0891b2",accent:"#bef264",hat:"cap"}]};var Aa={flightsPerCycle:3,quotas:[1500,3800,6250,9500],startAirport:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",airports:[{id:"flatville",name:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",shortName:"Flatville",runwayNote:"\u8D85\u957F\u5E73\u5766\u519C\u7530\u8DD1\u9053 (920m)",skyTheme:"sunny",baseMultiplier:2.55,danger:1,distanceKm:24,runwayLengthM:920,mountainHeightM:0,turbulenceStrength:.42,hazardRate:.6,weatherLabel:"\u6674\u6717\u5FAE\u98CE",passengers:6,upfrontFreight:240,deliveryFreight:240},{id:"yeehaw",name:"\u725B\u4ED4\u8349\u539F\u673A\u573A (Yeehaw Intl)",shortName:"Yeehaw",runwayNote:"\u5F00\u9614\u5927\u8349\u539F\u5BBD\u8DD1\u9053 (860m)",skyTheme:"sunset",baseMultiplier:3.1,danger:2,distanceKm:29,runwayLengthM:860,mountainHeightM:700,turbulenceStrength:.58,hazardRate:.8,weatherLabel:"\u9635\u98CE\u6A2A\u6D41",passengers:7,upfrontFreight:310,deliveryFreight:310},{id:"dusty_gulch",name:"\u98CE\u6C99\u5CE1\u8C37 (Dusty Gulch)",shortName:"Dusty Gulch",runwayNote:"\u5E72\u71E5\u7EA2\u5CA9\u5CE1\u8C37\u8DD1\u9053 (800m)",skyTheme:"sunset",baseMultiplier:3.35,danger:2,distanceKm:31,runwayLengthM:800,mountainHeightM:1100,turbulenceStrength:.72,hazardRate:.9,weatherLabel:"\u6C99\u5C18\u6C14\u7A74",passengers:7,upfrontFreight:340,deliveryFreight:340},{id:"coconut_strip",name:"\u6930\u6797\u6CE5\u571F\u8DD1\u9053 (Coconut Strip)",shortName:"Coconut",runwayNote:"\u70ED\u5E26\u7FA4\u5C71\u73AF\u7ED5\u77ED\u6CE5\u9053 (740m)",skyTheme:"storm",baseMultiplier:4.05,danger:3,distanceKm:35,runwayLengthM:740,mountainHeightM:1450,turbulenceStrength:.88,hazardRate:1.15,weatherLabel:"\u70ED\u5E26\u96F7\u66B4 + \u98DE\u9E1F",passengers:8,upfrontFreight:420,deliveryFreight:420},{id:"mount_regret",name:"\u6094\u6068\u96EA\u5CF0 (Mount Regret)",shortName:"Mt. Regret",runwayNote:"\u51B0\u96EA\u8986\u76D6\u9AD8\u6D77\u62D4\u6ED1\u9053 (660m \xB7 \u6613\u6253\u6ED1)",skyTheme:"arctic",baseMultiplier:4.65,danger:4,distanceKm:39,runwayLengthM:660,mountainHeightM:1850,turbulenceStrength:.95,hazardRate:1.35,weatherLabel:"\u66B4\u96EA + \u673A\u7FFC\u7ED3\u51B0",passengers:9,upfrontFreight:480,deliveryFreight:480},{id:"fort_forgotten",name:"\u9057\u5FD8\u5E9F\u5821 (Fort Forgotten)",shortName:"Fort Forgotten",runwayNote:"\u5E9F\u5F03\u7834\u635F\u6781\u7AEF\u9669\u9053 (640m)",skyTheme:"night_storm",baseMultiplier:5.45,danger:5,distanceKm:42,runwayLengthM:640,mountainHeightM:2100,turbulenceStrength:1,hazardRate:1.55,weatherLabel:"\u591C\u822A\u96F7\u66B4 + \u5168\u5458\u53D1\u75AF",passengers:10,upfrontFreight:510,deliveryFreight:510}],paLines:["\u5404\u4F4D\u4E58\u5BA2\uFF0C\u8FD9\u91CC\u662F\u673A\u957F\u5E7F\u64AD\uFF1A\u5DE6\u5F15\u64CE\u53EA\u662F\u5728\u70E4\u68C9\u82B1\u7CD6\uFF0C\u8BF7\u52FF\u60CA\u614C\u3002","\u6B22\u8FCE\u4E58\u5750\u5783\u573E\u822A\u7A7A\uFF01\u6211\u4EEC\u7684\u5B89\u5168\u5E26\u662F\u7528\u80F6\u5E26\u548C\u4FE1\u5FF5\u7CFB\u7D27\u7684\u3002","\u524D\u65B9\u9884\u8BA1\u6709\u8F7B\u5FAE\u98A0\u7C38\uFF0C\u6CA1\u7CFB\u5B89\u5168\u5E26\u7684\u4E58\u5BA2\u8BF7\u51C6\u5907\u4F53\u9A8C\u96F6\u91CD\u529B\u3002","\u53CB\u60C5\u63D0\u793A\uFF1A\u8BF7\u4E0D\u8981\u5728 2000 \u7C73\u9AD8\u7A7A\u5C1D\u8BD5\u6253\u5F00\u7D27\u6025\u9003\u751F\u95E8\u900F\u98CE\u3002","\u4ECA\u65E5\u7279\u4F9B\u70ED\u9910\u5DF2\u5728\u5FAE\u6CE2\u7089\u91CC\u65CB\u8F6C\uFF0C\u5E0C\u671B\u4E58\u52A1\u5458\u8BB0\u5F97\u6309\u65F6\u62FF\u51FA\u6765\u3002","\u5982\u679C\u60A8\u770B\u5230\u7A97\u5916\u6709\u4EBA\u5728\u673A\u7FFC\u4E0A\u6325\u9524\u5B50\uFF0C\u90A3\u662F\u6211\u4EEC\u7684\u91D1\u724C\u673A\u52A1\u3002","\u7A7A\u8B66\u63D0\u9192\u5404\u4F4D\uFF1A\u8BF7\u52FF\u5077\u62FF\u6536\u94F6\u53F0\u949E\u7968\uFF0C\u672C\u822A\u73ED\u652F\u6301\u4EBA\u5DE5\u6247\u5DF4\u638C\u8FFD\u503A\u3002","\u597D\u6D88\u606F\uFF0C\u6211\u4EEC\u8FD8\u5728\u822A\u7EBF\u4E0A\uFF01\u574F\u6D88\u606F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u521A\u624D\u53F9\u4E86\u53E3\u6C14\u3002","\u672C\u822A\u73ED\u627F\u8BFA\u51C6\u70B9\u5230\u8FBE\u2014\u2014\u81F3\u4E8E\u964D\u843D\u58F0\u97F3\u5927\u4E0D\u5927\uFF0C\u5168\u770B\u673A\u957F\u5FC3\u60C5\u3002","\u8BF7\u7CFB\u597D\u5B89\u5168\u5E26\u3001\u6536\u8D77\u5C0F\u684C\u677F\uFF0C\u5982\u679C\u770B\u5230\u98DE\u9E1F\u8BF7\u5411\u5B83\u4EEC\u5FAE\u7B11\u3002"]};var Ra={items:[{id:"coffee",kind:"coffee",name:"\u70ED\u5496\u5561",category:"service",infinite:!0,x:1.26,y:.99,z:4.18,color:"#6f4e37"},{id:"soda",kind:"soda",name:"\u51B0\u9547\u6C7D\u6C34",category:"service",infinite:!0,x:1.26,y:.99,z:4.62,color:"#0ea5e9"},{id:"frozen_meal",kind:"frozen_meal",name:"\u51B7\u51BB\u822A\u7A7A\u9910",category:"service",infinite:!0,x:1.26,y:.99,z:5.06,color:"#93c5fd"},{id:"pillow",kind:"pillow",name:"\u4E91\u6735\u62B1\u6795",category:"service",infinite:!0,x:-1.26,y:.99,z:4.02,color:"#f472b6"},{id:"extinguisher",kind:"extinguisher",name:"\u706D\u706B\u5668",category:"tool",infinite:!1,x:-1.26,y:1.04,z:4.46,color:"#dc2626"},{id:"mop",kind:"mop",name:"\u6E05\u6D01\u62D6\u628A",category:"tool",infinite:!1,x:-1.26,y:1.02,z:4.86,color:"#38bdf8"},{id:"ice_hammer",kind:"ice_hammer",name:"\u7834\u51B0\u9524",category:"tool",infinite:!1,x:-1.26,y:1,z:5.2,color:"#f59e0b"},{id:"duct_tape",kind:"duct_tape",name:"\u94F6\u8272\u80F6\u5E26",category:"tool",infinite:!1,x:-1.26,y:.99,z:5.5,color:"#cbd5e1"},{id:"cork_blaster",kind:"cork_blaster",name:"\u8F6F\u6728\u585E\u67AA",category:"gag",infinite:!1,x:1.26,y:1,z:5.52,color:"#f97316"},{id:"megaphone",kind:"megaphone",name:"\u5927\u5587\u53ED",category:"gag",infinite:!1,x:1.26,y:1.02,z:3.84,color:"#eab308"}],serviceNeeds:[{kind:"coffee",label:"\u70ED\u5496\u5561",icon:"\u2615",reward:45,duration:44},{kind:"soda",label:"\u51B0\u9547\u6C7D\u6C34",icon:"\u{1F964}",reward:38,duration:42},{kind:"hot_meal",label:"\u70ED\u822A\u7A7A\u9910",icon:"\u{1F371}",reward:75,duration:52},{kind:"pillow",label:"\u4E91\u6735\u62B1\u6795",icon:"\u{1F6CF}\uFE0F",reward:42,duration:44}],microwave:{cookSeconds:7,burnSeconds:12.5}};var Ca={archetypes:[{id:"nervous_flyer",name:"\u80C6\u5C0F\u4E58\u5BA2",baseFare:68,shirt:"#3b82f6",hair:"#451a03",skin:"#ffdbac",accessory:"glasses",note:"\u4E00\u9047\u98A0\u7C38\u5C31\u89E3\u5B89\u5168\u5E26\u5C16\u53EB\u4E71\u8DD1",unbuckleOnTurbulence:.85,wanderChance:.45},{id:"truth_seeker",name:"\u771F\u76F8\u8FFD\u5BFB\u8005",baseFare:82,shirt:"#7c3aed",hair:"#1e293b",skin:"#f1c27d",accessory:"tinfoil",note:"\u603B\u60F3\u5077\u5077\u53BB\u62C9\u7D27\u6025\u8231\u95E8\u9A8C\u8BC1\u5730\u5E73\u8BF4",unbuckleOnTurbulence:.55,wanderChance:.7},{id:"air_marshal",name:"\u4FBF\u8863\u7A7A\u8B66",baseFare:74,shirt:"#1e3a5f",hair:"#0f172a",skin:"#e0ac69",accessory:"shades",note:"\u5E2E\u62BC\u4E71\u8DD1\u4E58\u5BA2\uFF1B\u6EE1\u610F\u5EA6<22%\u4F1A\u53CD\u624B\u902E\u6355\u4F60",unbuckleOnTurbulence:.05,wanderChance:0},{id:"shifty_character",name:"\u9B3C\u795F\u4E58\u5BA2",baseFare:108,shirt:"#374151",hair:"#111827",skin:"#f1c27d",accessory:"fedora",note:"\u8D81\u6CA1\u4EBA\u5077\u5077\u6478\u8D70$20\uFF0C\u6309R\u6247\u5DF4\u638C\u53EF\u6253\u56DE",unbuckleOnTurbulence:.35,wanderChance:.25},{id:"sunburnt_tourist",name:"\u6652\u4F24\u6E38\u5BA2",baseFare:62,shirt:"#ec4899",hair:"#fbbf24",skin:"#fca5a5",accessory:"cap",note:"\u80C3\u5F88\u8106\u5F31\uFF0C\u98A0\u7C38\u65F6\u5BB9\u6613\u5236\u9020\u7EFF\u6CE1\u6C61\u6E0D",unbuckleOnTurbulence:.3,wanderChance:.15},{id:"bulk_bro",name:"\u589E\u808C\u58EE\u6C49",baseFare:88,shirt:"#10b981",hair:"#78350f",skin:"#d99b66",accessory:"headband",note:"\u75AF\u72C2\u60F3\u5403\u70ED\u822A\u7A7A\u9910\uFF0C\u997F\u4E86\u4F1A\u72C2\u8E81",unbuckleOnTurbulence:.25,wanderChance:.2}],rules:{tapeSatisfactionPenalty:8,slapInnocentPenalty:12,airMarshalArrestMood:22,airMarshalPatrolCooldown:16,airMarshalArrestDuration:5,shiftyStealAmount:20,shiftyStealInterval:24,lawsuitPerLostPassenger:180}};var Ec={types:{cabin_fire:{label:"\u5BA2\u8231\u8D77\u706B",zone:"cabin",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.75,reward:70,disablesAutopilot:!1},vomit:{label:"\u6655\u673A\u6C61\u6E0D",zone:"cabin",tool:"mop",toolLabel:"\u6E05\u6D01\u62D6\u628A",hullDps:0,moodDps:.9,reward:40,disablesAutopilot:!1},hull_breach:{label:"\u8237\u7A97\u7834\u6D1E",zone:"cabin",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:.35,suction:!0,reward:80,disablesAutopilot:!1},power_out:{label:"\u5BA2\u8231\u8DF3\u95F8\u65AD\u7535",zone:"cabin",tool:null,toolLabel:"\u7A7A\u624B\u5408\u7535\u95F8",hullDps:0,reward:65,disablesAutopilot:!0},engine_fire:{label:"\u673A\u7FFC\u5F15\u64CE\u8D77\u706B",zone:"roof",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.9,reward:120,disablesAutopilot:!0},wing_ice:{label:"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0",zone:"roof",tool:"ice_hammer",toolLabel:"\u7834\u51B0\u9524",hullDps:.15,reward:100,disablesAutopilot:!0},antenna_broken:{label:"\u673A\u9876\u5929\u7EBF\u6298\u65AD",zone:"roof",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:0,reward:95,disablesAutopilot:!0}},roofHatchTear:{minAltitudeM:60,minSpeedKmh:270,tearSeconds:3},costs:{hullRepairPerPercent:8,crashWreckFee:600,waterRescueFee:480,offCourseFineNear:20,offCourseFineFar:40}};var ur=null;async function wc(){if(ur)return ur;let i=["A","B","C","D"],e=Fn.seatRows.flatMap((o,a)=>Fn.seatCols.map((c,l)=>({id:`seat_${a+1}${i[l]}`,label:`${a+1}${i[l]}`,x:c,z:o,side:c<0?-1:1,aisleX:c<0?-.45:.45}))),t=[...e.map(o=>({x:o.x,z:o.z,width:Fn.seatCollider.width,depth:Fn.seatCollider.depth})),...Fn.counters,...Fn.bulkheadWalls,Fn.cockpitConsole],n=Object.fromEntries(Ra.items.map(o=>[o.id,o])),s=Object.fromEntries(Ca.archetypes.map(o=>[o.id,o])),r=Object.fromEntries(Aa.airports.map(o=>[o.id,o]));return ur={layout:{...Fn,seats:e,colliders:t},routes:{...Aa,airportsById:r},items:{...Ra,itemsById:n},passengers:{...Ca,archetypesById:s},hazards:Ec},ur}function Ia(i,e){if(!e)throw new Error("\u7F3A\u5C11\u670D\u52A1\u5668\u673A\u8231\u5E03\u5C40\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");let t=i.layout,n=[...e.seats,...e.counters];return i.layout={...t,...e,stations:{...t.stations,...e.stations},seats:e.seats.map((s,r)=>({...t.seats[r],...s})),bulkheadWalls:e.bulkheadWalls||e.colliders.filter(s=>!n.some(r=>r.x===s.x&&r.z===s.z))},i}function Tc(i=133742){let e=i>>>0;function t(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}return{next:t,range(n,s){return n+t()*(s-n)},int(n,s){return Math.floor(n+t()*(s-n+1))},chance(n){return t()<n},pick(n){return!n||n.length===0?null:n[Math.floor(t()*n.length)]},shuffle(n){let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}}}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Pa(i,e,t){let n=t.fuselage,s=t.wings,r=i>=n.minX&&i<=n.maxX&&e>=n.minZ&&e<=n.maxZ,o=i>=s.minX&&i<=s.maxX&&e>=s.minZ&&e<=s.maxZ;return r||o}function gs(i,e,t,n=[],s=null){let r=t.radius;if(Math.abs(i)>t.width/2-r-.06||Math.abs(e)>t.length/2-r-.16)return!1;for(let o of t.colliders){let a=je(i,o.x-o.width/2,o.x+o.width/2),c=je(e,o.z-o.depth/2,o.z+o.depth/2);if((i-a)**2+(e-c)**2<r*r)return!1}for(let o of n)if(o.id!==s&&o.connected&&o.zone==="cabin"&&!o.piloting&&!o.overboard&&(i-o.x)**2+(e-o.z)**2<(r*1.8)**2)return!1;return!0}function Ac(i,e,t,n,s,r){if(i.overboard||i.piloting)return{fellOff:!1};if(i.arrestedTimer>0)return{fellOff:!1};let o=je(i.forward||0,-1,1),a=je(i.strafe||0,-1,1),c=Math.max(1,Math.hypot(o,a)),l=i.zone==="roof"?t.roofSpeed:t.speed;i.crouching&&(l=t.crouchSpeed);let h=0;i.zone==="roof"&&n.speedKmh>120&&(h=(Math.sin(r*.09)*.65+Math.cos(r*.04)*.35)*(.45+n.turbulence*.95)*(i.crouching?.25:1));let u=((-Math.sin(i.yaw)*o+Math.cos(i.yaw)*a)*l/c+h)*e,d=(-Math.cos(i.yaw)*o-Math.sin(i.yaw)*a)*l/c*e;if(i.zone==="roof"){let f=i.x+u,x=i.z+d;return Pa(f,x,t.roofBounds)?(i.x=f,i.z=x,i.y=t.roofBounds.y,{fellOff:!1}):i.crouching?(Pa(f,i.z,t.roofBounds)&&(i.x=f),Pa(i.x,x,t.roofBounds)&&(i.z=x),{fellOff:!1}):(i.x=f,i.z=x,{fellOff:!0})}return gs(i.x+u,i.z,t,s,i.id)&&(i.x+=u),gs(i.x,i.z+d,t,s,i.id)&&(i.z+=d),i.y=0,{fellOff:!1}}function Yn(i,e,t,n){let s=e-i.x,r=t-i.z,o=Math.hypot(s,r);return o>n?!1:o<.45?!0:(-Math.sin(i.yaw)*s-Math.cos(i.yaw)*r)/o>=.16}function Rc(i,e){let{layout:t}=i.config,n=9.8;for(let s=i.projectiles.length-1;s>=0;s--){let r=i.projectiles[s];r.age+=e,r.vy-=n*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let o=!1;for(let l of i.passengers){if(l.lost)continue;if(Math.hypot(r.x-l.x,r.z-l.z)<.55&&r.y>=.25&&r.y<=1.9){o=!0,r.kind==="cork"?(l.wandering=!1,l.x=l.seatX,l.z=l.seatZ,l.buckled=!0,l.slapStunTimer=1.6,l.expression="panic",i.emitEvent("boing",`\u8F6F\u6728\u585E\u7CBE\u51C6\u547D\u4E2D ${l.seatLabel} ${l.name}\uFF01\u77AC\u95F4\u8001\u5B9E\u5750\u597D\uFF01`,{x:l.x,y:1.3,z:l.z})):(l.slapStunTimer=1.2,l.expression="panic",l.mood=je(l.mood-6,0,100),i.emitEvent("bonk",`${l.seatLabel} \u88AB\u98DE\u6765\u7684\u7269\u54C1\u7838\u5230\uFF1A\u201C\u54CE\u54DF\uFF01\u201D`,{x:l.x,y:1.3,z:l.z}));break}}if(!o&&r.itemId){for(let l of i.players.values())if(!(l.id===r.ownerId||l.held||l.piloting||l.overboard||l.zone!==r.zone)&&Math.hypot(r.x-l.x,r.z-l.z)<.65&&r.y>=.4&&r.y<=1.8){let h=i.items.get(r.itemId);h&&(h.owner=l.id,l.held=h.id,i.transfers++,i.emitEvent("success",`${l.name} \u7A7A\u4E2D\u7A33\u7A33\u63A5\u4F4F\u4E86 ${h.name}\uFF01`)),o=!0,r.caught=!0;break}}let a=r.zone==="roof"?t.roofBounds.y+.08:.12,c=Math.abs(r.x)>t.width/2-.15||Math.abs(r.z)>t.length/2-.2;if(o||r.y<=a||c||r.age>3.5){if(r.itemId&&!r.caught){let l=i.items.get(r.itemId);if(l)if(l.category==="service")i.items.delete(l.id);else{let h=!c&&r.zone==="cabin"&&gs(r.x,r.z,t);l.owner=null,l.x=h?r.x:l.homeX,l.y=h?a:l.homeY,l.z=h?r.z:l.homeZ}}i.projectiles.splice(s,1)}}}function La(i,e,t,n){let s=i.runwayLengthM||840;return{day:e,cycleFlight:t,originAirport:n,destAirport:i.name,routeId:i.id,doorOpen:!0,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,engineHeat:0,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,offCourseSec:0,distanceRemainingKm:i.distanceKm,totalDistanceKm:i.distanceKm,runwayLengthM:s,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:Math.round(s*.84),bellyLanding:!1,touchdownSpeedKmh:0,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!0,seatbeltSign:!0,powerOn:!0,turbulence:0,turbulenceTimer:0,skyHazard:null,warning:null,warningTimer:0,paCooldown:0,lastPaText:"",upfrontFreight:i.upfrontFreight,deliveryFreight:i.deliveryFreight,serviceEarned:0,fines:0,stolenCash:0,recoveredCash:0,lawsuits:0,lostPassengers:0,servedCount:0,buckledCount:0,repairedCount:0,slapCount:0,elapsedSec:0,report:null}}function Cc(i){let e=i.flight;return e.powerOn?i.hazards.some(t=>t.kind==="antenna_broken")?"\u673A\u9876\u5929\u7EBF\u6298\u65AD\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5931\u6548\uFF01":i.hazards.some(t=>t.kind==="engine_fire")?"\u5F15\u64CE\u8D77\u706B\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5F3A\u5236\u65AD\u5F00\uFF01":i.hazards.some(t=>t.kind==="wing_ice")?"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.turbulence>.86||e.altitudeM>150&&e.speedKmh<155?"\u5F3A\u6C14\u6D41\u6216\u4F4E\u901F\u5931\u901F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":Math.abs(e.rollDeg)>40||Math.abs(e.headingOffsetKm)>4.6?"\u5761\u5EA6\u8FC7\u5927\u6216\u4E25\u91CD\u504F\u822A\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.distanceRemainingKm<=9?"\u8DDD\u79BB\u8DD1\u9053\u4E0D\u8DB3 9km\uFF0C\u8BF7\u624B\u52A8\u8FDB\u8FD1\u964D\u843D\uFF01":null:"\u5168\u8231\u65AD\u7535\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5DF2\u65AD\u5F00\uFF01"}function Ic(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5148\u5165\u5EA7\u9A7E\u9A76\u4F4D"};if(i.phase==="rollout")return{ok:!1,message:"\u5DF2\u5728\u8DD1\u9053\u6ED1\u884C\uFF0C\u8BF7\u6309 Ctrl/Space \u5239\u8F66\uFF01"};if(t.autopilot)return t.autopilot=!1,i.emitEvent("chime","\u5DF2\u5207\u56DE\u624B\u52A8\u9A7E\u9A76"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 OFF"};if(i.phase==="boarding"||t.altitudeM<220)return{ok:!1,message:"\u9700\u722C\u5347\u81F3 220m \u4EE5\u4E0A\u624D\u80FD\u5F00\u542F\u81EA\u52A8\u9A7E\u9A76"};let n=Cc(i);return n?{ok:!1,message:n}:(t.autopilot=!0,i.emitEvent("chime","\u81EA\u52A8\u9A7E\u9A76\u5DF2\u5F00\u542F\uFF01\u73B0\u5728\u53EF\u79BB\u5EA7\u53BB\u7167\u987E\u5BA2\u8231"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 ON"})}function Pc(i,e){return e.piloting?i.phase==="rollout"||i.phase==="boarding"?{ok:!1,message:"\u5730\u9762\u6ED1\u884C\u65F6\u65E0\u6CD5\u6536\u653E\u8D77\u843D\u67B6"}:(i.flight.gearDown=!i.flight.gearDown,i.emitEvent("click",i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B (GEAR DOWN)":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77 (GEAR UP)"),{ok:!0,message:i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u8D77\u843D\u67B6"}}function Lc(i,e){return e.piloting?(i.flight.flapsDown=!i.flight.flapsDown,i.emitEvent("click",i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00 (FLAPS ON)":"\u895F\u7FFC\u5DF2\u6536\u56DE (FLAPS OFF)"),{ok:!0,message:i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00":"\u895F\u7FFC\u5DF2\u6536\u56DE"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u895F\u7FFC"}}function Dc(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u6309 B \u53D1\u8D77\u673A\u957F\u5E7F\u64AD"};if(t.paCooldown>0)return{ok:!1,message:`\u673A\u957F\u5E7F\u64AD\u51B7\u5374\u4E2D (${Math.ceil(t.paCooldown)}s)`};let n=i.rng.pick(i.config.routes.paLines);t.paCooldown=20,t.lastPaText=n;for(let s of i.passengers)s.lost||(s.mood=je(s.mood+4,0,100));return i.emitEvent("pa",`\u{1F4E2} \u673A\u957F\u5E7F\u64AD\uFF1A${n}`),{ok:!0,message:"\u5DF2\u5E7F\u64AD\u5168\u8231 (+4 \u6EE1\u610F\u5EA6)"}}function Nc(i,e){let t=i.flight,n=i.route,s=i.config.hazards.costs;t.elapsedSec+=e,t.paCooldown>0&&(t.paCooldown=Math.max(0,t.paCooldown-e)),t.warningTimer>0&&(t.warningTimer-=e,t.warningTimer<=0&&(t.warning=null));let r=Array.from(i.players.values()).find(u=>u.piloting),o=i.hazards.some(u=>u.kind==="engine_fire"),a=i.hazards.some(u=>u.kind==="wing_ice");if(i.phase==="rollout"){t.altitudeM=0,t.verticalSpeedMps=0,t.pitchDeg+=(0-t.pitchDeg)*5*e,t.rollDeg+=(0-t.rollDeg)*6*e,t.autopilot=!1;let u=!!(r&&(r.pilotThrottle<0||r.pilotBrake));t.braking=u,r&&r.pilotThrottle>0?t.throttle=je(t.throttle+r.pilotThrottle*.6*e,0,1):u?t.throttle=Math.max(0,t.throttle-1.8*e):t.throttle=Math.max(0,t.throttle-.5*e),r&&(t.headingOffsetKm=je(t.headingOffsetKm+(r.pilotRoll||0)*.16*e,-3.5,3.5));let d=n.skyTheme==="arctic",f=u?d?36:62:11,x=t.bellyLanding?24:0,b=t.throttle*55-f-x;if(t.speedKmh=Math.max(0,t.speedKmh+b*e),t.runwayPosM+=t.speedKmh/3.6*e,t.distanceRemainingKm=Math.max(0,(t.runwayLengthM-t.runwayPosM)/1e3),t.bellyLanding&&t.speedKmh>30&&i.tick%10===0&&(t.hull=Math.max(0,t.hull-2)),Math.abs(t.headingOffsetKm)>1.85&&t.speedKmh>40){t.hull=Math.max(0,t.hull-35),hn(i,"crash");return}if(t.runwayPosM>=t.runwayLengthM){t.speedKmh>22?(t.hull=Math.max(0,t.hull-55),hn(i,"overrun")):hn(i,"runway");return}if(t.speedKmh<=3.5){hn(i,"runway");return}return}if(t.braking=!1,r){if(t.throttle=je(t.throttle+(r.pilotThrottle||0)*.55*e,0,1),t.boost=!!(r.pilotBoost&&t.throttle>.85&&t.fuel>2&&i.phase!=="approach"),!t.autopilot){let u=(r.pilotPitch||0)*15,d=(r.pilotRoll||0)*28;t.pitchDeg+=(u-t.pitchDeg)*3.8*e,t.rollDeg+=(d-t.rollDeg)*4.2*e}}else t.boost=!1,t.autopilot||(t.rollDeg*=1-1.2*e);if(t.autopilot){let u=Cc(i);if(u)t.autopilot=!1,t.warning="AP_OFF",t.warningTimer=4,i.emitEvent("alarm",u);else{let f=Math.max(1500,(n.mountainHeightM||0)+450)-t.altitudeM;t.pitchDeg+=(je(f*.025,-8,8)-t.pitchDeg)*2.5*e;let x=je(-t.headingOffsetKm*10,-14,14);t.rollDeg+=(x-t.rollDeg)*2.4*e,t.throttle=je(t.throttle+(.72-t.throttle)*e,0,1)}}t.boost?(t.engineHeat+=18*e,t.engineHeat>=100&&!o&&(t.engineHeat=0,i.spawnSpecificHazard("engine_fire"))):t.engineHeat=Math.max(0,t.engineHeat-10*e);let c=(t.gearDown?.14:0)+(t.flapsDown?.11:0)+(a?.22:0)+(o?.24:0),l=t.fuel>0?t.throttle*(t.boost?550:440):0,h=Math.max(0,l*(1-c)-t.pitchDeg*3.5);if(t.speedKmh+=(h-t.speedKmh)*.85*e,i.phase==="boarding"&&t.throttle>.22&&(i.phase="takeoff",t.doorOpen?(t.warning="DOOR_OPEN",t.warningTimer=4,i.emitEvent("alarm","\u8B66\u544A\uFF1A\u540E\u767B\u673A\u8231\u95E8\u6CA1\u5173\u5C31\u5F00\u59CB\u6ED1\u8DD1\u4E86\uFF01")):i.emitEvent("chime","\u8DD1\u9053\u52A0\u901F\u4E2D\uFF01\u8FBE\u5230 220 km/h \u540E\u6309 S \u62C9\u8D77\u673A\u5934\u8D77\u98DE\uFF01")),i.phase==="takeoff"&&(t.speedKmh>=210&&t.pitchDeg>2.2?(t.verticalSpeedMps=Math.max(12,t.pitchDeg*8.5),t.altitudeM+=t.verticalSpeedMps*e):t.verticalSpeedMps=0,t.altitudeM>=180&&(i.phase="cruise",i.emitEvent("chime","\u8D77\u98DE\u6210\u529F\uFF01\u6309 L \u6536\u8D77\u843D\u67B6\u3001F \u6536\u895F\u7FFC\u3001P \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76\u53BB\u7167\u987E\u5BA2\u8231\uFF01"))),i.phase==="cruise"||i.phase==="approach"){let u=t.flapsDown?132:158,d=t.speedKmh<u?26:0;d>0&&t.altitudeM>30&&(t.warning="STALL",t.warningTimer=1);let f=t.pitchDeg*9.8-(a?12:0)-d;t.verticalSpeedMps=f,t.altitudeM=je(t.altitudeM+f*e,0,4200);let x=t.speedKmh/3600*1.45;t.distanceRemainingKm=Math.max(0,t.distanceRemainingKm-x*e);let b=t.turbulence*Math.sin(i.tick*.045)*.14;t.headingOffsetKm=je(t.headingOffsetKm+(t.rollDeg*.011+b)*e,-7.2,7.2);let p=(.035+t.throttle*.11)*(t.boost?6:1);t.fuel=Math.max(0,t.fuel-p*e);let g=Math.abs(t.headingOffsetKm),v=t.headingOffsetKm>0&&t.rollDeg<-4||t.headingOffsetKm<0&&t.rollDeg>4;if(g>2.2&&!v){if(t.offCourseSec+=e,t.offCourseSec>=12){t.offCourseSec=0;let _=g>5?s.offCourseFineFar:s.offCourseFineNear;t.fines+=_,t.warning="OFF_COURSE",t.warningTimer=3,i.emitEvent("alarm",`\u504F\u79BB NAV \u822A\u7EBF\uFF01\u7A7A\u7BA1\u7F5A\u6B3E -$${_}`)}}else t.offCourseSec=Math.max(0,t.offCourseSec-e*2);if(n.mountainHeightM>0&&t.distanceRemainingKm<n.distanceKm*.78&&t.distanceRemainingKm>n.distanceKm*.32&&t.altitudeM<n.mountainHeightM&&(t.warning="TERRAIN",t.warningTimer=1.5,i.tick%40===0&&i.emitEvent("alarm",`TERRAIN\uFF01\u524D\u65B9\u5C71\u8109\u9AD8\u5EA6 ${n.mountainHeightM}m\uFF0C\u5FEB\u62C9\u5347\uFF01`),t.altitudeM<n.mountainHeightM-280&&i.tick%60===0&&(t.hull=Math.max(5,t.hull-8),i.emitEvent("thud","\u673A\u8179\u64E6\u649E\u5C71\u810A\uFF01\u8239\u4F53\u53D7\u635F -8%\uFF01"))),t.skyHazard)t.skyHazard.timer-=e,(Math.abs(t.rollDeg)>12||t.pitchDeg>6)&&(t.skyHazard.dodged=!0),t.skyHazard.timer<=0&&(t.skyHazard.dodged?i.emitEvent("success","\u6F02\u4EAE\u89C4\u907F\u524D\u65B9\u7A7A\u4E2D\u969C\u788D\uFF01"):(t.hull=Math.max(5,t.hull-12),i.emitEvent("thud",`\u649E\u4E0A\u4E86${t.skyHazard.kind==="BIRDS"?"\u98DE\u9E1F\u7FA4":"\u70ED\u6C14\u7403"}\uFF01\u8239\u4F53 -12%\uFF01`),i.rng.chance(.55)&&i.spawnSpecificHazard("engine_fire")),t.skyHazard=null);else if(i.phase==="cruise"&&t.distanceRemainingKm>10&&i.rng.chance(9e-4*n.hazardRate)){let _=i.rng.chance(.6)?"BIRDS":"BALLOON";t.skyHazard={kind:_,timer:11,maxTimer:11,dodged:!1},t.warning=_==="BIRDS"?"BIRDS AHEAD":"TRAFFIC AHEAD",t.warningTimer=4,i.emitEvent("alarm",_==="BIRDS"?"BIRDS AHEAD\uFF0111\u79D2\u5185\u8F6C\u5411(A/D)\u6216\u722C\u5347(S)\u89C4\u907F\u9E1F\u7FA4\uFF01":"\u524D\u65B9\u70ED\u6C14\u7403\u95EF\u5165\u822A\u9053\uFF01\u8BF7\u7ACB\u5373\u8F6C\u5411\u89C4\u907F\uFF01")}if(i.phase==="cruise"&&t.distanceRemainingKm<=9&&(i.phase="approach",t.autopilot=!1,i.emitEvent("chime","\u8FDB\u5165\u6700\u540E 9km \u8FDB\u8FD1\uFF01\u8BF7\u56DE\u9A7E\u9A76\u4F4D\uFF1A\u6309 [L] \u653E\u8D77\u843D\u67B6\u3001[F] \u653E\u895F\u7FFC\u3001[Ctrl] \u51CF\u6CB9\u95E8\u3001[W] \u7F13\u6162\u4E0B\u964D\u5BF9\u51C6\u8DD1\u9053\uFF01")),t.hull<=0){hn(i,"crash");return}if(i.phase==="approach"&&t.distanceRemainingKm<=.05&&t.altitudeM>65){if(t.fuel>6){t.distanceRemainingKm=5.5,t.fines+=60,t.warning="GO AROUND",t.warningTimer=4,i.emitEvent("alarm","\u8FDB\u8FD1\u9AD8\u5EA6\u8FC7\u9AD8\u9519\u8FC7\u8DD1\u9053\uFF01\u81EA\u52A8\u590D\u98DE\u76D8\u65CB (+5.5km\uFF0C\u71C3\u6CB9/\u8BEF\u70B9 -$60)\uFF01");return}hn(i,"crash");return}if(i.phase==="approach"&&t.altitudeM<=10||i.phase==="approach"&&t.distanceRemainingKm<=.08&&t.altitudeM<=65){if(t.distanceRemainingKm>2.2){hn(i,"water");return}if(Math.abs(t.headingOffsetKm)>1.75){t.hull=Math.max(0,t.hull-45),hn(i,"crash");return}if(t.verticalSpeedMps<-26||Math.abs(t.rollDeg)>38){t.hull=Math.max(0,t.hull-60),hn(i,"crash");return}if(t.touchdownSpeedKmh=Math.round(t.speedKmh),t.runwayPosM=je((1.2-t.distanceRemainingKm)*140,0,Math.round(t.runwayLengthM*.35)),t.altitudeM=0,t.gearDown)t.speedKmh>275||t.verticalSpeedMps<-16?(t.hull=Math.max(10,t.hull-10),i.emitEvent("thud","\u91CD\u7740\u9646\u63A5\u5730\uFF01\u5FEB\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF\u5185\uFF01")):i.emitEvent("thud","\u4E3B\u8F6E\u63A5\u5730\uFF01\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\uFF0C\u7A33\u7A33\u505C\u5728\u8DD1\u9053\u7EFF\u8272\u505C\u673A\u533A\uFF01"),i.phase="rollout";else{if(t.bellyLanding=!0,t.hull=Math.max(0,t.hull-32),t.hull<=0||t.speedKmh>300){hn(i,"crash");return}i.phase="rollout",i.emitEvent("alarm","\u{1F4A5} \u5FD8\u4E86\u653E\u8D77\u843D\u67B6\uFF01\u673A\u8179\u706B\u82B1\u56DB\u6E85\u64E6\u5730\u6ED1\u884C\uFF01\u7ACB\u5373\u6309\u4F4F [Ctrl] \u6216 [Space] \u6B7B\u8E29\u5239\u8F66\uFF01")}return}if(i.phase==="cruise"&&t.altitudeM<=8&&t.elapsedSec>18){hn(i,"water");return}}if(t.turbulenceTimer>0)t.turbulenceTimer-=e,t.turbulenceTimer<=0&&(t.turbulence=0);else if((i.phase==="cruise"||i.phase==="approach")&&i.rng.chance(.0016*n.hazardRate)){t.turbulence=.52+i.rng.next()*.48*n.turbulenceStrength,t.turbulenceTimer=7+i.rng.next()*6,i.emitEvent("alarm","\u5F3A\u6C14\u6D41\u6C14\u7A74\u6765\u88AD\uFF01\u68C0\u67E5\u5168\u8231\u4E58\u5BA2\u5B89\u5168\u5E26\uFF01");for(let u of i.passengers)!u.lost&&!u.taped&&u.buckled&&i.rng.chance(u.unbuckleOnTurbulence)&&(u.buckled=!1)}}function hn(i,e="runway"){let t=i.flight,n=i.route,s=i.config.hazards.costs,r="\u4E1D\u6ED1\u7740\u9646 S",o=260,a=t.deliveryFreight,c=0,l=0,h=0;for(let _ of i.passengers){if(_.lost)continue;let T=_.mood>=50?1:.45;h+=Math.round(_.baseFare*n.baseMultiplier*T)}if(e==="crash"||e==="overrun")r=e==="overrun"?"\u51B2\u51FA\u8DD1\u9053\u5760\u6BC1 F (\u5239\u8F66\u592A\u665A!)":"\u5760\u673A\u8FEB\u964D F",o=0,a=0,h=0,c=s.crashWreckFee+i.passengers.length*60;else if(e==="water")r="\u6D77\u4E0A\u8FEB\u964D D (\u6551\u63F4\u961F\u51FA\u52A8)",o=0,a=0,l=s.waterRescueFee,h=Math.round(h*.4);else{let _=t.runwayPosM>=t.brakeZoneStartM&&t.runwayPosM<=t.brakeZoneEndM,T=Math.abs(t.headingOffsetKm)<=1.1;t.bellyLanding?(r="\u673A\u8179\u8FEB\u964D C (\u5FD8\u4E86\u653E\u8D77\u843D\u67B6!)",o=0):_&&T&&t.touchdownSpeedKmh<=265?(r="\u7CBE\u51C6\u505C\u9760\u7EFF\u533A S+",o=280):_?(r="\u7A33\u59A5\u7740\u9646 A",o=180):(r="\u504F\u79BB\u505C\u673A\u533A\u7740\u9646 B",o=90)}let u=Math.round(100-t.hull),d=u*s.hullRepairPerPercent,f=Math.round((100-t.fuel)*.55),x=Math.max(0,t.stolenCash-t.recoveredCash),b=t.upfrontFreight+a+h+t.serviceEarned+o,p=d+f+t.fines+t.lawsuits+c+l+x,g=b-p;i.bankCash+=g,e==="runway"&&(i.currentAirport=n.name);let v=i.cycleFlight>=i.config.routes.flightsPerCycle,y=i.bankCash>=i.quota;t.report={outcome:e,grade:r,upfrontFreight:t.upfrontFreight,deliveryFreightPaid:a,faresEarned:h,serviceEarned:t.serviceEarned,landingBonus:o,repairCost:d,hullDamagePct:u,fuelCost:f,fines:t.fines,lawsuits:t.lawsuits,lostPassengers:t.lostPassengers,wreckFee:c,waterRescue:l,netSteal:x,totalIn:b,totalOut:p,netFlightProfit:g,bankCash:i.bankCash,quota:i.quota,cycleFlight:i.cycleFlight,flightsPerCycle:i.config.routes.flightsPerCycle,cycleEnded:v,quotaMet:y},i.phase="debrief";for(let _ of i.players.values())_.piloting=!1,_.overboard=!1,_.zone="cabin",_.y=0;i.emitEvent("thud",`\u672C\u8D9F\u822A\u73ED\u7ED3\u7B97\u5B8C\u6210\uFF1A${r}`)}function Fc(i){let{layout:e,passengers:t}=i.config,n=Math.min(e.seats.length,i.route.passengers),s=i.rng.shuffle(e.seats).slice(0,n),r=t.archetypes,o=[];for(let c=0;c<n;c++)o.push(r[c%r.length]);let a=i.rng.shuffle(o);return s.map((c,l)=>{let h=a[l];return{id:`pax_${l+1}`,archetype:h.id,name:h.name,note:h.note,baseFare:h.baseFare,shirt:h.shirt,hair:h.hair,skin:h.skin,accessory:h.accessory,unbuckleOnTurbulence:h.unbuckleOnTurbulence,wanderChance:h.wanderChance,seatId:c.id,seatLabel:c.label,seatX:c.x,seatZ:c.z,aisleX:c.aisleX,side:c.side,x:c.x,z:c.z,bounceY:0,buckled:i.rng.chance(.55),taped:!1,wandering:!1,wanderingTarget:null,mood:84,expression:"happy",need:null,needCooldown:7+i.rng.range(0,14),slapStunTimer:0,stolenCash:0,stealTimer:t.rules.shiftyStealInterval,marshalCooldown:6,lost:!1,bubbleText:"",bubbleTimer:0}})}function Uc(i,e){let t=i.flight,n=i.config.passengers.rules,s=i.config.items.serviceNeeds,r=i.phase==="cruise"||i.phase==="approach",o=r&&(t.doorOpen||i.hazards.some(a=>a.kind==="hull_breach"));for(let a of i.passengers)if(!a.lost){if(a.slapStunTimer>0&&(a.slapStunTimer=Math.max(0,a.slapStunTimer-e)),a.bubbleTimer>0&&(a.bubbleTimer-=e,a.bubbleTimer<=0&&(a.bubbleText="")),o&&!a.buckled&&!a.taped){let c=i.config.layout.stations.cabinDoor,l=c.x-a.x,h=c.z-a.z,u=Math.hypot(l,h);if(a.wandering=!0,a.expression="panic",a.bounceY=.45+Math.abs(Math.sin(i.tick*.4))*.45,u<.75){a.lost=!0,t.lostPassengers+=1,t.lawsuits+=n.lawsuitPerLostPassenger,i.emitEvent("alarm",`\u60E8\u5267\uFF01${a.seatLabel} ${a.name} \u88AB\u5438\u51FA\u673A\u8231\uFF01\u5F8B\u5E08\u51FD\u8BC9\u8BBC\u8D39 +$${n.lawsuitPerLostPassenger}`);continue}a.x+=l/u*.95*e,a.z+=h/u*.95*e;continue}if(!a.buckled&&!a.taped&&t.turbulence>.28?(a.bounceY=Math.abs(Math.sin(i.tick*.34+a.seatX*3))*.72*t.turbulence,a.expression="panic",a.mood=je(a.mood-1.9*e,0,100),a.archetype==="sunburnt_tourist"&&i.rng.chance(.004)&&i.hazards.length<4&&(i.spawnSpecificHazard("vomit",a.aisleX,a.z),a.expression="sick",a.bubbleText="\u5455\u2026\u597D\u6655\uFF01",a.bubbleTimer=3.5)):a.bounceY*=.78,r&&a.slapStunTimer<=0){if(a.archetype==="shifty_character"&&!a.taped&&(a.stealTimer-=e,a.stealTimer<=0&&(a.stealTimer=n.shiftyStealInterval,Array.from(i.players.values()).some(l=>l.zone==="cabin"&&Math.hypot(l.x-a.x,l.z-a.z)<3)||(a.stolenCash+=n.shiftyStealAmount,t.stolenCash+=n.shiftyStealAmount,a.bubbleText="\u563F\u563F\uFF0C\u987A\u8D70$20\u2026",a.bubbleTimer=3,i.emitEvent("error",`${a.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u5077\u8D70\u4E86 $${n.shiftyStealAmount}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)))),a.archetype==="truth_seeker"&&!a.taped&&(!a.wandering&&!a.buckled&&i.rng.chance(.005)&&(a.wandering=!0,a.wanderingTarget="door",a.bubbleText="\u6211\u8981\u5F00\u95E8\u770B\u770B\u5730\u7403\u662F\u4E0D\u662F\u5E73\u7684\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`${a.seatLabel} \u771F\u76F8\u8FFD\u5BFB\u8005\u6B63\u8D70\u5411\u8231\u95E8\uFF01\u5FEB\u62E6\u4F4F\u4ED6\uFF01`)),a.wandering&&a.wanderingTarget==="door")){let c=i.config.layout.stations.cabinDoor,l=c.x+.55-a.x,h=c.z-a.z,u=Math.hypot(l,h);u>.35?(a.x+=l/u*.9*e,a.z+=h/u*.9*e):(t.doorOpen=!0,a.wandering=!1,a.x=a.seatX,a.z=a.seatZ,i.emitEvent("alarm","\u8B66\u62A5\uFF01\u771F\u76F8\u8FFD\u5BFB\u8005\u628A\u767B\u673A\u8231\u95E8\u62C9\u5F00\u4E86\uFF01\u5FEB\u53BB\u5173\u95E8\uFF01"))}if(a.archetype==="air_marshal"&&(a.marshalCooldown=Math.max(0,a.marshalCooldown-e),a.marshalCooldown<=0))if(a.mood<n.airMarshalArrestMood){let c=Array.from(i.players.values()).find(l=>!l.isBot&&l.zone==="cabin"&&!l.piloting&&Math.hypot(l.x-a.x,l.z-a.z)<2.8);c&&(c.arrestedTimer=n.airMarshalArrestDuration,a.marshalCooldown=25,a.expression="angry",a.bubbleText="\u670D\u52A1\u592A\u5DEE\uFF01\u4F60\u88AB\u902E\u6355\u4E86\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`\u7A7A\u8B66\u6EE1\u610F\u5EA6\u8FC7\u4F4E\uFF0C\u76F4\u63A5\u62F7\u4F4F\u4E86 ${c.name}\uFF08\u5B9A\u8EAB 5 \u79D2\uFF09\uFF01`))}else{let c=i.passengers.find(l=>!l.lost&&l.wandering&&l.id!==a.id);c&&(c.wandering=!1,c.x=c.seatX,c.z=c.seatZ,c.buckled=!0,a.marshalCooldown=n.airMarshalPatrolCooldown,a.bubbleText="\u56DE\u5EA7\u4F4D\u8001\u5B9E\u5F85\u7740\uFF01",a.bubbleTimer=3,i.emitEvent("chime",`\u4FBF\u8863\u7A7A\u8B66\u51FA\u624B\u628A ${c.seatLabel} \u62BC\u56DE\u4E86\u5EA7\u4F4D\uFF01`))}}if(a.need)a.need.timer-=e,a.expression!=="panic"&&a.slapStunTimer<=0&&(a.expression="waiting"),a.need.timer<=0&&(a.mood=je(a.mood-18,0,100),a.need=null,a.needCooldown=11+i.rng.range(0,10),a.expression="angry",i.emitEvent("error",`${a.seatLabel} ${a.name} \u7B49\u5F97\u6293\u72C2\u4E86\uFF01\u6EE1\u610F\u5EA6\u4E0B\u964D`));else if(r){a.needCooldown-=e;let c=i.passengers.filter(l=>!l.lost&&l.need).length;if(a.needCooldown<=0&&c<4){let l=i.rng.pick(s);a.archetype==="bulk_bro"&&i.rng.chance(.65)&&(l=s.find(h=>h.kind==="hot_meal")||l),a.need={...l,timer:l.duration,maxTimer:l.duration},a.expression="waiting",i.emitEvent("chime",`${a.seatLabel} ${a.name} \u547C\u53EB\uFF1A\u60F3\u8981 ${l.label}`)}else a.expression!=="panic"&&a.slapStunTimer<=0&&a.expression!=="sick"&&(a.expression=a.mood>=72?"happy":"waiting")}}}function Oc(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||!n.need||!s)return{ok:!1,message:"\u6CA1\u6709\u53EF\u4EA4\u4ED8\u7684\u9700\u6C42"};if(s.kind!==n.need.kind)return s.kind==="frozen_meal"&&n.need.kind==="hot_meal"?{ok:!1,message:"\u8FD9\u662F\u51BB\u50F5\u7684\u9910\u76D2\uFF01\u8BF7\u5148\u653E\u8FDB\u540E\u8231\u5FAE\u6CE2\u7089\u52A0\u70ED 7 \u79D2\uFF01"}:{ok:!1,message:`${n.seatLabel} \u60F3\u8981\u7684\u662F ${n.need.label}`};let r=n.need.reward;return i.flight.serviceEarned+=r,i.flight.servedCount+=1,n.mood=je(n.mood+26,0,100),n.expression="thrilled",n.bubbleText="\u4E94\u661F\u597D\u8BC4\uFF01",n.bubbleTimer=2.5,n.need=null,n.needCooldown=14+i.rng.range(0,12),i.items.delete(s.id),e.held=null,i.emitEvent("success",`\u9001\u8FBE ${n.seatLabel}\uFF01\u83B7\u5F97\u5C0F\u8D39 +$${r}`),{ok:!0,message:`\u670D\u52A1\u6210\u529F +$${r}`}}function Bc(i,e,t){let n=i.passengers.find(s=>s.id===t&&!s.lost);return n?n.buckled&&!n.wandering?{ok:!1,message:"\u5DF2\u7CFB\u597D\u5B89\u5168\u5E26"}:(n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.bounceY=0,n.mood=je(n.mood+8,0,100),i.flight.serviceEarned+=20,i.flight.buckledCount+=1,i.emitEvent("click",`\u5DF2\u4E3A ${n.seatLabel} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`),{ok:!0,message:"\u5B89\u5168\u5E26\u5DF2\u6263\u7D27 (+$20)"}):{ok:!1,message:"\u627E\u4E0D\u5230\u4E58\u5BA2"}}function zc(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||s?.kind!=="duct_tape")return{ok:!1,message:"\u9700\u8981\u624B\u6301\u94F6\u8272\u80F6\u5E26"};if(n.taped)return{ok:!1,message:"\u4ED6\u5DF2\u7ECF\u88AB\u80F6\u5E26\u7F20\u6210\u6728\u4E43\u4F0A\u4E86\uFF01"};let r=i.config.passengers.rules.tapeSatisfactionPenalty;return n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.taped=!0,n.bounceY=0,n.mood=je(n.mood-r,0,100),n.expression="panic",n.bubbleText="\u5514\u5514\u5514\uFF01\uFF08\u88AB\u80F6\u5E26\u5C01\u5EA7\uFF09",n.bubbleTimer=3.5,i.emitEvent("tape",`\u5DF2\u7528\u94F6\u8272\u80F6\u5E26\u628A ${n.seatLabel} \u5F7B\u5E95\u56FA\u5B9A\u5728\u5EA7\u6905\u4E0A (-${r} \u6EE1\u610F\u5EA6)`),{ok:!0,message:"\u80F6\u5E26\u5C01\u5EA7\u6210\u529F\uFF01"}}function kc(i,e){if(e.slapCooldown>0)return{ok:!1,message:"\u624B\u8FD8\u5728\u53D1\u9EBB\uFF0C\u7A0D\u7B49\u4E00\u4E0B\uFF01"};e.slapCooldown=.6,i.flight.slapCount+=1;let t=i.config.layout.slapReach;for(let n of i.passengers){if(n.lost)continue;if(Math.hypot(n.x-e.x,n.z-e.z)<=t){if(n.slapStunTimer=1.6,n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.stolenCash>0){let o=n.stolenCash;return n.stolenCash=0,i.flight.recoveredCash+=o,n.expression="panic",n.bubbleText=`\u522B\u6253\u4E86\uFF01$${o} \u8FD8\u7ED9\u4F60\uFF01`,n.bubbleTimer=3.5,i.emitEvent("slap",`\u556A\uFF01\u4E00\u5DF4\u638C\u4ECE ${n.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u624B\u91CC\u8FFD\u56DE $${o}\uFF01`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:`\u8FFD\u56DE\u8D43\u6B3E +$${o}\uFF01`}}let r=i.config.passengers.rules.slapInnocentPenalty;return n.mood=je(n.mood-r,0,100),n.expression="angry",n.bubbleText="\u6211\u8981\u6295\u8BC9 Trash Jets\uFF01",n.bubbleTimer=3,i.emitEvent("slap",`\u556A\uFF01\u4F60\u6247\u4E86 ${n.seatLabel} \u4E00\u5DF4\u638C\uFF08\u6EE1\u610F\u5EA6 -${r}\uFF09`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:"\u6E05\u8106\u7684\u4E00\u5DF4\u638C\uFF01"}}}for(let n of i.players.values())if(!(n.id===e.id||n.zone!==e.zone||n.overboard)&&Math.hypot(n.x-e.x,n.z-e.z)<=t)return n.slapStunTimer=1.2,i.emitEvent("slap",`\u556A\uFF01${e.name} \u7ED9\u4E86\u961F\u53CB ${n.name} \u4E00\u8BB0\u6E05\u9192\u5DF4\u638C\uFF01`),{ok:!0,message:`\u6247\u4E86 ${n.name} \u4E00\u5DF4\u638C\uFF01`};return i.emitEvent("whoosh",null),{ok:!0,message:"\u6325\u7A7A\u4E86\uFF01"}}function Hc(i,e){let t=e.held?i.items.get(e.held):null;if(!t)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u6574\u6D3B\u9053\u5177"};if(t.kind==="cork_blaster"){if(e.toolCooldown>0)return{ok:!1,message:"\u8F6F\u6728\u585E\u88C5\u586B\u4E2D\u2026"};e.toolCooldown=1.2;let n=12;return i.projectiles.push({id:`cork_${i.tick}_${e.id}`,kind:"cork",itemId:null,ownerId:e.id,zone:e.zone,x:e.x-Math.sin(e.yaw)*.45,y:e.y+1.42,z:e.z-Math.cos(e.yaw)*.45,vx:-Math.sin(e.yaw)*Math.cos(e.pitch)*n,vy:Math.sin(e.pitch)*n+1.4,vz:-Math.cos(e.yaw)*Math.cos(e.pitch)*n,age:0}),i.emitEvent("pop","\u5575\uFF01\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"),{ok:!0,message:"\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"}}if(t.kind==="megaphone"){if(e.toolCooldown>0)return{ok:!1,message:"\u5927\u5587\u53ED\u51B7\u5374\u4E2D\u2026"};e.toolCooldown=7.5;let n=0;for(let s of i.passengers)s.lost||Math.hypot(s.x-e.x,s.z-e.z)<=5.5&&((!s.buckled||s.wandering)&&n++,s.wandering=!1,s.x=s.seatX,s.z=s.seatZ,s.buckled=!0,s.bounceY=0,s.bubbleText="\u9075\u547D\uFF01\u9A6C\u4E0A\u5750\u597D\uFF01",s.bubbleTimer=2.6);return i.emitEvent("megaphone",`\u{1F4E3} \u5927\u5587\u53ED\u6012\u543C\uFF1A\u201CALL PASSENGERS BUCKLE UP!\u201D\uFF08\u9707\u6151 ${n} \u4EBA\u5750\u597D\uFF09`),{ok:!0,message:`\u5927\u5587\u53ED\u751F\u6548\uFF0C${n} \u4EBA\u4E56\u4E56\u5750\u597D\uFF01`}}return{ok:!1,message:"\u6B64\u7269\u54C1\u4E0D\u53EF\u76F4\u63A5\u4F7F\u7528"}}function Da(){return{state:"idle",timer:0}}function md(i,e){let t=i.microwave,n=i.config.items.microwave;if(t.state==="cooking")t.timer+=e,t.timer>=n.cookSeconds&&(t.state="ready",i.emitEvent("ding","\u5FAE\u6CE2\u7089\u201C\u53EE\uFF01\u201D\u70ED\u822A\u7A7A\u9910\u51FA\u7089\u4E86\uFF0C\u5FEB\u53D6\u51FA\u6765\u5426\u5219\u4F1A\u70E7\u7740\uFF01"));else if(t.state==="ready"&&(t.timer+=e,t.timer>=n.burnSeconds)){t.state="burned";let s=i.config.layout.stations.microwave;i.spawnSpecificHazard("cabin_fire",s.x-.35,s.z),i.emitEvent("alarm","\u7CDF\u4E86\uFF01\u822A\u7A7A\u9910\u70E4\u7126\u4E86\uFF0C\u5FAE\u6CE2\u7089\u7740\u706B\u4E86\uFF01\u5FEB\u62FF\u3010\u706D\u706B\u5668\u3011\uFF01")}}function Gc(i,e){let t=i.microwave,n=e.held?i.items.get(e.held):null;if(t.state==="burned"){if(i.hazards.some(r=>r.kind==="cabin_fire"))return{ok:!1,message:"\u5FAE\u6CE2\u7089\u6B63\u5728\u7740\u706B\uFF01\u8BF7\u5148\u7528\u706D\u706B\u5668\u6251\u706D\uFF01"};t.state="idle",t.timer=0}if(t.state==="idle")return n?.kind!=="frozen_meal"?{ok:!1,message:"\u8BF7\u5148\u62FF\u4E00\u4EFD\u3010\u51B7\u51BB\u822A\u7A7A\u9910\u3011\u653E\u8FDB\u5FAE\u6CE2\u7089\u52A0\u70ED"}:(i.items.delete(n.id),e.held=null,t.state="cooking",t.timer=0,i.emitEvent("click","\u51B7\u51BB\u9910\u5DF2\u653E\u5165\u5FAE\u6CE2\u7089\uFF087\u79D2\u52A0\u70ED\uFF0C\u522B\u5FD8\u53D6\u51FA\uFF01\uFF09"),{ok:!0,message:"\u52A0\u70ED\u4E2D (7s)\u2026"});if(t.state==="cooking")return{ok:!1,message:`\u8FD8\u5728\u52A0\u70ED\u4E2D\uFF0C\u5269\u4F59 ${Math.max(0,i.config.items.microwave.cookSeconds-t.timer).toFixed(1)} \u79D2\u2026`};if(t.state==="ready"){if(e.held)return{ok:!1,message:"\u53CC\u624B\u7A7A\u7740\u624D\u80FD\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"};let s=`hot_meal_${i.tick}_${e.id}`;return i.items.set(s,{id:s,kind:"hot_meal",name:"\u70ED\u822A\u7A7A\u9910",category:"service",infinite:!1,owner:e.id,x:e.x,y:1,z:e.z,color:"#f97316"}),e.held=s,t.state="idle",t.timer=0,i.emitEvent("pickup","\u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"),{ok:!0,message:"\u5DF2\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"}}return{ok:!1,message:"\u5FAE\u6CE2\u7089\u4E0D\u53EF\u7528"}}function Na(i,e,t=null,n=null){let s=i.config.hazards.types[e];if(!s||["power_out","antenna_broken"].includes(e)&&i.hazards.some(u=>u.kind===e))return null;let r=i.config.layout.roofBounds.y,o=t,a=.08,c=n;if(e==="cabin_fire")o=o??.85,a=.85,c=c??5.1;else if(e==="vomit")o=o??i.rng.range(-.35,.35),a=.04,c=c??i.rng.range(-2.6,2.6);else if(e==="hull_breach")o=(i.rng.chance(.5)?-1:1)*1.78,a=1.25,c=i.rng.pick([-2.8,-.9,1]);else if(e==="power_out"){let u=i.config.layout.stations.fuseBox;o=u.x,a=u.y,c=u.z,i.flight.powerOn=!1}else e==="engine_fire"?(o=(i.rng.chance(.5)?-1:1)*3.85,a=r+.1,c=-.7):e==="wing_ice"?(o=(i.rng.chance(.5)?-1:1)*3.5,a=r+.08,c=-.55):e==="antenna_broken"&&(o=0,a=r+.35,c=-3.8);let l={id:`haz_${i.tick}_${Math.floor(i.rng.next()*1e3)}`,kind:e,label:s.label,zone:s.zone,tool:s.tool,toolLabel:s.toolLabel,x:o,y:a,z:c,createdTick:i.tick};i.hazards.push(l);let h=s.zone==="roof"?"\u8BF7\u722C\u4E0A\u673A\u9876\u68C0\u4FEE\u68AF\u5904\u7406\uFF01":"";return i.emitEvent("alarm",`\u7A81\u53D1\u6545\u969C\uFF1A${s.label}\uFF01\u9700\u3010${s.toolLabel}\u3011${h}`),l}function Vc(i,e){let t=i.flight,n=i.config.hazards,s=i.phase==="cruise"||i.phase==="approach";md(i,e);let r=n.roofHatchTear;t.roofHatchOpen&&!t.roofHatchTorn&&t.altitudeM>r.minAltitudeM&&t.speedKmh>r.minSpeedKmh?(t.roofHatchOpenSec+=e,t.roofHatchOpenSec>=r.tearSeconds&&(t.roofHatchTorn=!0,t.hull=Math.max(5,t.hull-6),i.emitEvent("alarm","\u7CDF\u7CD5\uFF01\u9AD8\u7A7A\u5FD8\u8BB0\u5173\u673A\u9876\u8231\u76D6\uFF0C\u8231\u76D6\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01\u8239\u4F53 -6%\uFF01"))):t.roofHatchOpen||(t.roofHatchOpenSec=0);for(let c of i.hazards){let l=n.types[c.kind];if(l&&(l.hullDps&&(t.hull=Math.max(0,t.hull-l.hullDps*e)),l.moodDps))for(let h of i.passengers)h.lost||(h.mood=je(h.mood-l.moodDps*e,0,100))}let o=Array.from(i.players.values()).filter(c=>!c.isBot).length,a=Math.min(4,Math.max(2,o+1));if(s&&i.hazards.length<a&&i.rng.chance(.0017*i.route.hazardRate)){let c=["vomit","cabin_fire","hull_breach","power_out","engine_fire","antenna_broken"];(i.route.skyTheme==="arctic"||i.route.danger>=3)&&c.push("wing_ice","wing_ice");let l=i.rng.pick(c);Na(i,l)}}function Wc(i,e,t){let n=i.hazards.findIndex(c=>c.id===t);if(n===-1)return{ok:!1,message:"\u8BE5\u6545\u969C\u5DF2\u6392\u9664"};let s=i.hazards[n],r=i.config.hazards.types[s.kind],o=e.held?i.items.get(e.held):null;if(r.tool!==null&&o?.kind!==r.tool)return{ok:!1,message:`\u9700\u8981\u624B\u6301\u3010${r.toolLabel}\u3011\u624D\u80FD\u5904\u7406 ${s.label}\uFF01`};i.hazards.splice(n,1),s.kind==="power_out"&&(i.flight.powerOn=!0),s.kind==="cabin_fire"&&i.microwave.state==="burned"&&(i.microwave.state="idle",i.microwave.timer=0),i.flight.repairedCount+=1,i.flight.serviceEarned+=r.reward;let a=s.kind.includes("fire")?"spray":s.kind==="wing_ice"?"hammer":"success";return i.emitEvent(a,`\u6210\u529F\u6392\u9664\u3010${s.label}\u3011\uFF01\u7EF4\u4FEE\u5956\u52B1 +$${r.reward}`,{x:s.x,y:s.y,z:s.z}),{ok:!0,message:`\u5DF2\u6392\u9664 ${s.label} (+$${r.reward})`}}function Xc(i,e,t){if(!e.connected||e.zone!=="cabin"||e.overboard)return;if(e.slapStunTimer>0){e.slapStunTimer=Math.max(0,e.slapStunTimer-t),e.forward=0;return}if(e.botCooldown>0){e.botCooldown-=t,e.forward=0;return}let n=0,s=3.2,r=null,o=i.hazards.find(h=>h.kind==="power_out");if(o&&(n=-.6,s=6.2,r=()=>i.performAction(e.id,{type:"fix_hazard",targetId:o.id})),!r){let h=i.passengers.find(u=>!u.lost&&(u.wandering||!u.buckled&&i.flight.turbulence>.25));h&&(n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"buckle_passenger",targetId:h.id}))}if(!r){let h=i.passengers.find(u=>!u.lost&&u.need&&["coffee","soda","pillow"].includes(u.need.kind));if(h){let u=e.held?i.items.get(e.held):null;if(!u||u.kind!==h.need.kind){u&&i.performAction(e.id,{type:"drop"});let d=i.config.items.items.find(f=>f.kind===h.need.kind);d&&(n=d.x>0?.45:-.45,s=d.z,r=()=>i.performAction(e.id,{type:"grab",item:d.id}))}else n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"serve_passenger",targetId:h.id})}}let a=n-e.x,c=s-e.z;Math.hypot(a,c)>.42?(e.yaw=Math.atan2(-a,-c),e.forward=.78,e.strafe=0):(e.forward=0,e.strafe=0,r&&(r(),e.botCooldown=1.45))}var dr=class{constructor(e,t=Date.now()&4294967295){this.config=e,this.rng=Tc(t),this.epoch=Math.floor(this.rng.next()*1e9).toString(16),this.tick=0,this.revision=0,this.transfers=0,this.players=new Map,this.items=new Map,this.passengers=[],this.hazards=[],this.projectiles=[],this.events=[],this.phase="briefing",this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=e.routes.quotas[0],this.currentAirport=e.routes.startAirport,this.routeChoices=this._rollRouteChoices(),this.route=this.routeChoices[0],this.aiCrewEnabled=!0,this.microwave=Da(),this.flight=La(this.route,this.day,1,this.currentAirport),this._resetItems()}_rollRouteChoices(){let e=this.config.routes.airports,t=e.filter(c=>c.name!==this.currentAirport),s=[...t.length>=3?t:e].sort((c,l)=>c.danger-l.danger),r=s[0],o=s[Math.floor(s.length/2)],a=s[s.length-1];return[r,o,a].map(c=>({...c}))}_resetItems(){this.items.clear();for(let e of this.config.items.items)this.items.set(e.id,{...e,owner:null,homeX:e.x,homeY:e.y,homeZ:e.z})}emitEvent(e,t=null,n=null){this.events.push({sound:e,toast:t,pos:n,tick:this.tick}),this.events.length>24&&this.events.shift()}spawnSpecificHazard(e,t=null,n=null){return Na(this,e,t,n)}attachPlayer(e,t,n=!1){if(this.players.has(e)){let c=this.players.get(e);return c.connected=!0,c}let s=this.config.layout.spawns,[r,o]=s[this.players.size%s.length],a={id:e,name:t,isBot:n,x:r,y:0,z:o,yaw:0,pitch:0,forward:0,strafe:0,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1,seq:0,ack:0,connected:!0,held:null,colour:e%this.config.layout.crewPalette.length,zone:"cabin",piloting:!1,overboard:!1,arrestedTimer:0,slapCooldown:0,slapStunTimer:0,toolCooldown:0,botCooldown:0};return this.players.set(e,a),a}detachPlayer(e){let t=this.players.get(e);t&&(t.connected=!1,t.piloting=!1,t.held&&this.performAction(e,{type:"drop"}))}startRoute(e,t=!0){let n=this.routeChoices.find(o=>o.id===e)||this.config.routes.airportsById[e]||this.routeChoices[0];this.route={...n},this.aiCrewEnabled=t,this.cycleFlight=Math.min(this.config.routes.flightsPerCycle,this.cycleFlight+1),this.phase="boarding",this.hazards=[],this.projectiles=[],this.microwave=Da(),this.flight=La(this.route,this.day,this.cycleFlight,this.currentAirport),this._resetItems();let s=0,r=this.config.layout.spawns;for(let o of this.players.values()){let[a,c]=r[s%r.length];o.x=a,o.y=0,o.z=c,o.yaw=0,o.pitch=0,o.held=null,o.zone="cabin",o.piloting=!1,o.overboard=!1,o.arrestedTimer=0,s++}t&&!this.players.has(99)?this.attachPlayer(99,"AI\u526F\u4E58 \xB7 \u5C0F\u822A",!0):!t&&this.players.has(99)&&this.players.delete(99),this.passengers=Fc(this),this.emitEvent("chime",`\u7B2C ${this.cycleFlight}/3 \u8D9F\uFF1A\u98DE\u5F80 ${this.route.shortName}\uFF01\u9884\u4ED8\u8D27\u8FD0 +$${this.route.upfrontFreight} \u5DF2\u5165\u8D26\uFF0C\u5FEB\u5173\u8231\u95E8\u8D77\u98DE\uFF01`),this.revision++}continueFromDebrief(){if(this.phase!=="debrief")return;let e=this.flight.report;if(e&&e.cycleEnded)if(e.quotaMet){this.cycleIndex+=1;let t=this.config.routes.quotas;this.quota=this.cycleIndex<t.length?t[this.cycleIndex]:Math.round(this.quota*1.45),this.cycleFlight=0,this.day+=1,this.emitEvent("success",`\u606D\u559C\u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F\uFF0C\u65B0\u76EE\u6807 $${this.quota}\uFF01`)}else this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=this.config.routes.quotas[0],this.currentAirport=this.config.routes.startAirport,this.emitEvent("error","\u672A\u5B8C\u6210\u5468\u671F\u914D\u989D\uFF0CTrash Jets \u7834\u4EA7\u91CD\u7EC4\uFF01\u56DE\u5230 Day 1\uFF01");else this.day+=1;this.routeChoices=this._rollRouteChoices(),this.phase="briefing",this.revision++}applyInput(e,t){let n=this.players.get(e);return n?(n.seq=t.seq??n.seq+1,typeof t.yaw=="number"&&Number.isFinite(t.yaw)&&(n.yaw=t.yaw),typeof t.pitch=="number"&&Number.isFinite(t.pitch)&&(n.pitch=je(t.pitch,-1.28,1.28)),n.forward=je(t.forward??0,-1,1),n.strafe=je(t.strafe??0,-1,1),n.crouching=!!t.crouching,n.pilotThrottle=je(t.pilotThrottle??0,-1,1),n.pilotPitch=je(t.pilotPitch??0,-1,1),n.pilotRoll=je(t.pilotRoll??0,-1,1),n.pilotBoost=!!t.pilotBoost,n.pilotBrake=!!t.pilotBrake,!0):!1}getBestInteraction(e){let t=this.players.get(e);if(!t||t.overboard)return null;if(t.arrestedTimer>0)return{type:"hint",label:`\u4F60\u88AB\u4FBF\u8863\u7A7A\u8B66\u62F7\u4F4F\u4E86\uFF01\u5269\u4F59 ${t.arrestedTimer.toFixed(1)} \u79D2`};if(t.piloting)return this.phase==="rollout"?{type:"leave_cockpit",label:"\u{1F6D1} \u8DD1\u9053\u6ED1\u884C\u4E2D\uFF01\u6309\u4F4F [Ctrl / Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF \xB7 [A/D] \u5FAE\u8C03\u65B9\u5411"}:{type:"leave_cockpit",label:"[E] \u79BB\u5EA7 \xB7 [Shift/Ctrl] \u6CB9\u95E8 \xB7 [W/S/A/D] \u59FF\u6001 \xB7 [P] \u81EA\u52A8\u9A7E\u9A76 \xB7 [L] \u8D77\u843D\u67B6 \xB7 [F] \u895F\u7FFC \xB7 [B] \u5E7F\u64AD"};let n=this.config.layout.stations,s=this.config.layout.reach,r=t.held?this.items.get(t.held):null,o=null,a=h=>{o||(o={type:"hint",label:h})},l=(()=>{if(t.held||t.zone!=="cabin")return null;let h=Math.max(s,2.65),u=-Math.sin(t.yaw),d=-Math.cos(t.yaw),f=null,x=1/0;for(let b of this.items.values()){if(b.owner!==null)continue;let p=b.x-t.x,g=b.z-t.z,v=Math.hypot(p,g);if(v>h)continue;let y=v<.05?1:(u*p+d*g)/v;if(v>=.95&&y<.12)continue;let _=v-y*1.45;_<x&&(x=_,f={item:b,d:v,dot:y})}return f})();for(let h of this.hazards)if(h.zone===t.zone&&Yn(t,h.x,h.z,2.45)){if(h.tool===null||r?.kind===h.tool)return{type:"fix_hazard",targetId:h.id,label:`\u6309 [E] \u5904\u7406\uFF1A${h.label}`};a(`\u9700\u624B\u6301\u3010${h.toolLabel}\u3011\u5904\u7406 ${h.label}`)}if(l&&(t.pitch<-.32||l.dot>.72&&l.d<1.85))return{type:"grab",item:l.item.id,label:`\u6309 [E] \u62FF\u8D77 ${l.item.name}`};if(Yn(t,n.roofHatch.x,n.roofHatch.z,n.roofHatch.reach))return t.zone==="roof"?{type:"toggle_roof",label:"\u6309 [E] \u722C\u56DE\u5BA2\u8231\u5185\u90E8"}:{type:"toggle_roof",label:this.flight.roofHatchOpen?"\u6309 [E] \u722C\u4E0A\u673A\u9876/\u673A\u7FFC\u68C0\u4FEE\uFF08[F] \u5173\u95ED\u8231\u76D6\u9632\u98CE\u6495\uFF09":"\u6309 [E] \u6253\u5F00\u8231\u76D6\u5E76\u722C\u4E0A\u673A\u9876/\u673A\u7FFC"};if(t.zone==="roof")return o||{type:"hint",label:"\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\u5439\u98DE \xB7 \u6CBF\u673A\u8EAB/\u673A\u7FFC\u8D70\u5230\u7EA2\u6807\u6545\u969C\u5904\u7EF4\u4FEE"};if(Yn(t,n.pilotSeat.x,n.pilotSeat.z,n.pilotSeat.reach))return{type:"enter_cockpit",label:"\u6309 [E] \u5750\u4E0A\u9A7E\u9A76\u4F4D\u63A7\u5236\u98DE\u673A"};if(Yn(t,n.cabinDoor.x,n.cabinDoor.z,n.cabinDoor.reach))return{type:"toggle_door",label:this.flight.doorOpen?"\u6309 [E] \u5173\u95ED\u767B\u673A\u8231\u95E8":"\u6309 [E] \u6253\u5F00\u767B\u673A\u8231\u95E8"};if(Yn(t,n.microwave.x,n.microwave.z,n.microwave.reach)){if(this.microwave.state==="ready")return{type:"microwave",label:"\u6309 [E] \u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"};if(this.microwave.state==="cooking"){let h=Math.max(0,this.config.items.microwave.cookSeconds-this.microwave.timer);a(`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\u2026 \u5269\u4F59 ${h.toFixed(1)}s`)}else if(r?.kind==="frozen_meal")return{type:"microwave",label:"\u6309 [E] \u5C06\u51B7\u51BB\u822A\u7A7A\u9910\u653E\u5165\u5FAE\u6CE2\u7089 (7s)"}}for(let h of this.passengers)if(!h.lost&&Yn(t,h.x,h.z,2.05)){if(h.need&&r&&r.kind===h.need.kind)return{type:"serve_passenger",targetId:h.id,label:`\u6309 [E] \u7ED9 ${h.seatLabel} ${h.name} \u9001\u4E0A ${h.need.label} (+$${h.need.reward})`};if(r?.kind==="duct_tape"&&!h.taped)return{type:"tape_passenger",targetId:h.id,label:`\u6309 [E] \u7528\u94F6\u8272\u80F6\u5E26\u628A ${h.seatLabel} ${h.name} \u7F20\u6B7B\u5728\u5EA7\u4F4D\u4E0A`};if(!h.buckled||h.wandering)return{type:"buckle_passenger",targetId:h.id,label:`\u6309 [E] \u4E3A ${h.seatLabel} ${h.name} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`};h.stolenCash>0&&a(`${h.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u85CF\u4E86 $${h.stolenCash}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)}if(t.held){for(let h of this.players.values())if(h.id!==t.id&&!h.held&&h.zone===t.zone&&!h.overboard&&Yn(t,h.x,h.z,this.config.layout.giveReach))return{type:"give",target:h.id,label:`\u6309 [G] \u628A ${r.name} \u9012\u7ED9 ${h.name}`}}return l?{type:"grab",item:l.item.id,label:`\u6309 [E] \u62FF\u8D77 ${l.item.name}`}:o}performAction(e,t){let n=this.players.get(e);if(!n)return{ok:!1,message:"\u73A9\u5BB6\u4E0D\u5728\u673A\u8231"};let s=t.type;if(s==="start_route")return this.startRoute(t.routeId,t.aiCrewEnabled??this.aiCrewEnabled),{ok:!0,message:"\u822A\u7EBF\u5DF2\u5F00\u542F"};if(s==="continue_debrief")return this.continueFromDebrief(),{ok:!0,message:"\u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5"};if(n.overboard)return{ok:!1,message:"\u4F60\u5DF2\u6389\u51FA\u673A\u5916\uFF0C\u89C2\u6218\u81F3\u672C\u8D9F\u964D\u843D\uFF01"};if(n.arrestedTimer>0)return{ok:!1,message:"\u88AB\u7A7A\u8B66\u62F7\u4F4F\u4E2D\uFF0C\u6682\u65F6\u52A8\u5F39\u4E0D\u5F97\uFF01"};if(s==="toggle_autopilot")return Ic(this,n);if(s==="toggle_gear")return Pc(this,n);if(s==="toggle_flaps")return Lc(this,n);if(s==="pa_announce")return Dc(this,n);if(s==="slap")return kc(this,n);if(s==="use_tool")return Hc(this,n);if(s==="enter_cockpit"){if(Array.from(this.players.values()).some(o=>o.id!==n.id&&o.piloting))return{ok:!1,message:"\u9A7E\u9A76\u4F4D\u5DF2\u6709\u4EBA\u5C31\u5EA7\uFF01"};let r=this.config.layout.stations.pilotSeat;return n.piloting=!0,n.x=r.x,n.z=r.z,n.yaw=0,n.pitch=-.04,{ok:!0,message:"\u5DF2\u5C31\u5EA7\u9A7E\u9A76\u4F4D\uFF01Shift \u52A0\u901F\uFF0CS \u62AC\u8F6E\uFF0CP \u81EA\u52A8\u9A7E\u9A76"}}if(s==="leave_cockpit")return n.piloting=!1,n.x=0,n.z=-5.65,{ok:!0,message:"\u5DF2\u79BB\u5F00\u9A7E\u9A76\u4F4D"};if(s==="toggle_door")return this.flight.doorOpen=!this.flight.doorOpen,this.emitEvent("thud",this.flight.doorOpen?"\u767B\u673A\u8231\u95E8\u5DF2\u6253\u5F00\uFF01":"\u767B\u673A\u8231\u95E8\u5DF2\u9501\u95ED\uFF01"),{ok:!0,message:this.flight.doorOpen?"\u8231\u95E8\u5DF2\u6253\u5F00":"\u8231\u95E8\u5DF2\u9501\u95ED"};if(s==="close_roof_hatch")return this.flight.roofHatchTorn?{ok:!1,message:"\u8231\u76D6\u5DF2\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01"}:(this.flight.roofHatchOpen=!1,this.flight.roofHatchOpenSec=0,this.emitEvent("click","\u5DF2\u968F\u624B\u5173\u95ED\u673A\u9876\u8231\u76D6\uFF01"),{ok:!0,message:"\u673A\u9876\u8231\u76D6\u5DF2\u5173\u95ED"});if(s==="toggle_roof")return n.zone==="cabin"?(this.flight.roofHatchOpen=!0,n.zone="roof",n.x=0,n.z=5.4,n.y=this.config.layout.roofBounds.y,this.emitEvent("whoosh","\u5DF2\u722C\u4E0A\u673A\u9876\uFF01\u6309 [F] \u968F\u624B\u5173\u8231\u76D6\uFF0C\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\uFF01")):(n.zone="cabin",n.x=0,n.z=6,n.y=0,this.flight.roofHatchTorn||(this.flight.roofHatchOpen=!1),this.emitEvent("click","\u5DF2\u5B89\u5168\u722C\u56DE\u5BA2\u8231\u5E76\u987A\u624B\u5173\u597D\u8231\u76D6\uFF01")),{ok:!0,message:n.zone==="roof"?"\u5230\u8FBE\u673A\u9876":"\u8FD4\u56DE\u5BA2\u8231"};if(s==="microwave")return Gc(this,n);if(s==="serve_passenger")return Oc(this,n,t.targetId);if(s==="buckle_passenger")return Bc(this,n,t.targetId);if(s==="tape_passenger")return zc(this,n,t.targetId);if(s==="fix_hazard")return Wc(this,n,t.targetId);if(s==="grab"){if(n.held)return{ok:!1,message:"\u53CC\u624B\u5DF2\u7ECF\u62FF\u7740\u4E1C\u897F\u4E86"};let r=this.items.get(t.item);if(!r||r.owner!==null)return{ok:!1,message:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70"};if(r.infinite){let o=`${r.id}_${this.tick}_${e}`;this.items.set(o,{...r,id:o,infinite:!1,owner:e}),n.held=o}else r.owner=e,n.held=r.id;return this.emitEvent("pickup"),this.revision++,{ok:!0,message:`\u62FF\u8D77\u4E86 ${r.name}`}}if(s==="drop"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};let r=this.items.get(n.held);if(r){let o=n.x-Math.sin(n.yaw)*.68,a=n.z-Math.cos(n.yaw)*.68,c=null;if(n.zone==="cabin"){for(let h of this.config.layout.counters)if(Math.abs(o-h.x)<=h.width/2+.2&&Math.abs(a-h.z)<=h.depth/2+.2){c=h;break}}r.owner=null,c?(r.x=je(o,c.x-c.width/2+.1,c.x+c.width/2-.1),r.y=c.height+.08,r.z=je(a,c.z-c.depth/2+.1,c.z+c.depth/2-.1)):n.zone==="cabin"&&gs(o,a,this.config.layout)?(r.x=o,r.y=.16,r.z=a):n.zone==="cabin"?(r.x=n.x,r.y=.16,r.z=n.z):(r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ);let l=Array.from(this.items.values()).filter(h=>h.category==="service"&&!h.infinite&&h.owner===null);l.length>18&&this.items.delete(l[0].id),this.emitEvent("click",`\u5DF2\u653E\u4E0B ${r.name}`,{x:r.x,y:r.y,z:r.z})}return n.held=null,this.revision++,{ok:!0,message:"\u7269\u54C1\u5DF2\u653E\u4E0B"}}if(s==="throw"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u53EF\u6295\u63B7\u7269\u54C1"};let r=this.items.get(n.held),o=je(t.charge??.6,.25,1)*9.5;return n.held=null,r&&(r.owner=-1,this.projectiles.push({id:`proj_${this.tick}_${e}`,kind:r.kind,itemId:r.id,ownerId:e,zone:n.zone,x:n.x-Math.sin(n.yaw)*.45,y:n.y+1.38,z:n.z-Math.cos(n.yaw)*.45,vx:-Math.sin(n.yaw)*Math.cos(n.pitch)*o,vy:Math.sin(n.pitch)*o+2.4,vz:-Math.cos(n.yaw)*Math.cos(n.pitch)*o,age:0}),this.emitEvent("whoosh",`\u629B\u51FA\u4E86 ${r.name}\uFF01`)),{ok:!0,message:"\u5DF2\u6295\u63B7"}}if(s==="give"){let r=this.players.get(t.target);if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};if(!r||r.id===e||r.held||r.overboard)return{ok:!1,message:"\u961F\u53CB\u6682\u65F6\u65E0\u6CD5\u63A5\u6536"};let o=this.items.get(n.held);return r.held=n.held,n.held=null,o.owner=r.id,this.transfers++,this.revision++,this.emitEvent("success",`\u5DF2\u5C06 ${o.name} \u9012\u7ED9 ${r.name}`),{ok:!0,message:`\u5DF2\u9012\u7ED9 ${r.name}`}}return{ok:!1,message:"\u672A\u77E5\u64CD\u4F5C"}}step(){this.tick++;let e=this.config.layout.step;for(let n of this.players.values())n.slapCooldown>0&&(n.slapCooldown=Math.max(0,n.slapCooldown-e)),n.slapStunTimer>0&&(n.slapStunTimer=Math.max(0,n.slapStunTimer-e)),n.toolCooldown>0&&(n.toolCooldown=Math.max(0,n.toolCooldown-e)),n.arrestedTimer>0&&(n.arrestedTimer=Math.max(0,n.arrestedTimer-e));this.aiCrewEnabled&&this.players.has(99)&&this.phase!=="briefing"&&this.phase!=="debrief"&&Xc(this,this.players.get(99),e);let t=Array.from(this.players.values());for(let n of t)Ac(n,e,this.config.layout,this.flight,t,this.tick).fellOff&&!n.overboard&&(n.overboard=!0,n.held&&this.performAction(n.id,{type:"drop"}),this.emitEvent("alarm",`\u60E8\u4E86\uFF01${n.name} \u88AB\u9AD8\u7A7A\u72C2\u98CE\u5439\u4E0B\u673A\u7FFC\uFF01\u8FDB\u5165\u5916\u90E8\u89C2\u6218\u89C6\u89D2\u76F4\u81F3\u843D\u5730\uFF01`)),n.ack=n.seq;Rc(this,e),!(this.phase==="briefing"||this.phase==="debrief")&&(Nc(this,e),this.phase!=="debrief"&&(Uc(this,e),Vc(this,e)))}snapshot(){let e=this.events.splice(0,this.events.length);return{type:"state",epoch:this.epoch,tick:this.tick,phase:this.phase,day:this.day,cycleFlight:this.cycleFlight,bankCash:this.bankCash,quota:this.quota,currentAirport:this.currentAirport,routeChoices:this.routeChoices,route:this.route,microwave:{...this.microwave},flight:{...this.flight},players:Array.from(this.players.values()).map(t=>({id:t.id,name:t.name,isBot:t.isBot,x:Number(t.x.toFixed(4)),y:Number(t.y.toFixed(4)),z:Number(t.z.toFixed(4)),yaw:Number(t.yaw.toFixed(4)),pitch:Number(t.pitch.toFixed(4)),crouching:t.crouching,ack:t.ack,connected:t.connected,held:t.held,colour:t.colour,zone:t.zone,piloting:t.piloting,overboard:t.overboard,arrestedTimer:Number(t.arrestedTimer.toFixed(2)),slapStunTimer:Number(t.slapStunTimer.toFixed(2)),moving:!!(t.forward||t.strafe)})),items:Array.from(this.items.values()).map(t=>({...t})),passengers:this.passengers.map(t=>({...t,need:t.need?{...t.need}:null})),hazards:this.hazards.map(t=>({...t})),projectiles:this.projectiles.map(t=>({...t})),transfers:this.transfers,revision:this.revision,events:e}}};var Li=class{constructor(){this._stateListeners=[],this._resultListeners=[],this._statusListeners=[]}onState(e){this._stateListeners.push(e)}onResult(e){this._resultListeners.push(e)}onStatus(e){this._statusListeners.push(e)}_emitState(e){for(let t of this._stateListeners)t(e)}_emitResult(e){for(let t of this._resultListeners)t(e)}_emitStatus(e){for(let t of this._statusListeners)t(e)}};var fr=class extends Li{constructor(e,t="\u673A\u957F \xB7 \u4F60"){super(),this.config=e,this.selfId=1,this.world=new dr(e),this.world.attachPlayer(this.selfId,t,!1),this._timer=null}async connect(){this._emitStatus({connected:!0,mode:"local",label:"\u672C\u5730\u5355\u673A \xB7 20Hz \u6743\u5A01\u4EFF\u771F",latencyMs:0}),this._emitState(this.world.snapshot());let e=Math.round(this.config.layout.step*1e3);return this._timer=setInterval(()=>{this.world.step(),this._emitState(this.world.snapshot())},e),{selfId:this.selfId,layout:this.config.layout}}sendInput(e){this.world.applyInput(this.selfId,e)}sendAction(e){let t=this.world.performAction(this.selfId,e);return this._emitResult(t),this._emitState(this.world.snapshot()),t}getInteractionHint(){return this.world.getBestInteraction(this.selfId)}disconnect(){this._timer&&clearInterval(this._timer),this._timer=null}};var gd=new Set(["boarding","takeoff","cruise","approach","rollout","debrief"]),xd=new Set(["runway","crash","water","overrun","missed_approach","timeout"]),_d=["throttle","speedKmh","altitudeM","verticalSpeedMps","pitchDeg","rollDeg","headingOffsetKm","lateralOffsetM","distanceRemainingKm","thresholdDistanceM","totalDistanceKm","runwayLengthM","runwayPosM","brakeZoneStartM","brakeZoneEndM","hull","elapsedSec","servedCount","targetServeCount","goArounds"],yd=["doorOpen","braking","autopilot","gearDown","flapsDown","bellyLanding","paused","serviceEnabled"],Fa=new Set(["grab","drop","give","enter_cockpit","leave_cockpit","toggle_door","toggle_autopilot","toggle_gear","restart_flight","microwave","serve_passenger"]);function qc(i){let e=i?.flight;if(i?.protocol!==2||!/^[a-f0-9]{32}$/.test(i?.runId||"")||typeof i?.epoch!="string"||!gd.has(i.phase)||!Number.isSafeInteger(i.tick)||i.tick<0||!Number.isSafeInteger(i.revision)||i.revision<0||!Array.isArray(i.players)||i.players.length>6||!Array.isArray(i.items)||!i.route||typeof i.route.id!="string"||!e||_d.some(n=>typeof e[n]!="number"||!Number.isFinite(e[n]))||yd.some(n=>typeof e[n]!="boolean")||!i.capabilities||!Array.isArray(i.capabilities.actions)||i.capabilities.actions.some(n=>!Fa.has(n))||!Array.isArray(i.passengers)||!Array.isArray(i.events)||!i.microwave||!["idle","cooking","ready"].includes(i.microwave.state)||!Number.isFinite(i.microwave.timer))throw new Error("V2 \u673A\u8231\u72B6\u6001\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762");let t=new Set;for(let n of i.players){if(!Number.isSafeInteger(n.id)||n.id<=0||t.has(n.id)||typeof n.piloting!="boolean"||![n.x,n.z,n.yaw,n.pitch].every(Number.isFinite))throw new Error("V2 \u6210\u5458\u72B6\u6001\u4E0D\u517C\u5BB9");t.add(n.id)}if(!(e.pilotId===null||t.has(e.pilotId))||i.players.some(n=>n.piloting!==(n.id===e.pilotId)))throw new Error("V2 \u9A7E\u9A76\u5E2D\u72B6\u6001\u4E0D\u517C\u5BB9");if(i.phase==="debrief"&&(!e.report||!xd.has(e.report.outcome)||!["S","A","B","F"].includes(e.report.grade)))throw new Error("V2 \u7ED3\u7B97\u4E0D\u5B8C\u6574");return{...i,routeChoices:[],currentAirport:i.route.name,day:1,cycleFlight:1,bankCash:0,quota:0,hazards:[],projectiles:[],players:i.players.map(n=>({y:0,zone:"cabin",crouching:!1,isBot:!1,overboard:!1,arrestedTimer:0,slapStunTimer:0,...n})),items:i.items.map(n=>({category:"tool",color:"#facc15",...n})),flight:{roofHatchOpen:!1,roofHatchTorn:!1,roofHatchOpenSec:0,boost:!1,turbulence:0,skyHazard:null,powerOn:!0,seatbeltSign:!0,...e}}}var vd={replaced:"\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u7A97\u53E3\u8FDB\u5165\u673A\u8231\uFF0C\u8BF7\u6BCF\u4EBA\u4F7F\u7528\u72EC\u7ACB\u8D26\u53F7",access_denied:"\u767B\u5F55\u6216\u623F\u95F4\u6743\u9650\u5DF2\u5931\u6548\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4",unavailable:"\u8BA4\u8BC1\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"},Md=.05,pr=class extends Li{constructor(e,t,n={}){if(super(),this.cabinConfig=e,this.gameConfig=t,this.connectTimeoutMs=n.connectTimeoutMs??8e3,this.ticketTimeoutMs=n.ticketTimeoutMs??2e4,this.selfId=e.self,this.protocol=e.protocol??(e.mode==="cloud-flight"?2:1),![1,2].includes(this.protocol)||e.mode&&e.mode!==(this.protocol===2?"cloud-flight":"cloud-training"))throw new Error("\u623F\u95F4\u4E0E\u5BA2\u6237\u7AEF\u7248\u672C\u4E0D\u517C\u5BB9");this.nextActionId=1,this.pendingActions=new Map,this.ws=null,this.ended=!1,this.welcomed=!1,this.lastSnapshot=null,this.pending=[],this.predicted=null,this.rendered=new Map}_status(e,t=!1,n={}){this._emitStatus({mode:"cloud",connected:t,label:e,latencyMs:null,...n})}async connect(){if(this.ws||this.ticketController)throw new Error("\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u65B0\u8FDE\u63A5");this._status("\u6B63\u5728\u7533\u8BF7\u767B\u673A\u7968\u636E\u2026",!1,{startupStage:"ticket"}),this.ticketController=new AbortController;let e=setTimeout(()=>this.ticketController.abort(),this.ticketTimeoutMs),t;try{let n=document.querySelector("#session-form input[name=csrfmiddlewaretoken]")?.value;if(!n)throw new Error("\u7F3A\u5C11\u767B\u5F55\u9A8C\u8BC1\u4FE1\u606F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4");let s=await fetch(this.cabinConfig.ticketUrl,{method:"POST",credentials:"same-origin",redirect:"error",headers:{"X-CSRFToken":n},signal:this.ticketController.signal});if(!s.ok)throw new Error(`\u767B\u673A\u9A8C\u8BC1\u5931\u8D25 (${s.status})\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4\u91CD\u8BD5`);if(t=await s.json(),t.protocol!==this.protocol||typeof t.ticket!="string")throw new Error("\u8054\u673A\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762")}catch(n){this.ended=!0;let s=n.name==="AbortError"?"\u767B\u673A\u9A8C\u8BC1\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5":n.message;throw this._status(s),new Error(s)}finally{clearTimeout(e)}if(this.ended)throw new Error("\u8FDE\u63A5\u5DF2\u53D6\u6D88");return new Promise((n,s)=>{let r=!1,o=c=>{r||(r=!0,this.ended=!0,this._clearTimers(),this._status(c),this.ws?.close(),s(new Error(c)))};this.cancelConnect=()=>o("\u8FDE\u63A5\u5DF2\u53D6\u6D88"),this.connectTimer=setTimeout(()=>o("\u673A\u8231\u63E1\u624B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),this.connectTimeoutMs);let a=location.protocol==="https:"?"wss:":"ws:";this._status("\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",!1,{startupStage:"socket"}),this.ws=new WebSocket(`${a}//${location.host}${this.cabinConfig.socketPath}`),this.ws.onopen=()=>{this.ended||(this._status("\u6B63\u5728\u8FDE\u63A5\u540C\u8231\u673A\u7EC4\u2026",!1,{startupStage:"handshake"}),this.ws.send(JSON.stringify({type:"hello",protocol:this.protocol,ticket:t.ticket})))},this.ws.onmessage=({data:c})=>{let l;try{l=JSON.parse(c)}catch{return}if(!(!l||typeof l!="object"||this.ended)){if(l.type==="session_end"){this.endReason=l.reason||"ended";let h=vd[this.endReason]||"\u672C\u6B21\u8FDE\u63A5\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4";if(!r){o(h);return}this.ended=!0,this._clearTimers(),this.pending=[],this._status(h,!1,{terminal:!0,reason:this.endReason}),this.ws.close();return}if(l.type==="welcome"&&!r){if(l.protocol!==this.protocol||l.self!==this.selfId||!l.layout||!Array.isArray(l.state?.players)||!Array.isArray(l.state?.items)){o("\u673A\u8231\u6570\u636E\u6216\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");return}this.layout=l.layout;try{this._acceptState(l.state)}catch(h){o(h.message);return}this.welcomed=!0,r=!0,clearTimeout(this.connectTimer),this._status(this._roomLabel(),!0),this._startPing(),n({selfId:this.selfId,layout:this.layout,protocol:this.protocol});return}if(this.welcomed)if(l.type==="state"&&Array.isArray(l.players)&&Array.isArray(l.items))try{this._acceptState(l)}catch(h){this._status(h.message),this.disconnect()}else if(l.type==="result")if(this.protocol===1||l.actionId===null)this._emitResult(l);else{let h=this.pendingActions.get(l.actionId);h&&h.runId===l.runId&&h.type===l.actionType&&(this.pendingActions.delete(l.actionId),this._emitResult(l))}else l.type==="pong"&&l.time===this.pingSentAt&&this._status(this._roomLabel(),!0,{latencyMs:Math.max(0,Math.round(performance.now()-l.time))})}},this.ws.onerror=()=>{r||o("\u673A\u8231\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},this.ws.onclose=()=>{if(this._clearTimers(),!r){o("\u8FDE\u63A5\u5728\u767B\u673A\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5");return}this.ended=!0,this.pending=[],this.endReason||this._status("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u70B9\u51FB\u91CD\u65B0\u8FDE\u63A5")}})}_clearTimers(){clearTimeout(this.connectTimer),clearInterval(this.pingTimer)}_roomLabel(){return`${this.protocol===2?"\u77ED\u9014\u822A\u73ED":"\u4E91\u7AEF\u8BAD\u7EC3"} \xB7 \u623F\u95F4 ${this.cabinConfig.code}`}_startPing(){let e=()=>{if(!this.ended){if(performance.now()-this.lastStateAt>8e3){this.endReason="stale",this._status("\u540C\u6B65\u8D85\u65F6\uFF0C\u5DF2\u6682\u505C\u64CD\u4F5C\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5"),this.disconnect();return}this.pingSentAt=performance.now(),this._send({type:"ping",time:this.pingSentAt})}};e(),this.pingTimer=setInterval(e,3e3)}_send(e){return this.ended||!this.welcomed||this.ws?.readyState!==WebSocket.OPEN||this.ws.bufferedAmount>=32768?!1:(this.ws.send(JSON.stringify(e)),!0)}canSendInput(){return!this.ended&&this.welcomed&&performance.now()-this.lastStateAt<1200}sendInput(e){if(!this.canSendInput())return!1;let t={type:"input",seq:e.seq,forward:e.forward??0,strafe:e.strafe??0,yaw:e.yaw??0,pitch:e.pitch??0};return this.protocol===2&&Object.assign(t,{runId:this.lastSnapshot.runId,pilotThrottle:e.pilotThrottle??0,pilotPitch:e.pilotPitch??0,pilotRoll:e.pilotRoll??0,pilotBrake:e.pilotBrake??!1}),this._send(t)?(this.pending.push(t),this.pending.length>100&&this.pending.shift(),this._predict(this.predicted,t),!0):!1}sendAction(e){if(!this.canSendInput())return!1;if(this.protocol===2){if(!Fa.has(e.type)||!this.lastSnapshot.capabilities.actions.includes(e.type)||this.pendingActions.size>=64||this.nextActionId>=2**31)return!1;let t={type:e.type,actionId:this.nextActionId,runId:this.lastSnapshot.runId};if(e.type==="grab"){if(typeof e.item!="string")return!1;t.item=e.item}if(e.type==="give"){if(!Number.isInteger(e.target))return!1;t.target=e.target}if(e.type==="serve_passenger"){if(typeof e.targetId!="string")return!1;t.targetId=e.targetId}return this._send(t)?(this.pendingActions.set(t.actionId,t),this.nextActionId++,!0):!1}return e.type==="grab"&&typeof e.item=="string"?this._send({type:"grab",item:e.item}):e.type==="drop"?this._send({type:"drop"}):e.type==="give"&&Number.isInteger(e.target)?this._send({type:"give",target:e.target}):!1}_acceptState(e){this.protocol===2&&this.lastSnapshot&&e.runId!==this.lastSnapshot.runId&&(this.pending=[],this.rendered.clear(),this.pendingActions.clear()),this.lastStateAt=performance.now(),this.lastSnapshot=this._normalizeState(e);let t=this.lastSnapshot.players.find(n=>n.id===this.selfId);if(t){this.predicted={x:t.x,z:t.z},this.pending=this.pending.filter(n=>n.seq>t.ack);for(let n of this.pending)this._predict(this.predicted,n)}this._emitState(this.lastSnapshot)}_predict(e,t){if(!e||!this.layout||this.protocol===2&&this.lastSnapshot?.players.find(l=>l.id===this.selfId)?.piloting)return;let n=this.layout,s=n.radius,r=(l,h)=>{if(Math.abs(l)>n.width/2-s-.06||Math.abs(h)>n.length/2-s-.16)return!1;for(let u of n.colliders){let d=Math.max(u.x-u.width/2,Math.min(l,u.x+u.width/2)),f=Math.max(u.z-u.depth/2,Math.min(h,u.z+u.depth/2));if((l-d)**2+(h-f)**2<s**2)return!1}return!this.lastSnapshot.players.some(u=>u.id!==this.selfId&&(l-u.x)**2+(h-u.z)**2<(s*2)**2)},o=n.speed*Md/Math.max(1,Math.hypot(t.forward,t.strafe)),a=(-Math.sin(t.yaw)*t.forward+Math.cos(t.yaw)*t.strafe)*o,c=(-Math.cos(t.yaw)*t.forward-Math.sin(t.yaw)*t.strafe)*o;r(e.x+a,e.z)&&(e.x+=a),r(e.x,e.z+c)&&(e.z+=c)}getRenderState(e,t){if(!this.lastSnapshot)return null;let n=this.lastSnapshot.players.map(s=>{let r=s.id===this.selfId&&this.predicted||s,o=this.rendered.get(s.id);(!o||Math.hypot(o.x-r.x,o.z-r.z)>1.5)&&(o={x:r.x,z:r.z});let a=Math.min(1,e*18);return o.x+=(r.x-o.x)*a,o.z+=(r.z-o.z)*a,this.rendered.set(s.id,o),{...s,...o,...s.id===this.selfId&&t?{yaw:t.yaw,pitch:t.pitch}:{}}});for(let s of this.rendered.keys())n.some(r=>r.id===s)||this.rendered.delete(s);return{...this.lastSnapshot,players:n}}getInteractionHint(e=null){if(!this.canSendInput()||!this.lastSnapshot)return null;let t=this.lastSnapshot.players.find(o=>o.id===this.selfId);if(!t)return null;let n=e?.yaw??t.yaw,s=(o,a)=>{let c=o.x-t.x,l=o.z-t.z,h=Math.hypot(c,l);return h<=a&&(h<.2||(-Math.sin(n)*c-Math.cos(n)*l)/h>=.25)};if(t.held){let o=this.lastSnapshot.players.filter(a=>a.id!==t.id&&a.connected&&!a.held&&s(a,1.7)).sort((a,c)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(c.x-t.x,c.z-t.z))[0];return o?{type:"give",target:o.id,label:`\u6309 [G] \u9012\u7ED9 ${o.name}`}:null}let r=this.lastSnapshot.items.filter(o=>o.owner===null&&s(o,1.85)).sort((o,a)=>Math.hypot(o.x-t.x,o.z-t.z)-Math.hypot(a.x-t.x,a.z-t.z))[0];return r?{type:"grab",item:r.id,label:`\u6309 [E] \u62FF\u8D77 ${r.name}`}:null}_normalizeState(e){if(this.protocol===2)return qc(e);if(!e||e.flight)return e;let t=this.gameConfig?.routes?.airports?.[0]||{id:"flatville",name:"\u4E91\u7AEF\u8054\u673A\u6D4B\u8BD5\u673A\u8231",shortName:"Cloud Cabin",skyTheme:"sunny",distanceKm:24,runwayLengthM:920,mountainHeightM:0},n=(e.items||[]).map(r=>({kind:r.kind||r.id||"pillow",category:r.category||"tool",color:r.color||"#facc15",...r})),s=(e.players||[]).map(r=>({y:0,zone:"cabin",piloting:!1,overboard:!1,crouching:!1,isBot:!1,arrestedTimer:0,slapStunTimer:0,...r}));return{type:"state",epoch:e.epoch||"",tick:e.tick||0,phase:"boarding",day:1,cycleFlight:1,bankCash:0,quota:this.gameConfig?.routes?.quotas?.[0]||1500,currentAirport:t.name,routeChoices:[],route:t,microwave:{state:"idle",timer:0},flight:{doorOpen:!1,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,distanceRemainingKm:t.distanceKm,totalDistanceKm:t.distanceKm,runwayLengthM:t.runwayLengthM,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:760,bellyLanding:!1,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!1,seatbeltSign:!0,powerOn:!0,turbulence:0,skyHazard:null,warning:null,elapsedSec:(e.tick||0)*.05,report:null},players:s,items:n,passengers:[],hazards:[],projectiles:[],transfers:e.transfers||0,revision:e.revision||0,events:[]}}disconnect(){this.ended=!0,this.pending=[],this.pendingActions.clear(),this._clearTimers(),this.ticketController?.abort(),this.cancelConnect?.(),this.ws&&this.ws.readyState<WebSocket.CLOSING&&this.ws.close()}};var Sh=0,fl=1,Eh=2;var vi=1,wh=2,cs=3,ri=0,Wt=1,Xt=2,Mi=0,hs=1,pl=2,ml=3,gl=4,Th=5;var bi=100,Ah=101,Rh=102,Ch=103,Ih=104,Ph=200,Lh=201,Dh=202,Nh=203,xl=204,_l=205,Fh=206,Uh=207,Oh=208,Bh=209,zh=210,kh=211,Hh=212,Gh=213,Vh=214,Xr=0,qr=1,$r=2,Ji=3,Yr=4,Kr=5,Zr=6,Jr=7,yl=0,Wh=1,Xh=2,Pn=0,vl=1,Ml=2,bl=3,Sl=4,El=5,wl=6,Tl=7;var Al=300,Xn=301,oi=302,Ks=303,Zs=304,xi=1e3,wn=1001,Qr=1002,xt=1003,bo=1004;var Rl=1005;var kt=1006,qh=1007;var Si=1008;var qt=1009,Cl=1010,Il=1011,us=1012,So=1013,yn=1014,on=1015,vn=1016,Eo=1017,wo=1018,Ei=1020,Pl=35902,Ll=35899,Dl=1021,Nl=1022,Mn=1023,An=1026,Ln=1027,Fl=1028,To=1029,ai=1030,Ao=1031;var Ro=1033,Js=33776,Qs=33777,js=33778,er=33779,Co=35840,Io=35841,Po=35842,Lo=35843,Do=36196,No=37492,Fo=37496,Uo=37488,Oo=37489,tr=37490,Bo=37491,zo=37808,ko=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,$o=37816,Yo=37817,Ko=37818,Zo=37819,Jo=37820,Qo=37821,jo=36492,ea=36494,ta=36495,na=36283,ia=36284,nr=36285,sa=36286;var Ts=2300,jr=2301,Vr=2302,rl=2303,ol=2400,al=2401,ll=2402;var $h=3200;var ra=0,Yh=1,qn="",vt="srgb",As="srgb-linear",Rs="linear",rt="srgb";var Wr=7680;var Kh=519,Zh=512,Jh=513,Qh=514,Ul=515,jh=516,eu=517,Ol=518,Bl=519,zl=35044;var kl="300 es",sn=2e3,Qi=2001;function bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=Cs("canvas");return i.style.display="block",i}var $c={},ji=null;function Is(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function nu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=nu(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=nu(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in $c||($c[e]=!0,ze(...i))}function iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var su={[Xr]:Xr,[$r]:Zr,[Yr]:Yr,[Ji]:Kr,[qr]:qr,[Zr]:$r,[Jr]:Jr,[Kr]:Ji},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=1234567,Es=Math.PI/180,es=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Hl(i,e){return(i%e+e)%e}function wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Td(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(Hl(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ld(i,e){return i+Math.random()*(e-i)}function Dd(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(Yc=i);let e=Yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fd(i){return i*Es}function Ud(i){return i*es}function Od(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ir(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*h,a*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wi={DEG2RAD:Es,RAD2DEG:es,generateUUID:li,clamp:Ze,euclideanModulo:Hl,mapLinear:wd,inverseLerp:Td,lerp:ws,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Id,randInt:Pd,randFloat:Ld,randFloatSpread:Dd,seededRandom:Nd,degToRad:Fd,radToDeg:Ud,isPowerOfTwo:Od,ceilPowerOfTwo:Bd,floorPowerOfTwo:ir,setQuaternionFromProperEuler:zd,normalize:Vl,denormalize:Gl},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],b=r[o+3];if(u!==b||c!==d||l!==f||h!==x){let p=c*d+l*f+h*x+u*b;p<0&&(d=-d,f=-f,x=-x,b=-b,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,c=c*g+d*a,l=l*g+f*a,h=h*g+x*a,u=u*g+b*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+x*a,u=u*g+b*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new O,Kc=new Cn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],b=s[0],p=s[3],g=s[6],v=s[1],y=s[4],_=s[7],T=s[2],E=s[5],m=s[8];return r[0]=o*b+a*v+c*T,r[3]=o*p+a*y+c*E,r[6]=o*g+a*_+c*m,r[1]=l*b+h*v+u*T,r[4]=l*p+h*y+u*E,r[7]=l*g+h*_+u*m,r[2]=d*b+f*v+x*T,r[5]=d*p+f*y+x*E,r[8]=d*g+f*_+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new He,Zc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var Qe=kd();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Cs("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hd=0,ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ba(s[o].image)):r.push(Ba(s[o]))}else r=Ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Gd=0,za=new O,Ht=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=kt,o=Si,a=Mn,c=qt,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=li(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Al;Ht.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],b=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(g+1)/2,E=(h+d)/4,m=(u+b)/4,w=(x+p)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=m/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-x)*(p-x)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ps=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,b,p)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,b,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=b,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,b=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,b=l*u;t[0]=d+b*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,b=l*u;t[0]=d-b*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,b=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,b=a*l;t[0]=c*h,t[4]=b-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-b*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,b=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Wd)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Kn.crossVectors(n,Yt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Kn.crossVectors(n,Yt)),Kn.normalize(),mr.crossVectors(Yt,Kn),s[0]=Kn.x,s[4]=mr.x,s[8]=Yt.x,s[1]=Kn.y,s[5]=mr.y,s[9]=Yt.y,s[2]=Kn.z,s[6]=mr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],b=n[6],p=n[10],g=n[14],v=n[3],y=n[7],_=n[11],T=n[15],E=s[0],m=s[4],w=s[8],C=s[12],R=s[1],D=s[5],F=s[9],P=s[13],z=s[2],W=s[6],$=s[10],V=s[14],j=s[3],q=s[7],B=s[11],oe=s[15];return r[0]=o*E+a*R+c*z+l*j,r[4]=o*m+a*D+c*W+l*q,r[8]=o*w+a*F+c*$+l*B,r[12]=o*C+a*P+c*V+l*oe,r[1]=h*E+u*R+d*z+f*j,r[5]=h*m+u*D+d*W+f*q,r[9]=h*w+u*F+d*$+f*B,r[13]=h*C+u*P+d*V+f*oe,r[2]=x*E+b*R+p*z+g*j,r[6]=x*m+b*D+p*W+g*q,r[10]=x*w+b*F+p*$+g*B,r[14]=x*C+b*P+p*V+g*oe,r[3]=v*E+y*R+_*z+T*j,r[7]=v*m+y*D+_*W+T*q,r[11]=v*w+y*F+_*$+T*B,r[15]=v*C+y*P+_*V+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],b=e[7],p=e[11],g=e[15],v=c*f-l*d,y=a*f-l*u,_=a*d-c*u,T=o*f-l*h,E=o*d-c*h,m=o*u-a*h;return t*(b*v-p*y+g*_)-n*(x*v-p*T+g*E)+s*(x*y-b*T+g*m)-r*(x*_-b*E+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],b=e[13],p=e[14],g=e[15],v=t*a-n*o,y=t*c-s*o,_=t*l-r*o,T=n*c-s*a,E=n*l-r*a,m=s*l-r*c,w=h*b-u*x,C=h*p-d*x,R=h*g-f*x,D=u*p-d*b,F=u*g-f*b,P=d*g-f*p,z=v*P-y*F+_*D+T*R-E*C+m*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(a*P-c*F+l*D)*W,e[1]=(s*F-n*P-r*D)*W,e[2]=(b*m-p*E+g*T)*W,e[3]=(d*E-u*m-f*T)*W,e[4]=(c*R-o*P-l*C)*W,e[5]=(t*P-s*R+r*C)*W,e[6]=(p*_-x*m-g*y)*W,e[7]=(h*m-d*_+f*y)*W,e[8]=(o*F-a*R+l*w)*W,e[9]=(n*R-t*F-r*w)*W,e[10]=(x*E-b*_+g*v)*W,e[11]=(u*_-h*E-f*v)*W,e[12]=(a*C-o*D-c*w)*W,e[13]=(t*D-n*C+s*w)*W,e[14]=(b*y-x*T-p*v)*W,e[15]=(h*T-u*y+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,b=o*h,p=o*u,g=a*u,v=c*l,y=c*h,_=c*u,T=n.x,E=n.y,m=n.z;return s[0]=(1-(b+g))*T,s[1]=(f+_)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+g))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(x+y)*m,s[9]=(p-v)*m,s[10]=(1-(d+b))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ni.set(s[0],s[1],s[2]).length(),a=Ni.set(s[4],s[5],s[6]).length(),c=Ni.set(s[8],s[9],s[10]).length();r<0&&(o=-o),un.copy(this);let l=1/o,h=1/a,u=1/c;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=sn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,b;if(c)x=r/(o-r),b=o*r/(o-r);else if(a===sn)x=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Qi)x=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=sn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,b;if(c)x=1/(o-r),b=o/(o-r);else if(a===sn)x=-2/(o-r),b=-(o+r)/(o-r);else if(a===Qi)x=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ni=new O,un=new ft,Vd=new O(0,0,0),Wd=new O(1,1,1),Kn=new O,mr=new O,Yt=new O,Qc=new ft,jc=new Cn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xd=0,eh=new O,Fi=new Cn,Un=new ft,gr=new O,xs=new O,qd=new O,$d=new Cn,th=new O(1,0,0),nh=new O(0,1,0),ih=new O(0,0,1),sh={type:"added"},Yd={type:"removed"},Ui={type:"childadded",child:null},ka={type:"childremoved",child:null},Ha=!0,Ga=!0,Gt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Gn,n=new Cn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new He}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ha,this.matrixWorldAutoUpdate=Ga,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(xs,gr,this.up):Un.lookAt(gr,xs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Un),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),ka.child=e,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ha}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ha=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga=e}};Gt.DEFAULT_UP=new O(0,1,0);var $e=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),g=this._getHandJoint(l,b);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},di={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Hl(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Va(o,r,e+1/3),this.g=Va(o,r,e),this.b=Va(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Qe.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=vt){Qe.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(di),dn.s===0&&(dn.h=di.h),di.s===0&&(di.h=dn.h);let n=ws(dn.h,di.h,t),s=ws(dn.s,di.s,t),r=ws(dn.l,di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Xe;Xe.NAMES=ru;var Ds=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new O,On=new O,Wa=new O,Bn=new O,Oi=new O,Bi=new O,rh=new O,Xa=new O,qa=new O,$a=new O,Ya=new ht,Ka=new ht,Za=new ht,is=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),On.subVectors(n,t),Wa.subVectors(e,t);let o=fn.dot(fn),a=fn.dot(On),c=fn.dot(Wa),l=On.dot(On),h=On.dot(Wa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ya.setScalar(0),Ka.setScalar(0),Za.setScalar(0),Ya.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Ka,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),On.subVectors(e,t),fn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),fn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),Xa.subVectors(e,n);let c=Oi.dot(Xa),l=Bi.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,s);let h=Oi.dot(qa),u=Bi.dot(qa);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Oi,o);$a.subVectors(e,r);let f=Oi.dot($a),x=Bi.dot($a);if(x>=0&&f<=x)return t.copy(r);let b=f*l-c*x;if(b<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Bi,a);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return rh.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(rh,a);let g=1/(p+b+d);return o=b*g,a=d*g,t.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),_r.subVectors(this.max,_s),zi.subVectors(e.a,_s),ki.subVectors(e.b,_s),Hi.subVectors(e.c,_s),!Ja(Zd,zi,ki,Hi,_r)))return!1;Zn.subVectors(ki,zi),Jn.subVectors(Hi,ki),fi.subVectors(zi,Hi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-fi.z,fi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,fi.z,0,-fi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-fi.y,fi.x,0];return Ja(t,zi,ki,Hi,_r)?(yr.crossVectors(Zn,Jn),t=[yr.x,yr.y,yr.z],Ja(t,zi,ki,Hi,_r)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new O,new O,new O,new O,new O,new O,new O,new O],pn=new O,xr=new jn,zi=new O,ki=new O,Hi=new O,Zn=new O,Jn=new O,fi=new O,_s=new O,_r=new O,yr=new O,pi=new O,Zd=[1,0,0,0,1,0,0,0,1];function Ja(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var St=new O,vr=new Ne,Jd=0,gn=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?oa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.array)}};var Fs=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qd=new jn,ys=new O,Qa=new O,ss=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Qa)),this.expandByPoint(ys.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jd=0,nn=new ft,ja=new Gt,Gi=new O,Kt=new jn,vs=new jn,Sn=new O,Mr=new O,br=new O,Ut=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?Us:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mr.addVectors(this.boundingBox.min,Kt.min),br.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Mr),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Mr.addVectors(Kt.min,vs.min),br.addVectors(Kt.max,vs.max),Kt.expandByPoint(Mr),Kt.expandByPoint(br)):(Kt.expandByPoint(vs.min),Kt.expandByPoint(vs.max))}Kt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Sn.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(e,l),Sn.add(Gi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;let h=new O,u=new O,d=new O,f=new Ne,x=new Ne,b=new Ne,p=new O,g=new O;function v(C,R,D){l[C]=l[R]=l[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),b.fromBufferAttribute(r,D),u.sub(h),d.sub(h),x.sub(f),b.sub(f);let F=1/(x.x*b.y-b.x*x.y);isFinite(F)&&(p.copy(u).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(F),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-b.x).multiplyScalar(F),a[C].add(p),a[R].add(p),a[D].add(p),c[C].add(g),c[R].add(g),c[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let D=y[C],F=D.start,P=D.count;for(let z=F,W=Math.min(e.count,F+P);z<W;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new O,T=new O,E=new O,m=new O;function w(C){E.fromBufferAttribute(s,C),m.copy(E);let R=a[C];_.copy(R),_.sub(E.multiplyScalar(E.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),T.crossVectors(m,R);let F=T.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,R=n.count;C<R;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let b=0,p=c.length;b<p;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*h;for(let g=0;g<h;g++)d[x++]=l[f++]}return new gn(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zt=new O,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Is("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Is("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.data.array)}},el=new O,ef=new O,tf=new He,mn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(el),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tf.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nf=0,Vn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=li(),this.name="",this.type="Material",this.blending=hs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=_l,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_i=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vi,Ms=new O,Wi=new O,Xi=new O,qi=new Ne,bs=new Ne,ou=new ft,Sr=new O,Ss=new O,Er=new O,ah=new Ne,tl=new Ne,lh=new Ne,rs=class extends Gt{constructor(e=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(t,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Os(n,3,0,!1)),Vi.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Vi,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wr(Sr.set(-.5,-.5,0),Xi,o,Wi,s,r),wr(Ss.set(.5,-.5,0),Xi,o,Wi,s,r),wr(Er.set(.5,.5,0),Xi,o,Wi,s,r),ah.set(0,0),tl.set(1,0),lh.set(1,1);let a=e.ray.intersectTriangle(Sr,Ss,Er,!1,Ms);if(a===null&&(wr(Ss.set(-.5,.5,0),Xi,o,Wi,s,r),tl.set(0,1),a=e.ray.intersectTriangle(Sr,Er,Ss,!1,Ms),a===null))return;let c=e.ray.origin.distanceTo(Ms);c<e.near||c>e.far||t.push({distance:c,point:Ms.clone(),uv:is.getInterpolation(Ms,Sr,Ss,Er,ah,tl,lh,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function wr(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*qi.x-s*qi.y,bs.y=s*qi.x+r*qi.y):bs.copy(qi),i.copy(e),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(ou)}var kn=new O,nl=new O,Tr=new O,Ar=new O,so=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nl.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(nl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=Ar.dot(this.direction),c=-Ar.dot(Tr),l=Ar.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let b=1/h;u*=b,d*=b,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nl).addScaledVector(Tr,d),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,b=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,y=n.z-o.z,_=Math.abs(c),T=Math.abs(l),E=Math.abs(h),m,w,C,R,D,F,P,z,W,$,V,j;if(_>=T&&_>=E?(C=c,F=u,W=x,j=g,c>=0?(m=l,w=h,R=d,D=f,P=b,z=p,$=v,V=y):(m=h,w=l,R=f,D=d,P=p,z=b,$=y,V=v)):T>=E?(C=l,F=d,W=b,j=v,l>=0?(m=h,w=c,R=f,D=u,P=p,z=x,$=y,V=g):(m=c,w=h,R=u,D=f,P=x,z=p,$=g,V=y)):(C=h,F=f,W=p,j=y,h>=0?(m=c,w=l,R=u,D=d,P=x,z=b,$=g,V=v):(m=l,w=c,R=d,D=u,P=b,z=x,$=v,V=g)),C===0)return null;let q=m/C,B=w/C,oe=1/C,re=R-q*F,Ue=D-B*F,K=P-q*W,Y=z-B*W,te=$-q*j,me=V-B*j,ae=te*Y-me*K,we=re*me-Ue*te,nt=K*Ue-Y*re;if(s){if(ae<0||we<0||nt<0)return null}else if((ae<0||we<0||nt<0)&&(ae>0||we>0||nt>0))return null;let Se=ae+we+nt;if(Se===0)return null;let Re=oe*(ae*F+we*W+nt*j);return(Se>0?Re<0:Re>0)?null:this.at(Re/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ch=new ft,mi=new so,Rr=new ss,hh=new O,Cr=new O,Ir=new O,Pr=new O,uh=new O,dh=new O,fh=new O,Lr=new Ne,Dr=new Ne,Nr=new Ne,il=new ht,Fr=new ht,ph=new O,Ur=new O,U=class extends Gt{constructor(e=new Ut,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Fr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(il.fromBufferAttribute(o[l],t),a?Fr.addScaledVector(il,u):Fr.addScaledVector(il.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(Rr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Rr,hh)===null||mi.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(ch.copy(r).invert(),mi.copy(e.ray).applyMatrix4(ch),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=d.length;x<b;x++){let p=d[x],g=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let E=a.getX(_),m=a.getX(_+1),w=a.getX(_+2);s=Or(this,g,e,n,l,h,u,E,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let p=x,g=b;p<g;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Or(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=d.length;x<b;x++){let p=d[x],g=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let E=_,m=_+1,w=_+2;s=Or(this,g,e,n,l,h,u,E,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let p=x,g=b;p<g;p+=3){let v=p,y=p+1,_=p+2;s=Or(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function sf(i,e,t,n,s,r,o,a){let c;if(e.side===Wt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;Ur.copy(a),Ur.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ur);return l<t.near||l>t.far?null:{distance:l,point:Ur.clone(),object:i}}function Or(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Cr),i.getVertexAttribute("position",c,Ir),i.getVertexAttribute("position",l,Pr);let h=sf(i,e,t,n,Cr,Ir,Pr,ph);if(h){let u=new O;is.getBarycoord(ph,Cr,Ir,Pr,u),s&&(i.getVertexAttribute("uv",a,Lr),i.getVertexAttribute("uv",c,Dr),i.getVertexAttribute("uv",l,Nr),h.uv=new Ne().addScaledVector(Lr,u.x).addScaledVector(Dr,u.y).addScaledVector(Nr,u.z)),r&&(i.getVertexAttribute("uv1",a,Lr),i.getVertexAttribute("uv1",c,Dr),i.getVertexAttribute("uv1",l,Nr),h.uv1=new Ne().addScaledVector(Lr,u.x).addScaledVector(Dr,u.y).addScaledVector(Nr,u.z)),o&&(i.getVertexAttribute("normal",a,uh),i.getVertexAttribute("normal",c,dh),i.getVertexAttribute("normal",l,fh),h.normal=new O().addScaledVector(uh,u.x).addScaledVector(dh,u.y).addScaledVector(fh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};is.getNormal(Cr,Ir,Pr,d.normal),h.face=d,h.barycoord=u}return h}var ro=class extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,c,l=xt,h=xt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=new ss,rf=new Ne(.5,.5),Br=new O,ei=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],b=r[9],p=r[10],g=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,g-x,T-v).normalize(),s[1].setComponents(l+o,f+h,g+x,T+v).normalize(),s[2].setComponents(l+a,f+u,g+b,T+y).normalize(),s[3].setComponents(l-a,f-u,g-b,T-y).normalize(),n)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,g-p,T-_).normalize();else if(s[4].setComponents(l-c,f-d,g-p,T-_).normalize(),t===sn)s[5].setComponents(l+c,f+d,g+p,T+_).normalize();else if(t===Qi)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=rf.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new ft,oo=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bs=class extends Ht{constructor(e=[],t=Xn,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends Ht{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends Ht{constructor(e,t,n=yn,s,r,o,a=xt,c=xt,l,h=An,u=1){if(h!==An&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zs=class extends Wn{constructor(e,t=yn,n=Xn,s,r,o=xt,a=xt,c,l=An){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ks=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},be=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function x(b,p,g,v,y,_,T,E,m,w,C){let R=_/m,D=T/w,F=_/2,P=T/2,z=E/2,W=m+1,$=w+1,V=0,j=0,q=new O;for(let B=0;B<$;B++){let oe=B*D-P;for(let re=0;re<W;re++){let Ue=re*R-F;q[b]=Ue*v,q[p]=oe*y,q[g]=z,l.push(q.x,q.y,q.z),q[b]=0,q[p]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(re/m),u.push(1-B/w),V+=1}}for(let B=0;B<w;B++)for(let oe=0;oe<m;oe++){let re=d+oe+W*B,Ue=d+oe+W*(B+1),K=d+(oe+1)+W*(B+1),Y=d+(oe+1)+W*B;c.push(re,Ue,Y),c.push(Ue,K,Y),j+=6}a.addGroup(f,j,C),f+=j,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Vt=class i extends Ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,x=n*2+r,b=s+1,p=new O,g=new O;for(let v=0;v<=x;v++){let y=0,_=0,T=0,E=0;if(v<=n){let C=v/n,R=C*Math.PI/2;_=-h-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),y=C*u}else if(v<=n+r){let C=(v-n)/r;_=-h+C*t,T=e,E=0,y=u+C*d}else{let C=(v-n-r)/n,R=C*Math.PI/2;_=h+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),y=u+d+C*u}let m=Math.max(0,Math.min(1,y/f)),w=0;v===0?w=-.5/s:v===x&&(w=.5/s);for(let C=0;C<=s;C++){let R=C/s,D=R*Math.PI*2,F=Math.sin(D),P=Math.cos(D);g.x=-T*P,g.y=_,g.z=T*F,a.push(g.x,g.y,g.z),p.set(-T*P,E,T*F),p.normalize(),c.push(p.x,p.y,p.z),l.push(R+w,m)}if(v>0){let C=(v-1)*b;for(let R=0;R<s;R++){let D=C+R,F=C+R+1,P=v*b+R,z=v*b+R+1;o.push(D,F,P),o.push(F,z,P)}}}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yi=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,b=[],p=n/2,g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){let _=new O,T=new O,E=0,m=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let P=F/s,z=P*c+a,W=Math.sin(z),$=Math.cos(z);T.x=D*W,T.y=-R*n+p,T.z=D*$,u.push(T.x,T.y,T.z),_.set(W,m,$).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-R),C.push(x++)}b.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=b[C][w],D=b[C+1][w],F=b[C+1][w+1],P=b[C][w+1];(e>0||C!==0)&&(h.push(R,D,P),E+=3),(t>0||C!==r-1)&&(h.push(D,F,P),E+=3)}l.addGroup(g,E,0),g+=E}function y(_){let T=x,E=new Ne,m=new O,w=0,C=_===!0?e:t,R=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),x++;let D=x;for(let F=0;F<=s;F++){let z=F/s*c+a,W=Math.cos(z),$=Math.sin(z);m.x=C*$,m.y=p*R,m.z=C*W,u.push(m.x,m.y,m.z),d.push(0,R,0),E.x=W*.5+.5,E.y=$*.5*R+.5,f.push(E.x,E.y),x++}for(let F=0;F<s;F++){let P=T+F,z=D+F;_===!0?h.push(z,z+1,P):h.push(z+1,z,P),w+=3}l.addGroup(g,w,_===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},It=class i extends De{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new O,_=new O,T=new O;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],_),f(t[E+2],T),c(y,_,T,v)}function c(v,y,_,T){let E=T+1,m=[];for(let w=0;w<=E;w++){m[w]=[];let C=v.clone().lerp(_,w/E),R=y.clone().lerp(_,w/E),D=E-w;for(let F=0;F<=D;F++)F===0&&w===E?m[w][F]=C:m[w][F]=C.clone().lerp(R,F/D)}for(let w=0;w<E;w++)for(let C=0;C<2*(E-w)-1;C++){let R=Math.floor(C/2);C%2===0?(d(m[w][R+1]),d(m[w+1][R]),d(m[w][R])):(d(m[w][R+1]),d(m[w+1][R+1]),d(m[w+1][R]))}}function l(v){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(_,1-T)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],T=o[v+4],E=Math.max(y,_,T),m=Math.min(y,_,T);E>.9&&m<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){let v=new O,y=new O,_=new O,T=new O,E=new Ne,m=new Ne,w=new Ne;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),E.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),T.copy(v).add(y).add(_).divideScalar(3);let D=p(T);b(E,R+0,v,D),b(m,R+2,y,D),b(w,R+4,_,D)}}function b(v,y,_,T){T<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_n=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ti=class i extends Hs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],b=[],p=[];for(let g=0;g<h;g++){let v=g*d-o;for(let y=0;y<l;y++){let _=y*u-r;x.push(_,-v,0),b.push(0,0,1),p.push(y/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let y=v+l*g,_=v+l*(g+1),T=v+1+l*(g+1),E=v+1+l*g;f.push(y,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},os=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new O,x=new Ne;for(let b=0;b<=s;b++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let b=0;b<s;b++){let p=b*(n+1);for(let g=0;g<n;g++){let v=g+p,y=v,_=v+n+1,T=v+n+2,E=v+1;a.push(y,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var _t=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],x=[],b=[],p=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=o+y*a,T=e*Math.cos(_),E=Math.sqrt(e*e-T*T),m=0;g===0&&o===0?m=.5/t:g===n&&c===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),x.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),p.push(C+m,1-y),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],T=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&f.push(y,_,E),(g!==n-1||c<Math.PI)&&f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new O,f=new O,x=new O;for(let b=0;b<=n;b++){let p=o+b/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let g=(s+1)*b+p-1,v=(s+1)*(b-1)+p-1,y=(s+1)*(b-1)+p,_=(s+1)*b+p;c.push(g,v,_),c.push(v,y,_)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gh(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var au={clone:Ti,merge:Ot},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ao=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lo=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:r=e,a=2*t-n;break;case ll:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=e,c=2*n-t;break;case ll:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),b=x*x,p=b*x,g=-d*p+2*d*b-d*x,v=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*x+1,y=(-1-f)*p+(1.5+f)*b+.5*x,_=f*p-f*b;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[l+T]+y*o[c+T]+_*o[u+T];return r}},uo=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},fo=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),b=1-x;for(let p=0;p!==a;++p)r[p]=o[l+p]*b+o[c+p]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let b=o[l+x],p=o[c+x],g=f*d+x*2,v=u[g],y=u[g+1],_=e*d+x*2,T=h[_],E=h[_+1],m=hf(n,t,v,T,s);r[x]=lu(m,b,y,E,p)}return r}};function lu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=lu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=cf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),zr(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case jr:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break;case rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;zr(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;zr(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Fe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ed(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let b=t[u+x];if(b!==t[d+x]||b!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=jr;var ii=class extends Qt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ts;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var xo=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gs=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Qt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ts;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="vector";var yo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cu=new yo,vo=class{constructor(e){this.manager=e!==void 0?e:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sl=new ft,yh=new O,vh=new O,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kr=new O,Hr=new Cn,En=new O,Xs=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kr,Hr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Hr,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(kr,Hr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Hr,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new O,Mh=new Ne,bh=new Ne,Ft=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,bh),t.subVectors(bh,Mh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cl=class extends Ws{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends as{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hl=class extends Ws{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new hl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=-90,Ki=1,ls=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Yi,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Yi,Ki,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Yi,Ki,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Yi,Ki,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Yi,Ki,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Yi,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Mo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xl="\\[\\]\\.:\\/",uf=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",df="[^"+Xl.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",ql),pf=/(WCOD+)?/.source.replace("WCOD",df),mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),xf=new RegExp("^"+ff+pf+mf+gf+"$"),_f=["material","materials","bones","map"],Gr=["__proto__","constructor","prototype"],ul=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gr.includes(n)||Gr.includes(t.objectIndex)||Gr.includes(s)||Gr.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=ul;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);var dl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function $l(i,e,t,n){let s=yf(n);switch(t){case Dl:return i*e;case Fl:return i*e/s.components*s.byteLength;case To:return i*e/s.components*s.byteLength;case ai:return i*e*2/s.components*s.byteLength;case Ao:return i*e*2/s.components*s.byteLength;case Nl:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Ro:return i*e*4/s.components*s.byteLength;case Js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Lo:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(i,8)*Math.max(e,8)/2;case Do:case No:case Uo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case tr:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case ea:case ta:return Math.ceil(i/4)*Math.ceil(e/4)*16;case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nr:case sa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case qt:case Cl:return{byteLength:1,components:1};case us:case Il:case vn:return{byteLength:2,components:1};case Eo:case wo:return{byteLength:2,components:4};case yn:case So:case on:return{byteLength:4,components:1};case Pl:case Ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let b=d[f],p=d[x];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,b=d.length;x<b;x++){let p=d[x];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,vp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform float backgroundBlurriness;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:bf,alphahash_pars_fragment:Sf,alphamap_fragment:Ef,alphamap_pars_fragment:wf,alphatest_fragment:Tf,alphatest_pars_fragment:Af,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:Ff,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Hf,color_pars_fragment:Gf,color_pars_vertex:Vf,color_vertex:Wf,common:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:$f,displacementmap_vertex:Yf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Zf,colorspace_fragment:Jf,colorspace_pars_fragment:Qf,envmap_fragment:jf,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:vp,lights_fragment_maps:Mp,lights_fragment_end:bp,lightprobes_pars_fragment:Sp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ap,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:Fp,morphnormal_vertex:Up,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Yp,opaque_fragment:Kp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Qp,dithering_fragment:jp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:om,skinbase_vertex:am,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:vm,background_vert:Mm,background_frag:bm,backgroundCube_vert:Sm,backgroundCube_frag:Em,cube_vert:wm,cube_frag:Tm,depth_vert:Am,depth_frag:Rm,distance_vert:Cm,distance_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Nm,meshbasic_vert:Fm,meshbasic_frag:Um,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:Vm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:$m,meshtoon_frag:Ym,points_vert:Km,points_frag:Zm,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:jm,sprite_frag:eg},or=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new be(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Mi});r.uniforms.tEquirect.value=t;let o=new U(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=kt),new ls(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ca=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ls(1,10,null),this._boxMesh=new U(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xn||e.mapping===oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ha(i,e,t){return new or(i,{minFilter:Si,generateMipmaps:e,type:vn,colorSpace:As,depthBuffer:t})}function fs(i,e,t){return new In({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Wt,blending:Mi,depthTest:!1,depthWrite:!1})}function hu(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tg=256,du=256,ng=512,Zl=class{constructor(e){this._cubeMapGenerator=new ca(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ir(6/r),16),tg),a=Math.min(2*o,du),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ha(o,!1,!1),n.texture.minFilter=kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ig());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xn||e.mapping===oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ir(s),du),ng);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ha(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ig(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Nn={basic:{uniforms:Ot([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ot([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ot([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ot([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ot([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ot([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ot([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ot([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ot([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ot([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ot([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Ot([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Ot([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Nn.physical={uniforms:Ot([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var aa={r:0,b:0,g:0},sg=new ft,Lu=new He;Lu.set(-1,0,0,0,1,0,0,0,1);function rg(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,x=null;function b(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let m=E.mapping;(m===Xn||m===oi||m===Ks||m===Zs)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){let E=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==w){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Zl(i)),m.renderTarget=x.fromTexture(E,w,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function g(T){let E=!1,m=b(T);m===null?y(o,a):m&&m.isColor&&(y(m,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,E){let m=b(E);m&&m.isCubeTexture?(l===void 0&&(l=new U(new be(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ti(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lu),l.material.toneMapped=Qe.getTransfer(m.colorSpace)!==rt,(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new U(new rn(2,2),new In({name:"BackgroundMaterial",uniforms:Ti(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(m.colorSpace)!==rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,E){T.getRGB(aa,Wl(i)),t.buffers.color.setClear(aa.r,aa.g,aa.b,E,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,y(o,a)},render:g,addToRenderList:v,dispose:_}}function og(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,F,P,z,W){let $=!1,V=u(D,z,P,F);r!==V&&(r=V,l(r.object)),$=f(D,z,P,W),$&&x(D,z,P,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(D,F,P,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,F,P,z){let W=z.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let V=D.isInstancedMesh===!0?D.id:0,j=$[V];j===void 0&&(j={},$[V]=j);let q=j[P.id];q===void 0&&(q={},j[P.id]=q);let B=q[W];return B===void 0&&(B=d(c()),q[W]=B),B}function d(D){let F=[],P=[],z=[];for(let W=0;W<t;W++)F[W]=0,P[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,F,P,z){let W=r.attributes,$=F.attributes,V=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let oe=W[q],re=$[q];if(re===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),oe===void 0||oe.attribute!==re||re&&oe.data!==re.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function x(D,F,P,z){let W={},$=F.attributes,V=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let oe=$[q];oe===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let re={};re.attribute=oe,oe&&oe.data&&(re.data=oe.data),W[q]=re,V++}r.attributes=W,r.attributesNum=V,r.index=z}function b(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function p(D){g(D,0)}function g(D,F){let P=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;P[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),W[D]!==F&&(i.vertexAttribDivisor(D,F),W[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,z=F.length;P<z;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function y(D,F,P,z,W,$,V){V===!0?i.vertexAttribIPointer(D,F,P,W,$):i.vertexAttribPointer(D,F,P,z,W,$)}function _(D,F,P,z){b();let W=z.attributes,$=P.getAttributes(),V=F.defaultAttributeValues;for(let j in $){let q=$[j];if(q.location>=0){let B=W[j];if(B===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let oe=B.normalized,re=B.itemSize,Ue=e.get(B);if(Ue===void 0)continue;let K=Ue.buffer,Y=Ue.type,te=Ue.bytesPerElement,me=Y===i.INT||Y===i.UNSIGNED_INT||B.gpuType===So;if(B.isInterleavedBufferAttribute){let ae=B.data,we=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,nt=B.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)g(q.location+Se,ae.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<q.locationSize;Se++)p(q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Se=0;Se<q.locationSize;Se++)y(q.location+Se,re/q.locationSize,Y,oe,we*te,(nt+re/q.locationSize*Se)*te,me)}else{if(B.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)g(q.location+ae,B.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ae=0;ae<q.locationSize;ae++)p(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ae=0;ae<q.locationSize;ae++)y(q.location+ae,re/q.locationSize,Y,oe,re*te,re/q.locationSize*ae*te,me)}}else if(V!==void 0){let oe=V[j];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(q.location,oe);break;case 3:i.vertexAttrib3fv(q.location,oe);break;case 4:i.vertexAttrib4fv(q.location,oe);break;default:i.vertexAttrib1fv(q.location,oe)}}}}v()}function T(){C();for(let D in n){let F=n[D];for(let P in F){let z=F[P];for(let W in z){let $=z[W];for(let V in $)h($[V].object),delete $[V];delete z[W]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let z=F[P];for(let W in z){let $=z[W];for(let V in $)h($[V].object),delete $[V];delete z[W]}}delete n[D.id]}function m(D){for(let F in n){let P=n[F];for(let z in P){let W=P[z];if(W[D.id]===void 0)continue;let $=W[D.id];for(let V in $)h($[V].object),delete $[V];delete W[D.id]}}}function w(D){for(let F in n){let P=n[F],z=D.isInstancedMesh===!0?D.id:0,W=P[z];if(W!==void 0){for(let $ in W){let V=W[$];for(let j in V)h(V[j].object),delete V[j];delete W[$]}delete P[z],Object.keys(P).length===0&&delete n[F]}}}function C(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function ag(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Mn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let w=m===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==qt&&m!==on&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:E}}function cg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mn,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,b=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,y=v*4,_=g.clippingState||null;c.value=_,_=h(x,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let b=u!==null?u.length:0,p=null;if(b!==0){if(p=c.value,x!==!0||p===null){let g=f+b*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=f;y!==b;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var fu=256,hg=3,ug=20,Du=256,Nu=16,dg=3,fg=new O,pg=new Xe,ua=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ca(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(pg));let p=new ls(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fu,ir(e))}_fromTexture(e,t){e.mapping===Xn||e.mapping===oi?this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ha(e,!1,!1),n=Math.log2(e)-hg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ha(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mg(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function gg(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function xg(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function _g(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ks||f===Zs)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new or(x.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Ks||f===Zs,b=f===Xn||f===oi;if(x||b){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ua(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return x&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new ua(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Ks?d.mapping=Xn:f===Zs&&(d.mapping=oi),d}function c(d){let f=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&f++;return f===x}function l(d){let f=d.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function u(x){let b=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let v=b!==null?b.count:p.count-1,y=p.count>=65535?Us:Fs,_=new y(Math.ceil(v/3)*6,1),T=_.array;if(b!==null){let m=b.array;g=b.version;for(let w=0,C=0;w<v;w+=3){let R=m[w+0],D=m[w+1],F=m[w+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=F,T[C++]=F,T[C++]=R}}else{g=p.version;for(let m=0,w=0;m<v;m+=3){let C=m+0,R=m+1,D=m+2;T[w++]=C,T[w++]=R,T[w++]=R,T[w++]=D,T[w++]=D,T[w++]=C}}_.version=g;let E=r.get(x);E&&e.remove(E),r.set(x,_)}function d(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Mg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let p=0;p<f;p++)b+=d[p];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),b===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*u),m=new Ps(E,_,T,u);m.type=on,m.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let D=p[R],F=g[R],P=v[R],z=_*T*4*R;for(let W=0;W<D.count;W++){let $=W*w;f===!0&&(s.fromBufferAttribute(D,W),E[z+$+0]=s.x,E[z+$+1]=s.y,E[z+$+2]=s.z,E[z+$+3]=0),x===!0&&(s.fromBufferAttribute(F,W),E[z+$+4]=s.x,E[z+$+5]=s.y,E[z+$+6]=s.z,E[z+$+7]=0),b===!0&&(s.fromBufferAttribute(P,W),E[z+$+8]=s.x,E[z+$+9]=s.y,E[z+$+10]=s.z,E[z+$+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new Ne(_,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Eg(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var wg={[vl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[El]:"CUSTOM_TONE_MAPPING"};function Tg(i,e,t,n,s,r){let o=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ut;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new U(h,u),f=new $s(-1,1,1,-1,0,1),x=null,b=null,p=!1,g,v=null,y=[],_=!1,T=performance.now();this.setSize=function(E,m){o.setSize(E,m),a!==null&&a.setSize(E,m),c!==null&&c.setSize(E,m);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(E,m)}},this.setEffects=function(E){y=E,_=y.length>0&&y[0].isRenderPass===!0;let m=o.width,w=o.height;y.length>0&&a===null&&(a=new Zt(m,w,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(m,w,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Wn(m,w),r===!0&&(l.format=Ln,l.type=Ei)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let D=y[R];D.setSize&&D.setSize(m,w),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(E,m){if(p||E.toneMapping===Pn&&y.length===0)return!1;if(v=m,m!==null){let w=m.width,C=m.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return _===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Pn,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=g,p=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let C=o,R=a;for(let D=0;D<y.length;D++){let F=y[D];F.enabled!==!1&&(F.render(E,R,C,w),F.needsSwap!==!1&&(C=R,R=R===a?c:a))}if(x!==E.outputColorSpace||b!==E.toneMapping){x=E.outputColorSpace,b=E.toneMapping,u.defines={},Qe.getTransfer(x)===rt&&(u.defines.SRGB_TRANSFER="");let D=wg[b];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fu=new Ht,Uu=new Wn(1,1),Ou=new zs(1),Bu=new Ps,zu=new no,ku=new Bs,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),_u=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fa(i,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),At(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),At(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),At(t,n)}}function Ng(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function pa(i){return i.version===0&&(i.compareFunction=Bl,i.needsUpdate=!0),i}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pa(Uu):r=Fu,t.setTexture2D(e||r,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pa(Ou):r=ku,t.setTextureCube(e||r,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bu,s)}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Ug;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Yg(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Kg(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Zg(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Jg(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qg(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jg(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e0(i,e){i.uniform1iv(this.addr,e)}function t0(i,e){i.uniform2iv(this.addr,e)}function n0(i,e){i.uniform3iv(this.addr,e)}function i0(i,e){i.uniform4iv(this.addr,e)}function s0(i,e){i.uniform1uiv(this.addr,e)}function r0(i,e){i.uniform2uiv(this.addr,e)}function o0(i,e){i.uniform3uiv(this.addr,e)}function a0(i,e){i.uniform4uiv(this.addr,e)}function l0(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pa(Uu):o=Fu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c0(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zu,r[o])}function h0(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pa(Ou):o=ku;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function u0(i,e,t){let n=this.cache,s=e.length,r=fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bu,r[o])}function d0(i){switch(i){case 5126:return $g;case 35664:return Yg;case 35665:return Kg;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return o0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d0(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function f0(i,e,t){let n=i.name,s=n.length;for(Yl.lastIndex=0;;){let r=Yl.exec(n),o=Yl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yu(t,l===void 0?new Jl(a,i,e):new Ql(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new jl(a),yu(t,u)),t=u}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);f0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p0=37297,m0=0;function g0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mu=new He;function x0(i){Qe._getMatrix(Mu,Qe.workingColorSpace,i);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+g0(i.getShaderSource(e),a)}else return r}function _0(i,e){let t=x0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y0={[vl]:"Linear",[Ml]:"Reinhard",[bl]:"Cineon",[Sl]:"ACESFilmic",[wl]:"AgX",[Tl]:"Neutral",[El]:"Custom"};function v0(i,e){let t=y0[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new O;function M0(){Qe.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function S0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rr(i){return i!==""}function Su(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(w0,T0)}function T0(i,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ec(t)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(A0,R0)}function R0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var C0={[vi]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function I0(i){return C0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P0={[oi]:"ENVMAP_MODE_REFRACTION"};function L0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D0={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function N0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D0[i.combine]||"ENVMAP_BLENDING_NONE"}function F0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=I0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L0(t),u=N0(t),d=b0(t),f=S0(r),x=s.createProgram(),b,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(b=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Pn?v0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,_0("linearToOutputTexel",t.outputColorSpace),M0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),o=ec(o),o=Su(o,t),o=Eu(o,t),a=ec(a),a=Su(a,t),a=Eu(a,t),o=wu(o),a=wu(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+b+o,y=g+p+a,_=vu(s,s.VERTEX_SHADER,v),T=vu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(T)||"",z=D.trim(),W=F.trim(),$=P.trim(),V=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,T);else{let q=bu(s,_,"vertex"),B=bu(s,T,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+q+`
`+B)}else z!==""?ze("WebGLProgram: Program Info Log:",z):(W===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:b},fragmentShader:{log:$,prefix:p}})}s.deleteShader(_),s.deleteShader(T),m=new ds(s,x),w=E0(s,x)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,p0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}var U0=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}},nc=class{constructor(e){this.id=U0++,this.code=e,this.usedTimes=0}};function O0(i){return i===ai||i===tr||i===nr}function B0(i,e,t,n,s,r){let o=new Ls,a=new tc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,w,C,R,D,F){let P=R.fog,z=D.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=e.get(m.envMap||W,$),j=d[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&ze("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,oe=B!==void 0?B.length:0,re=0;z.morphAttributes.position!==void 0&&(re=1),z.morphAttributes.normal!==void 0&&(re=2),z.morphAttributes.color!==void 0&&(re=3);let Ue,K,Y,te;if(j){let ye=Nn[j];Ue=ye.vertexShader,K=ye.fragmentShader}else{Ue=m.vertexShader,K=m.fragmentShader;let ye=a.getVertexShaderStage(m),qe=a.getFragmentShaderStage(m);a.update(m,ye,qe),Y=ye.id,te=qe.id}let me=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),we=D.isInstancedMesh===!0,nt=D.isBatchedMesh===!0,Se=!!m.map,Re=!!m.matcap,Ve=!!V,Pe=Ve&&V.isPMREMTexture===!0,st=!!m.aoMap,ot=!!m.lightMap,Mt=!!m.bumpMap&&m.wireframe===!1,pt=!!m.normalMap,an=!!m.displacementMap,Ct=!!m.emissiveMap,$t=!!m.metalnessMap,jt=!!m.roughnessMap,en=m.anisotropy>0,N=m.clearcoat>0,tn=m.diffuseRoughness>0,mt=m.dispersion>0,gt=m.retroreflectivity>0,ue=m.iridescence>0,Et=m.sheen>0,Oe=m.transmission>0,Ge=en&&!!m.anisotropyMap,A=N&&!!m.clearcoatMap,M=N&&!!m.clearcoatNormalMap,k=N&&!!m.clearcoatRoughnessMap,ne=tn&&!!m.diffuseRoughnessMap,ee=ue&&!!m.iridescenceMap,ce=ue&&!!m.iridescenceThicknessMap,de=Et&&!!m.sheenColorMap,J=Et&&!!m.sheenRoughnessMap,Q=!!m.specularMap,he=!!m.specularColorMap,Ee=!!m.specularIntensityMap,I=Oe&&!!m.transmissionMap,Z=Oe&&!!m.thicknessMap,ie=!!m.gradientMap,le=!!m.alphaMap,ge=m.alphaTest>0,_e=!!m.alphaHash,Be=!!m.extensions,se=Pn;m.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(se=i.toneMapping);let We=Pe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ie={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:Ue,fragmentShader:K,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:nt,batchingColor:nt&&D._colorsTexture!==null,instancing:we,instancingColor:we&&D.instanceColor!==null,instancingMorph:we&&D.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Se,matcap:Re,envMap:Ve,envMapMode:Ve&&V.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?We.length-1:null,envMapSize:Pe?We[0].width:null,aoMap:st,lightMap:ot,bumpMap:Mt,normalMap:pt,displacementMap:an,emissiveMap:Ct,normalMapObjectSpace:pt&&m.normalMapType===Yh,normalMapTangentSpace:pt&&m.normalMapType===ra,packedNormalMap:pt&&m.normalMapType===ra&&O0(m.normalMap.format),metalnessMap:$t,roughnessMap:jt,anisotropy:en,anisotropyMap:Ge,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:tn,diffuseRoughnessMap:ne,dispersion:mt,retroreflection:gt,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:Et,sheenColorMap:de,sheenRoughnessMap:J,specularMap:Q,specularColorMap:he,specularIntensityMap:Ee,transmission:Oe,transmissionMap:I,thicknessMap:Z,gradientMap:ie,opaque:m.transparent===!1&&m.blending===hs&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:_e,combine:m.combine,mapUv:Se&&f(m.map.channel),aoMapUv:st&&f(m.aoMap.channel),lightMapUv:ot&&f(m.lightMap.channel),bumpMapUv:Mt&&f(m.bumpMap.channel),normalMapUv:pt&&f(m.normalMap.channel),displacementMapUv:an&&f(m.displacementMap.channel),emissiveMapUv:Ct&&f(m.emissiveMap.channel),metalnessMapUv:$t&&f(m.metalnessMap.channel),roughnessMapUv:jt&&f(m.roughnessMap.channel),anisotropyMapUv:Ge&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(m.sheenRoughnessMap.channel),specularMapUv:Q&&f(m.specularMap.channel),specularColorMapUv:he&&f(m.specularColorMap.channel),specularIntensityMapUv:Ee&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:Z&&f(m.thicknessMap.channel),alphaMapUv:le&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||en),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Se||le),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Se&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===rt,decodeVideoTextureEmissive:Ct&&m.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(m.emissiveMap.colorSpace)===rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xt,flipSided:m.side===Wt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Be&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&m.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function b(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)w.push(C),w.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(p(w,m),g(w,m)),w.push(m.customProgramCacheKey),w.join()}function p(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function g(m,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let w=d[m.type],C;if(w){let R=Nn[w];C=au.clone(R.uniforms)}else C=m.uniforms;return C}function y(m,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new F0(i,w,m,s),l.push(C),h.set(w,C)),C}function _(m){if(--m.usedTimes===0){let w=l.indexOf(m);l[w]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){a.remove(m)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:E}}function z0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,b,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=o(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function c(d,f,x,b,p,g,v){v.reversedDepth===!0&&(p=-p);let y=a(d,f,x,b,p,g);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):t.push(y)}function l(d,f,x,b,p,g){let v=a(d,f,x,b,p,g);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||k0),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function u(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function H0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ru,i.set(n,[o])):s>=r.length?(o=new Ru,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function V0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W0=0;function X0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q0(i){let e=new G0,t=V0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ft,o=new ft;function a(l){let h=0,u=0,d=0,f=0,x=0,b=0,p=0,g=0,v=0,y=0,_=0,T=0,E=0,m=0,w=0,C=0;l.sort(X0);for(let D=0,F=l.length;D<F;D++){let P=l[D],z=P.color,W=P.intensity,$=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ai?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,B=t.get(P);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[x]=B,n.sunShadowMap[x]=V;let oe=q.getViewportCount();for(let re=0;re<oe;re++)n.sunShadowMatrix[b+re]=q.getMatrix(re),n.sunShadowCascade[b+re]=q._cascadeData[re];b+=oe,x++}n.sun[f]=j,f++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,B=t.get(P);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=j,p++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(z).multiplyScalar(W),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[v]=j;let q=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=V,m++}v++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(z).multiplyScalar(W),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=j,y++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let q=P.shadow,B=t.get(P);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=j,g++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(W),j.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[_]=j,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==m||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=m,R.numSpotMaps=w,n.version=W0++)}function c(l,h){let u=0,d=0,f=0,x=0,b=0,p=0,g=h.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let _=l[v];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),b++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Cu(i){let e=new q0(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cu(i),e.set(s,[a])):r>=o.length?(a=new Cu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`,Z0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],J0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Iu=new ft,sr=new O,Kl=new O;function Q0(i,e,t){let n=new ei,s=new Ne,r=new Ne,o=new ht,a=new lo,c=new co,l={},h=t.maxTextureSize,u={[ri]:Wt,[Wt]:ri,[Xt]:Xt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Y0,fragmentShader:K0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new U(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let g=this.type;this.render=function(E,m,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===wh&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=g!==this.type;P&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=E.length;z<W;z++){let $=E[z],V=$.shadow;if(V===void 0){ze("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===cs){if($.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Zt(s.x,s.y,{format:ai,type:vn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Wn(s.x,s.y,on),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=An,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt}else $.isPointLight?(V.map=new or(s.x),V.map.depthTexture=new zs(s.x,yn)):(V.map=new Zt(s.x,s.y),V.map.depthTexture=new Wn(s.x,s.y,yn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=An,this.type===vi?(V.map.depthTexture.compareFunction=q?Ol:Ul,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,w);let oe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let re=0;re<B;re++){let Ue=V.getCamera(re);if($.isPointLight){let K=V.camera,Y=V.matrix,te=$.distance||K.far;te!==K.far&&(K.far=te,K.updateProjectionMatrix()),sr.setFromMatrixPosition($.matrixWorld),K.position.copy(sr),Kl.copy(K.position),Kl.add(Z0[re]),K.up.copy(J0[re]),K.lookAt(Kl),K.updateMatrixWorld(),Y.makeTranslation(-sr.x,-sr.y,-sr.z),Iu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Iu,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,re),i.clear();else{re===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(re);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(o)}n=V.getFrustum(re),_(m,w,Ue,$,oe,this.type)}V.isPointLightShadow!==!0&&this.type===cs&&v(V,w),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,D)};function v(E,m){let w=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zt(s.x,s.y,{format:ai,type:vn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,w,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,w,f,b,null)}function y(E,m,w,C){let R=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,P=m.uuid,z=l[F];z===void 0&&(z={},l[F]=z);let W=z[P];W===void 0&&(W=R.clone(),z[P]=W,m.addEventListener("dispose",T)),R=W}if(R.visible=m.visible,R.wireframe=m.wireframe,C===cs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=w}return R}function _(E,m,w,C,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===cs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let z=e.update(E),W=E.material;if(Array.isArray(W)){let $=z.groups;for(let V=0,j=$.length;V<j;V++){let q=$[V],B=W[q.materialIndex];if(B&&B.visible){let oe=y(E,B,C,D);E.onBeforeShadow(i,E,m,w,z,oe,q),i.renderBufferDirect(w,null,z,oe,E,q),E.onAfterShadow(i,E,m,w,z,oe,q)}}}else if(W.visible){let $=y(E,W,C,D);E.onBeforeShadow(i,E,m,w,z,$,null),i.renderBufferDirect(w,null,z,$,E,null),E.onAfterShadow(i,E,m,w,z,$,null)}}let P=E.children;for(let z=0,W=P.length;z<W;z++)_(P[z],m,w,C,R,D)}function T(E){E.target.removeEventListener("dispose",T);for(let w in l){let C=l[w],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function j0(i,e){function t(){let I=!1,Z=new ht,ie=null,le=new ht(0,0,0,0);return{setMask:function(ge){ie!==ge&&!I&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){I=ge},setClear:function(ge,_e,Be,se,We){We===!0&&(ge*=se,_e*=se,Be*=se),Z.set(ge,_e,Be,se),le.equals(Z)===!1&&(i.clearColor(ge,_e,Be,se),le.copy(Z))},reset:function(){I=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,ie=null,le=null,ge=null;return{setReversed:function(_e){if(Z!==_e){let Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Z=_e;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(_e){_e?ae(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!I&&(i.depthMask(_e),ie=_e)},setFunc:function(_e){if(Z&&(_e=su[_e]),le!==_e){switch(_e){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=_e}},setLocked:function(_e){I=_e},setClear:function(_e){ge!==_e&&(ge=_e,Z&&(_e=1-_e),i.clearDepth(_e))},reset:function(){I=!1,ie=null,le=null,ge=null,Z=!1}}}function s(){let I=!1,Z=null,ie=null,le=null,ge=null,_e=null,Be=null,se=null,We=null;return{setTest:function(Ie){I||(Ie?ae(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ie){Z!==Ie&&!I&&(i.stencilMask(Ie),Z=Ie)},setFunc:function(Ie,ye,qe){(ie!==Ie||le!==ye||ge!==qe)&&(i.stencilFunc(Ie,ye,qe),ie=Ie,le=ye,ge=qe)},setOp:function(Ie,ye,qe){(_e!==Ie||Be!==ye||se!==qe)&&(i.stencilOp(Ie,ye,qe),_e=Ie,Be=ye,se=qe)},setLocked:function(Ie){I=Ie},setClear:function(Ie){We!==Ie&&(i.clearStencil(Ie),We=Ie)},reset:function(){I=!1,Z=null,ie=null,le=null,ge=null,_e=null,Be=null,se=null,We=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],b=null,p=!1,g=null,v=null,y=null,_=null,T=null,E=null,m=null,w=new Xe(0,0,0),C=0,R=!1,D=null,F=null,P=null,z=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=j>=2);let B=null,oe={},re=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),K=new ht().fromArray(re),Y=new ht().fromArray(Ue);function te(I,Z,ie,le){let ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(I,_e),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ie;Be++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}let me={};me[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ji),pt(!1),an(fl),ae(i.CULL_FACE),ot(Mi);function ae(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function we(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function nt(I,Z){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[I]===Z?!1:(i.bindFramebuffer(I,Z),d[I]=Z,!0)}function Se(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Re(I,Z){let ie=x,le=!1;if(I){ie=f.get(Z),ie===void 0&&(ie=[],f.set(Z,ie));let ge=I.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Be=ge.length;_e<Be;_e++)ie[_e]=i.COLOR_ATTACHMENT0+_e;ie.length=ge.length,le=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,le=!0);le&&i.drawBuffers(ie)}function Ve(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Pe={[bi]:i.FUNC_ADD,[Ah]:i.FUNC_SUBTRACT,[Rh]:i.FUNC_REVERSE_SUBTRACT};Pe[Ch]=i.MIN,Pe[Ih]=i.MAX;let st={[Ph]:i.ZERO,[Lh]:i.ONE,[Dh]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Hh]:i.ONE_MINUS_CONSTANT_COLOR,[Gh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(I,Z,ie,le,ge,_e,Be,se,We,Ie){if(I===Mi){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),I!==Th){if(I!==g||Ie!==R){if((v!==bi||T!==bi)&&(i.blendEquation(i.FUNC_ADD),v=bi,T=bi),Ie)switch(I){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}y=null,_=null,E=null,m=null,w.set(0,0,0),C=0,g=I,R=Ie}return}ge=ge||Z,_e=_e||ie,Be=Be||le,(Z!==v||ge!==T)&&(i.blendEquationSeparate(Pe[Z],Pe[ge]),v=Z,T=ge),(ie!==y||le!==_||_e!==E||Be!==m)&&(i.blendFuncSeparate(st[ie],st[le],st[_e],st[Be]),y=ie,_=le,E=_e,m=Be),(se.equals(w)===!1||We!==C)&&(i.blendColor(se.r,se.g,se.b,We),w.copy(se),C=We),g=I,R=!1}function Mt(I,Z){I.side===Xt?we(i.CULL_FACE):ae(i.CULL_FACE);let ie=I.side===Wt;Z&&(ie=!ie),pt(ie),I.blending===hs&&I.transparent===!1?ot(Mi):ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;a.setTest(le),le&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$t(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function an(I){I!==Sh?(ae(i.CULL_FACE),I!==F&&(I===fl?i.cullFace(i.BACK):I===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),F=I}function Ct(I){I!==P&&(V&&i.lineWidth(I),P=I)}function $t(I,Z,ie){I?(ae(i.POLYGON_OFFSET_FILL),(z!==Z||W!==ie)&&(z=Z,W=ie,o.getReversed()&&(Z=-Z,ie=-ie),i.polygonOffset(Z,ie))):we(i.POLYGON_OFFSET_FILL)}function jt(I){I?ae(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function en(I){I===void 0&&(I=i.TEXTURE0+$-1),B!==I&&(i.activeTexture(I),B=I)}function N(I,Z,ie){ie===void 0&&(B===null?ie=i.TEXTURE0+$-1:ie=B);let le=oe[ie];le===void 0&&(le={type:void 0,texture:void 0},oe[ie]=le),(le.type!==I||le.texture!==Z)&&(B!==ie&&(i.activeTexture(ie),B=ie),i.bindTexture(I,Z||me[I]),le.type=I,le.texture=Z)}function tn(){let I=oe[B];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ue(){try{i.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Et(){try{i.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ne(){try{i.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function ee(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ce(I,Z){u[I]!==Z&&(i.pixelStorei(I,Z),u[I]=Z)}function de(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function J(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Q(I,Z){let ie=l.get(Z);ie===void 0&&(ie=new WeakMap,l.set(Z,ie));let le=ie.get(I);le===void 0&&(le=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,le,le),ie.set(I,le))}function he(I,Z,ie){let ge=l.get(Z).get(I);c[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),c[ge]=ie)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,oe={},d={},c={},f=new WeakMap,x=[],b=null,p=!1,g=null,v=null,y=null,_=null,T=null,E=null,m=null,w=new Xe(0,0,0),C=0,R=!1,D=null,F=null,P=null,z=null,W=null,K.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:we,bindFramebuffer:nt,getBoundFramebuffer:Se,drawBuffers:Re,useProgram:Ve,setBlending:ot,setMaterial:Mt,setFlipSided:pt,setCullFace:an,setLineWidth:Ct,setPolygonOffset:$t,setScissorTest:jt,activeTexture:en,bindTexture:N,unbindTexture:tn,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:k,texImage3D:ne,pixelStorei:ce,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:he,texStorage2D:A,texStorage3D:M,texSubImage2D:ue,texSubImage3D:Et,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ge,scissor:de,viewport:J,reset:Ee}}function ex(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,b=new FinalizationRegistry(A=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Cs("canvas")}function v(A,M,k){let ne=1,ee=Ge(A);if((ee.width>k||ee.height>k)&&(ne=k/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ne*ee.width),de=Math.floor(ne*ee.height);d===void 0&&(d=g(ce,de));let J=M?g(ce,de):d;return J.width=ce,J.height=de,J.getContext("2d").drawImage(A,0,0,ce,de),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+de+")."),J}else return"data"in A&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,k,ne,ee,ce=!1){if(A!==null){if(i[A]!==void 0)return i[A];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),k===i.SHORT&&de&&(J=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),M===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),k===i.SHORT&&de&&(J=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),k===i.SHORT&&de&&(J=de.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let Q=ce?Rs:Qe.getTransfer(ee);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Q===rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),k===i.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(A,M){let k;return A?M===null||M===yn||M===Ei?k=i.DEPTH24_STENCIL8:M===on?k=i.DEPTH32F_STENCIL8:M===us&&(k=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yn||M===Ei?k=i.DEPTH_COMPONENT24:M===on?k=i.DEPTH_COMPONENT32F:M===us&&(k=i.DEPTH_COMPONENT16),k}function w(A,M){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==xt&&A.minFilter!==kt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);n.get(A).__ref=M,x.add(M),b.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(x.delete(M),b.unregister(M))}function D(A){P(A.target)}function F(A){z(A.target)}function P(A){A.removeEventListener("dispose",D),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",F),R(A),j(A)}function W(){for(let A of x){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):P(M))}x.clear(),u.clear()}function $(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,ne=f.get(k);if(ne){let ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(A),Object.keys(ne).length===0&&f.delete(k)}n.remove(A)}function V(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,ne=f.get(k);delete ne[M.__cacheKey],o.memory.textures--}function j(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ce=0;ce<M.__webglFramebuffer[ee].length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[ee][ce]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=A.textures;for(let ee=0,ce=ne.length;ee<ce;ee++){let de=n.get(ne[ee]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ne[ee])}n.remove(A)}let q=0;function B(){q=0}function oe(){return q}function re(A){q=A}function Ue(){let A=q;return A>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function K(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){let k=n.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let ne=A.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function te(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ot(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function me(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ot(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ae(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Mt(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let we={[xi]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},nt={[xt]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[qh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Se={[Zh]:i.NEVER,[Bl]:i.ALWAYS,[Jh]:i.LESS,[Ul]:i.LEQUAL,[Qh]:i.EQUAL,[Ol]:i.GEQUAL,[jh]:i.GREATER,[eu]:i.NOTEQUAL};function Re(A,M){let k=M.magFilter,ne=M.minFilter;if(M.type===on&&M.format!==An&&M.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((k!==xt||ne!==xt&&ne!==bo)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xt,ne=ne!==xt&&ne!==kt&&M.mipmaps.length>0?bo:xt),i.texParameteri(A,i.TEXTURE_WRAP_S,we[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,we[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,we[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,nt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,nt[ne]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xt||M.minFilter!==Rl&&M.minFilter!==Si||M.type===on&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),C(M));let ne=M.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let ce=K(M);if(ce!==A.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[ce].usedTimes++;let de=ee[A.__cacheKey];de!==void 0&&(ee[A.__cacheKey].usedTimes--,de.usedTimes===0&&V(M)),A.__cacheKey=ce,A.__webglTexture=ee[ce].texture}return k}function Pe(A,M,k){return Math.floor(Math.floor(A/k)/M)}function st(A,M,k,ne){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,ne,M.data);else{ce.sort((Ee,I)=>Ee.start-I.start);let de=0;for(let Ee=1;Ee<ce.length;Ee++){let I=ce[de],Z=ce[Ee],ie=I.start+I.count,le=Pe(Z.start,M.width,4),ge=Pe(I.start,M.width,4);Z.start<=ie+1&&le===ge&&Pe(Z.start+Z.count-1,M.width,4)===le?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++de,ce[de]=Z)}ce.length=de+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ee=0,I=ce.length;Ee<I;Ee++){let Z=ce[Ee],ie=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),ge=ie%M.width,_e=Math.floor(ie/M.width),Be=le,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ge,_e,Be,se,k,ne,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ot(A,M,k){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=Ve(A,M),ce=M.source;t.bindTexture(ne,A.__webglTexture,i.TEXTURE0+k);let de=n.get(ce);if(ce.version!==de.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=Qe.getPrimaries(Qe.workingColorSpace),We=M.colorSpace===qn?null:Qe.getPrimaries(M.colorSpace),Ie=M.colorSpace===qn||se===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=Oe(M,Q);let he=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),I=E(M.internalFormat,he,Ee,M.normalized,M.colorSpace,M.isVideoTexture);Re(ne,M);let Z,ie=M.mipmaps,le=M.isVideoTexture!==!0,ge=de.__version===void 0||ee===!0,_e=ce.dataReady,Be=w(M,Q);if(M.isDepthTexture)I=m(M.format===Ln,M.type),ge&&(le?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,he,Ee,null));else if(M.isDataTexture)if(ie.length>0){le&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,I,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)Z=ie[se],le?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,he,Ee,Z.data):t.texImage2D(i.TEXTURE_2D,se,I,Z.width,Z.height,0,he,Ee,Z.data);M.generateMipmaps=!1}else le?(ge&&t.texStorage2D(i.TEXTURE_2D,Be,I,Q.width,Q.height),_e&&st(M,Q,he,Ee)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,he,Ee,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,I,ie[0].width,ie[0].height,Q.depth);for(let se=0,We=ie.length;se<We;se++)if(Z=ie[se],M.format!==Mn)if(he!==null)if(le){if(_e)if(M.layerUpdates.size>0){let Ie=$l(Z.width,Z.height,M.format,M.type);for(let ye of M.layerUpdates){let qe=Z.data.subarray(ye*Ie/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ie/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ye,Z.width,Z.height,1,he,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,he,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,I,Z.width,Z.height,Q.depth,0,Z.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,he,Ee,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,I,Z.width,Z.height,Q.depth,0,he,Ee,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,I,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)Z=ie[se],M.format!==Mn?he!==null?le?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,I,Z.width,Z.height,0,Z.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,he,Ee,Z.data):t.texImage2D(i.TEXTURE_2D,se,I,Z.width,Z.height,0,he,Ee,Z.data)}else if(M.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,I,Q.width,Q.height,Q.depth),_e)if(M.layerUpdates.size>0){let se=$l(Q.width,Q.height,M.format,M.type);for(let We of M.layerUpdates){let Ie=Q.data.subarray(We*se/Q.data.BYTES_PER_ELEMENT,(We+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,he,Ee,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,Ee,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,he,Ee,Q.data);else if(M.isData3DTexture)le?(ge&&t.texStorage3D(i.TEXTURE_3D,Be,I,Q.width,Q.height,Q.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,Ee,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,he,Ee,Q.data);else if(M.isFramebufferTexture){if(ge)if(le)t.texStorage2D(i.TEXTURE_2D,Be,I,Q.width,Q.height);else{let se=Q.width,We=Q.height;for(let Ie=0;Ie<Be;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,I,se,We,0,he,Ee,null),se>>=1,We>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),u.add(M),se.onpaint=qe=>{let bt=qe.changedElements;for(let ln of u)bt.includes(ln.image)&&(ln.needsUpdate=!0)},se.requestPaint();return}let We;try{We=se.getElementImageDefaultSize(Q)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;se.requestPaint();return}let Ie=Math.ceil(We.width),ye=Math.ceil(We.height);if(Ie===0||ye===0)return;(ge||A.__width!==Ie||A.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ie,A.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ie,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&ge){let se=Ge(ie[0]);t.texStorage2D(i.TEXTURE_2D,Be,I,se.width,se.height)}for(let se=0,We=ie.length;se<We;se++)Z=ie[se],le?_e&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,he,Ee,Z):t.texImage2D(i.TEXTURE_2D,se,I,he,Ee,Z);M.generateMipmaps=!1}else if(le){if(ge){let se=Ge(Q);t.texStorage2D(i.TEXTURE_2D,Be,I,se.width,se.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ee,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,he,Ee,Q);y(M)&&M.mipmapsAutoUpdate===!0&&_(ne),de.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Mt(A,M,k){if(M.image.length!==6)return;let ne=Ve(A,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ce=n.get(ee);if(ee.version!==ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let de=Qe.getPrimaries(Qe.workingColorSpace),J=M.colorSpace===qn?null:Qe.getPrimaries(M.colorSpace),Q=M.colorSpace===qn||de===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!he&&!Ee?I[ye]=v(M.image[ye],!0,s.maxCubemapSize):I[ye]=Ee?M.image[ye].image:M.image[ye],I[ye]=Oe(M,I[ye]);let Z=I[0],ie=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ge=E(M.internalFormat,ie,le,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,Be=ce.__version===void 0||ne===!0,se=ee.dataReady,We=w(M,Z);Re(i.TEXTURE_CUBE_MAP,M);let Ie;if(M.isDepthTexture){if(ge=m(M.format===Ln,M.type),Be)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,Z.width,Z.height,0,ie,le,null)}else if(he){_e&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ge,Z.width,Z.height);for(let ye=0;ye<6;ye++){Ie=I[ye].mipmaps;for(let qe=0;qe<Ie.length;qe++){let bt=Ie[qe];M.format!==Mn?ie!==null?_e?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,bt.width,bt.height,ie,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,ge,bt.width,bt.height,0,bt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,bt.width,bt.height,ie,le,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,ge,bt.width,bt.height,0,ie,le,bt.data)}}}else{if(Ie=M.mipmaps,_e&&Be){Ie.length>0&&We++;let ye=Ge(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ge,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,ie,le,I[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,I[ye].width,I[ye].height,0,ie,le,I[ye].data);for(let qe=0;qe<Ie.length;qe++){let ln=Ie[qe].image[ye].image;_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,ln.width,ln.height,ie,le,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,ge,ln.width,ln.height,0,ie,le,ln.data)}}else{_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,le,I[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,ie,le,I[ye]);for(let qe=0;qe<Ie.length;qe++){let bt=Ie[qe];_e?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,ie,le,bt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,ge,ie,le,bt.image[ye])}}}y(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ce.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function pt(A,M,k,ne,ee,ce){let de=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Q=E(k.internalFormat,de,J,k.normalized,k.colorSpace),he=n.get(M),Ee=n.get(k);if(Ee.__renderTarget=M,!he.__hasExternalTextures){let I=Math.max(1,M.width>>ce),Z=Math.max(1,M.height>>ce);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Q,I,Z,M.depth,0,de,J,null):t.texImage2D(ee,ce,Q,I,Z,0,de,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Ee.__webglTexture,0,gt(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Ee.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function an(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let ne=M.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ce=m(M.stencilBuffer,ee),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(M),ce,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(M),ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,A)}else{let ne=M.textures;for(let ee=0;ee<ne.length;ee++){let ce=ne[ee],de=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),Q=E(ce.internalFormat,de,J,ce.normalized,ce.colorSpace);ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(M),Q,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,M,k){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(M.depthTexture);ee.__renderTarget=M;let ce=ne?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||ce.width!==M.width||ce.height!==M.height)&&(ce.width=M.width,ce.height=M.height,M.depthTexture.needsUpdate=!0),ne?ae(M.depthTexture,0):Y(M.depthTexture,0);let de=ee.__webglTexture,J=gt(M),Q=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,he=M.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===An)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,de,0);else if(M.depthTexture.format===Ln)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ne=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ne}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)Ct(M.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?Ct(M.__webglFramebuffer[0],A,0):Ct(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),an(M.__webglDepthbuffer[ne],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),an(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(A,M,k){let ne=n.get(A);M!==void 0&&pt(ne.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&$t(A)}function en(A){let M=A.texture,k=n.get(A),ne=n.get(M);A.addEventListener("dispose",F),C(A);let ee=A.textures,ce=A.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,o.memory.textures++),ce){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)k.__webglFramebuffer[J][Q]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(de)for(let J=0,Q=ee.length;J<Q;J++){let he=n.get(ee[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ue(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Q=ee[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let he=r.convert(Q.format,Q.colorSpace),Ee=r.convert(Q.type),I=E(Q.internalFormat,he,Ee,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Z=gt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),an(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Re(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)pt(k.__webglFramebuffer[J][Q],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else pt(k.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,Q=ee.length;J<Q;J++){let he=ee[J],Ee=n.get(he),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),Re(I,he),pt(k.__webglFramebuffer,A,he,i.COLOR_ATTACHMENT0+J,I,0),y(he)&&_(I)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Re(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)pt(k.__webglFramebuffer[Q],A,M,i.COLOR_ATTACHMENT0,J,Q);else pt(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,J,0);y(M)?_(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&$t(A)}function N(A){let M=A.textures;for(let k=0,ne=M.length;k<ne;k++){let ee=M[k];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let ce=T(A),de=n.get(ee).__webglTexture;t.bindTexture(ce,de),_(ce),t.unbindTexture()}}}let tn=[];function mt(A){if(A.samples>0){if(ue(A)===!1){let M=A.textures,k=A.width,ne=A.height,ee=i.COLOR_BUFFER_BIT,ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(A),J=M.length>1;if(J)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<M.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let Ee=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,ee,i.NEAREST),c===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&tn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let Ee=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function ue(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Et(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Oe(A,M){let k=A.colorSpace,ne=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==As&&k!==qn&&(Qe.getTransfer(k)===rt?(ne!==Mn||ee!==qt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",k)),M}function Ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=B,this.getTextureUnits=oe,this.setTextureUnits=re,this.setTexture2D=Y,this.setTexture2DArray=te,this.setTexture3D=me,this.setTextureCube=ae,this.rebindTextures=jt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ue,this.dispose=W}function tx(i,e){function t(n,s=qn){let r,o=Qe.getTransfer(s);if(n===qt)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Il)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Nl)return i.RGB;if(n===Mn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===To)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===Js||n===Qs||n===js||n===er)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Io||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===No||n===Fo||n===Uo||n===Oo||n===tr||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===No)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===Ko||n===Zo||n===Jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===ea||n===ta)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===na||n===ia||n===nr||n===sa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,b=typeof XRWebGLBinding<"u",p=new ic,g={},v=t.getContextAttributes(),y=null,_=null,T=[],E=[],m=new Ne,w=null,C=null,R=new Ft;R.viewport=new ht;let D=new Ft;D.viewport=new ht;let F=[R,D],P=new Mo,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=T[K];return Y===void 0&&(Y=new ns,T[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=T[K];return Y===void 0&&(Y=new ns,T[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=T[K];return Y===void 0&&(Y=new ns,T[K]=Y),Y.getHandSpace()};function $(K){let Y=E.indexOf(K.inputSource);if(Y===-1)return;let te=T[Y];te!==void 0&&(te.update(K.inputSource,K.frame,l||o),te.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let K=0;K<T.length;K++){let Y=E[K];Y!==null&&(E[K]=null,T[K].disconnect(Y))}z=null,W=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,me=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?Ln:An,me=v.stencil?Ei:yn);let we={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Zt(d.textureWidth,d.textureHeight,{format:Mn,type:qt,depthTexture:new Wn(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Zt(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let Y=0;Y<K.removed.length;Y++){let te=K.removed[Y],me=E.indexOf(te);me>=0&&(E[me]=null,T[me].disconnect(te))}for(let Y=0;Y<K.added.length;Y++){let te=K.added[Y],me=E.indexOf(te);if(me===-1){for(let we=0;we<T.length;we++)if(we>=E.length){E.push(te),me=we;break}else if(E[we]===null){E[we]=te,me=we;break}if(me===-1)break}let ae=T[me];ae&&ae.connect(te)}}function q(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Y=K.near,te=K.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(te=p.depthFar)),P.near=D.near=R.near=Y,P.far=D.far=R.far=te,(z!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,W=P.far),P.layers.mask=K.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let me=K.parent,ae=P.cameras;q(P,me);for(let we=0;we<ae.length;we++)q(ae[we],me);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),B(K,P,me)};function B(K,Y,te){te===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(te.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=es*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return g[K]};let oe=null;function re(K,Y){if(h=Y.getViewerPose(l||o),x=Y,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let me=!1;te.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let Se=0;Se<te.length;Se++){let Re=te[Se],Ve=null;if(f!==null)Ve=f.getViewport(Re);else{let st=u.getViewSubImage(d,Re);Ve=st.viewport,Se===0&&(e.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(_))}let Pe=F[Se];Pe===void 0&&(Pe=new Ft,Pe.layers.enable(Se),Pe.viewport=new ht,F[Se]=Pe),Pe.matrix.fromArray(Re.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Re.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Se===0&&(P.matrix.copy(Pe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(Pe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Se=u.getDepthInformation(te[0]);Se&&Se.isValid&&Se.texture&&p.init(Se,s.renderState)}if(ae&&ae.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<te.length;Se++){let Re=te[Se].camera;if(Re){let Ve=g[Re];Ve||(Ve=new ks,g[Re]=Ve);let Pe=u.getCameraImage(Re);Ve.sourceTexture=Pe}}}}for(let te=0;te<T.length;te++){let me=E[te],ae=T[te];me!==null&&ae!==void 0&&ae.update(me,Y,l||o)}oe&&oe(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),x=null}let Ue=new Pu;Ue.setAnimationLoop(re),this.setAnimationLoop=function(K){oe=K},this.dispose=function(){}}},sx=new ft,Hu=new He;Hu.set(-1,0,0,0,1,0,0,0,1);function rx(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Wl(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),b(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Wt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Wt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function b(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,e,t,n){let s={},r={};function o(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,y){let _=s[v.id];_===void 0&&(x(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(v,T);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let y=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(v){let y=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,m=_.length;E<m;E++){let w=_[E];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],E,C,T);else h(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,T){if(d(v,y,_,T)===!0){let E=v.__offset,m=v.value;if(Array.isArray(m)){let w=0;for(let C=0;C<m.length;C++){let R=m[C],D=b(R,!0);u(R,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,T){let E=v.value,m=y+"_"+_;if(Array.isArray(E)){T[m]===void 0&&(T[m]=[]);let w=T[m],C=!1;for(let R=0;R<E.length;R++)f(E[R],w,R)===!0&&(C=!0);return C}return f(E,T,m)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let T=y[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let y=v.uniforms,_=0,T=16;for(let m=0,w=y.length;m<w;m++){let C=Array.isArray(y[m])?y[m]:[y[m]];for(let R=0,D=C.length;R<D;R++){let F=C[R],P=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(y[m])||Array.isArray(F.value),W=_;for(let V=0,j=P.length;V<j;V++){let q=P[V],B=b(q,z),oe=_%T,re=oe%B.boundary,Ue=oe+re;_+=re,Ue!==0&&T-Ue<B.storage&&(_+=T-Ue),V===0&&(W=_),_+=B.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((_-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let E=_%T;return E>0&&(_+=T-E),v.__size=_,v.__cache={},this}function b(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function lx(){return Dn===null&&(Dn=new ro(ax,16,16,ai,vn),Dn.name="DFG_LUT",Dn.minFilter=kt,Dn.magFilter=kt,Dn.wrapS=wn,Dn.wrapT=wn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var da=class{constructor(e={}){let{canvas:t=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let b=f,p=new Set([Ro,Ao,To]),g=new Set([qt,yn,us,Ei,Eo,wo]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,m=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,P=null,z=null,W=null;this._outputColorSpace=vt;let $=0,V=0,j=null,q=-1,B=null,oe=new ht,re=new ht,Ue=null,K=new Xe(0),Y=0,te=t.width,me=t.height,ae=1,we=null,nt=null,Se=new ht(0,0,te,me),Re=new ht(0,0,te,me),Ve=!1,Pe=new ei,st=new oo,ot=!1,Mt=!1,pt=new ft,an=new O,Ct=new ht,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function en(){return j===null?ae:1}let N=n;function tn(S,L){return t.getContext(S,L)}let mt,gt,ue,Et,Oe,Ge,A,M,k,ne,ee,ce,de,J,Q,he,Ee,I,Z,ie,le,ge,_e;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){let L="webgl2";if(N=tn(L,S),N===null)throw tn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Fe("WebGLRenderer: "+S.message),S}function Be(){mt=new yg(N),mt.init(),le=new tx(N,mt),gt=new lg(N,mt,e,le),ue=new j0(N,mt),gt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),P=N.createFramebuffer(),z=N.createFramebuffer(),W=N.createFramebuffer(),Et=new bg(N),Oe=new z0,Ge=new ex(N,mt,ue,Oe,gt,le,Et),A=new _g(R),M=new Mf(N),ge=new og(N,M),k=new vg(N,M,Et,ge),ne=new Eg(N,k,M,ge,Et),I=new Sg(N,gt,Ge),Q=new cg(Oe),ee=new B0(R,A,mt,gt,ge,Q),ce=new rx(R,Oe),de=new H0,J=new $0(mt),Ee=new rg(R,A,ue,ne,x,c),he=new Q0(R,ne,gt),_e=new ox(N,Et,gt,ue),Z=new ag(N,mt,Et),ie=new Mg(N,mt,Et),Et.programs=ee.programs,R.capabilities=gt,R.extensions=mt,R.properties=Oe,R.renderLists=de,R.shadowMap=he,R.state=ue,R.info=Et}b!==qt&&(C=new Tg(b,t.width,t.height,a,s,r));let se=new sc(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(S){S===void 0||S===ae||(ae=S,this.setSize(te,me,!1))},this.getSize=function(S){return S.set(te,me)},this.setSize=function(S,L,X=!0){if(se.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}te=S,me=L,t.width=Math.floor(S*ae),t.height=Math.floor(L*ae),X===!0&&(t.style.width=S+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(te*ae,me*ae).floor()},this.setDrawingBufferSize=function(S,L,X){te=S,me=L,ae=X,t.width=Math.floor(S*X),t.height=Math.floor(L*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(b===qt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(oe)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,L,X,H){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,L,X,H),ue.viewport(oe.copy(Se).multiplyScalar(en()).round())},this.getScissor=function(S){return S.copy(Re)},this.setScissor=function(S,L,X,H){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,L,X,H),ue.scissor(re.copy(Re).multiplyScalar(en()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(S){ue.setScissorTest(Ve=S)},this.setOpaqueSort=function(S){we=S},this.setTransparentSort=function(S){nt=S},this.getClearColor=function(S){return S.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,X=!0){let H=0;if(S){let G=!1;if(j!==null){let fe=j.texture.format;G=p.has(fe)}if(G){let fe=j.texture.type,Te=g.has(fe),pe=Ee.getClearColor(),Me=Ee.getClearAlpha(),Le=pe.r,ke=pe.g,Je=pe.b;Te?(v[0]=Le,v[1]=ke,v[2]=Je,v[3]=Me,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=Le,y[1]=ke,y[2]=Je,y[3]=Me,N.clearBufferiv(N.COLOR,0,y))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Ee.dispose(),de.dispose(),J.dispose(),Ge.dispose(),Oe.dispose(),A.dispose(),ne.dispose(),k.dispose(),ge.dispose(),_e.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",pc),se.removeEventListener("sessionend",mc),ci.stop()};function We(S){S.preventDefault(),Is("WebGLRenderer: Context Lost."),D=!0}function Ie(){Is("WebGLRenderer: Context Restored."),D=!1;let S=Et.autoReset,L=he.enabled,X=he.autoUpdate,H=he.needsUpdate,G=he.type;Be(),Et.autoReset=S,he.enabled=L,he.autoUpdate=X,he.needsUpdate=H,he.type=G}function ye(S){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qe(S){let L=S.target;L.removeEventListener("dispose",qe),bt(L)}function bt(S){ln(S),Oe.remove(S)}function ln(S){let L=Oe.get(S).programs;L!==void 0&&(L.forEach(function(X){ee.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,X,H,G,fe){L===null&&(L=$t);let Te=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=ad(S,L,X,H,G);ue.setMaterial(H,Te);let Me=X.index,Le=1;if(H.wireframe===!0){if(Me=k.getWireframeAttribute(X),Me===void 0)return;Le=2}let ke=X.drawRange,Je=X.attributes.position,Ce=ke.start*Le,Ke=(ke.start+ke.count)*Le;fe!==null&&(Ce=Math.max(Ce,fe.start*Le),Ke=Math.min(Ke,(fe.start+fe.count)*Le)),Me!==null?(Ce=Math.max(Ce,0),Ke=Math.min(Ke,Me.count)):Je!=null&&(Ce=Math.max(Ce,0),Ke=Math.min(Ke,Je.count));let yt=Ke-Ce;if(yt<0||yt===1/0)return;ge.setup(G,H,pe,X,Me);let ct,at=Z;if(Me!==null&&(ct=M.get(Me),at=ie,at.setIndex(ct)),G.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*en()),at.setMode(N.LINES)):at.setMode(N.TRIANGLES);else if(G.isLine){let Pt=H.linewidth;Pt===void 0&&(Pt=1),ue.setLineWidth(Pt*en()),G.isLineSegments?at.setMode(N.LINES):G.isLineLoop?at.setMode(N.LINE_LOOP):at.setMode(N.LINE_STRIP)}else G.isPoints?at.setMode(N.POINTS):G.isSprite&&at.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))at.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Pt=G._multiDrawStarts,Ae=G._multiDrawCounts,Bt=G._multiDrawCount,it=Me?M.get(Me).bytesPerElement:1,hi=Oe.get(H).currentProgram.getUniforms();for(let Lt=0;Lt<Bt;Lt++)hi.setValue(N,"_gl_DrawID",Lt),at.render(Pt[Lt]/it,Ae[Lt])}else if(G.isInstancedMesh)at.renderInstances(Ce,yt,G.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Pt);at.renderInstances(Ce,yt,Ae)}else at.render(Ce,yt)};function fc(S,L,X,H){F!==null&&S.isNodeMaterial&&F.setObject(H,S),ot===!0&&Q.setState(S,X,!1),S.transparent===!0&&S.side===Xt&&S.forceSinglePass===!1?(S.side=Wt,S.needsUpdate=!0,ms(S,L,H),S.side=ri,S.needsUpdate=!0,ms(S,L,H),S.side=Xt):ms(S,L,H)}this.compile=function(S,L,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,L,X),E=J.get(X),E.init(L),w.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Mt=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,Mt),ot===!0&&Q.setGlobalState(this.clippingPlanes,L),F!==null&&he.render(E.state.shadowsArray,X,L);let H=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let pe=fe[Te];fc(pe,X,L,G),H.add(pe)}else fc(fe,X,L,G),H.add(fe)}),E=w.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(S,L,X=null){let H=this.compile(S,L,X);return new Promise(G=>{function fe(){if(H.forEach(function(Te){let Me=Oe.get(Te).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Te)}),H.size===0){G(S);return}setTimeout(fe,10)}mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let wa=null;function rd(S){wa&&wa(S)}function pc(){ci.stop()}function mc(){ci.start()}let ci=new Pu;ci.setAnimationLoop(rd),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){wa=S,se.setAnimationLoop(S),S===null?ci.stop():ci.start()},se.addEventListener("sessionstart",pc),se.addEventListener("sessionend",mc),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(S,L);let X=se.enabled===!0&&se.isPresenting===!0,H=C!==null&&(j===null||X)&&C.begin(R,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,L,j),E=J.get(S,w.length),E.init(L),E.state.textureUnits=Ge.getTextureUnits(),w.push(E),pt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?st.setFromArrayCamera(L):Pe.setFromProjectionMatrix(pt,sn,L.reversedDepth),Mt=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,Mt),T=de.get(S,m.length),T.init(),m.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Ta(Te,L,-1/0,R.sortObjects)}Ta(S,L,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(we,nt),jt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,jt&&Ee.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),ot===!0&&Q.beginShadows();let G=E.state.shadowsArray;if(he.render(G,S,L),ot===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let Te=T.opaque,pe=T.transmissive;if(E.setupLights(),L.isArrayCamera){let Me=L.cameras;if(pe.length>0)for(let Le=0,ke=Me.length;Le<ke;Le++){let Je=Me[Le];xc(Te,pe,S,Je)}jt&&Ee.render(S);for(let Le=0,ke=Me.length;Le<ke;Le++){let Je=Me[Le];gc(T,S,Je,Je.viewport)}}else pe.length>0&&xc(Te,pe,S,L),jt&&Ee.render(S),gc(T,S,L)}j!==null&&V===0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j)),H&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,L),ge.resetDefaultState(),q=-1,B=null,w.pop(),w.length>0?(E=w[w.length-1],Ge.setTextureUnits(E.state.textureUnits),ot===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,F!==null&&F.renderEnd()};function Ta(S,L,X,H){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Te=L.isArrayCamera?st:Pe;if(!S.frustumCulled||S.intersectsFrustum(Te)){H&&Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let pe=ne.update(S),Me=S.material;Me.visible&&T.push(S,pe,Me,X,Ct.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let Te=L.isArrayCamera?st:Pe;if(!S.frustumCulled||S.intersectsFrustum(Te)){let pe=ne.update(S),Me=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ct.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ct.copy(pe.boundingSphere.center)),Ct.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(Me)){let Le=pe.groups;for(let ke=0,Je=Le.length;ke<Je;ke++){let Ce=Le[ke],Ke=Me[Ce.materialIndex];Ke&&Ke.visible&&T.push(S,pe,Ke,X,Ct.z,Ce,L)}}else Me.visible&&T.push(S,pe,Me,X,Ct.z,null,L)}}}let fe=S.children;for(let Te=0,pe=fe.length;Te<pe;Te++)Ta(fe[Te],L,X,H)}function gc(S,L,X,H){let{opaque:G,transmissive:fe,transparent:Te}=S;E.setupLightsView(X),ot===!0&&Q.setGlobalState(R.clippingPlanes,X),H&&ue.viewport(oe.copy(H)),G.length>0&&cr(G,L,X),fe.length>0&&cr(fe,L,X),Te.length>0&&cr(Te,L,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function xc(S,L,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ce=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Zt(1,1,{generateMipmaps:!0,type:Ce?vn:qt,minFilter:Si,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let fe=E.state.transmissionRenderTarget[H.id],Te=H.viewport||oe;fe.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(K),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),jt&&Ee.render(X);let ke=R.toneMapping;R.toneMapping=Pn;let Je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ot===!0&&Q.setGlobalState(R.clippingPlanes,H),cr(S,X,H),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ke=0,yt=L.length;Ke<yt;Ke++){let ct=L[Ke],{object:at,geometry:Pt,material:Ae,group:Bt}=ct;if(Ae.side===Xt&&at.layers.test(H.layers)){let it=Ae.side;Ae.side=Wt,Ae.needsUpdate=!0,_c(at,X,H,Pt,Ae,Bt),Ae.side=it,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,Me,Le),R.setClearColor(K,Y),Je!==void 0&&(H.viewport=Je),R.toneMapping=ke}function cr(S,L,X){let H=L.isScene===!0?L.overrideMaterial:null;for(let G=0,fe=S.length;G<fe;G++){let Te=S[G],{object:pe,geometry:Me,group:Le}=Te,ke=Te.material;ke.allowOverride===!0&&H!==null&&(ke=H),pe.layers.test(X.layers)&&_c(pe,L,X,Me,ke,Le)}}function _c(S,L,X,H,G,fe){F!==null&&G.isNodeMaterial&&F.setObject(S,G),S.onBeforeRender(R,L,X,H,G,fe),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,L,X,H,S,fe),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=Wt,G.needsUpdate=!0,R.renderBufferDirect(X,L,H,G,S,fe),G.side=ri,G.needsUpdate=!0,R.renderBufferDirect(X,L,H,G,S,fe),G.side=Xt):R.renderBufferDirect(X,L,H,G,S,fe),S.onAfterRender(R,L,X,H,G,fe)}function yc(S){let L=0;for(let X of S)X.texture!==null&&L++;return L}function ms(S,L,X){L.isScene!==!0&&(L=$t);let H=Oe.get(S),G=E.state.lights,fe=E.state.shadowsArray,Te=G.state.version,pe=ee.getParameters(S,G.state,fe,L,X,E.state.lightProbeGridArray),Me=ee.getProgramCacheKey(pe),Le=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=A.get(S.envMap||H.environment,ke),H.envMapRotation=H.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",qe),Le=new Map,H.programs=Le,H.programVariants=new Map);let Je=Le.get(Me);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===Te)return Mc(S,pe),Je}else pe.uniforms=ee.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,pe),S.onBeforeCompile(pe,R),Je=ee.acquireProgram(pe,Me),Le.set(Me,Je),H.uniforms=pe.uniforms;let Ce=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),Mc(S,pe),H.needsLights=cd(S),H.lightsStateVersion=Te,H.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=yc(E.state.lightProbeGridArray),H.currentProgram=Je,H.uniformsList=null,Je}function od(S,L,X,H,G){let fe=Oe.get(S),Te=fe.currentProgram.id+","+H+","+G,pe=fe.programVariants.get(Te);return pe===void 0?(pe=ms(S,L,X),fe.programVariants.set(Te,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=G),pe}function vc(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=ds.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Mc(S,L){let X=Oe.get(S);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function ad(S,L,X,H,G){L.isScene!==!0&&(L=$t),Ge.resetTextureUnits();let fe=L.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,pe=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qe.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=A.get(H.envMap||Te,Me),ke=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Je=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ce=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color,ct=Pn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=R.toneMapping);let at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pt=at!==void 0?at.length:0,Ae=Oe.get(H),Bt=E.state.lights;if(ot===!0&&(Mt===!0||S!==B)){let ut=S===B&&H.id===q;Q.setState(H,S,ut)}let it=!1,hi=!1;H.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Bt.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==Le||H.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==Je||Ae.morphTargets!==Ce||Ae.morphNormals!==Ke||Ae.morphColors!==yt||Ae.morphTargetsCount!==Pt||Ae.numLightProbeGrids!==yc(E.state.lightProbeGridArray)?it=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==ct)&&(hi=!0):(it=!0,Ae.__version=H.version);let Lt=Ae.currentProgram;(it===!0||hi===!0)&&(Lt=hi===!0?od(H,L,G,pe,ct):ms(H,L,G),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Lt,Ae));let hr=!1,$n=!1,ui=!1,et=Lt.getUniforms(),Rt=Ae.uniforms;if(ue.useProgram(Lt.program)&&(hr=!0,$n=!0,ui=!0),H.id!==q&&(q=H.id,$n=!0),hr||B!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),et.setValue(N,"projectionMatrix",S.projectionMatrix),et.setValue(N,"viewMatrix",S.matrixWorldInverse);let wt=et.map.cameraPosition;wt!==void 0&&wt.setValue(N,an.setFromMatrixPosition(S.matrixWorld)),gt.logarithmicDepthBuffer&&et.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&et.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),B!==S&&(B=S,$n=!0,ui=!0)}if(Ae.needsLights&&(Bt.state.sunShadowMap.length>0&&et.setValue(N,"sunShadowMap",Bt.state.sunShadowMap,Ge),Bt.state.directionalShadowMap.length>0&&et.setValue(N,"directionalShadowMap",Bt.state.directionalShadowMap,Ge),Bt.state.spotShadowMap.length>0&&et.setValue(N,"spotShadowMap",Bt.state.spotShadowMap,Ge),Bt.state.pointShadowMap.length>0&&et.setValue(N,"pointShadowMap",Bt.state.pointShadowMap,Ge)),G.isSkinnedMesh){et.setOptional(N,G,"bindMatrix"),et.setOptional(N,G,"bindMatrixInverse");let ut=G.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),et.setValue(N,"boneTexture",ut.boneTexture,Ge))}G.isBatchedMesh&&(et.setOptional(N,G,"batchingTexture"),et.setValue(N,"batchingTexture",G._matricesTexture,Ge),et.setOptional(N,G,"batchingIdTexture"),et.setValue(N,"batchingIdTexture",G._indirectTexture,Ge),et.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&et.setValue(N,"batchingColorTexture",G._colorsTexture,Ge));let cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&I.update(G,X,Lt),($n||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,et.setValue(N,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(Rt.envMapIntensity.value=L.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=lx()),$n){if(et.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&ld(Rt,ui),fe&&H.fog===!0&&ce.refreshFogUniforms(Rt,fe),ce.refreshMaterialUniforms(Rt,H,ae,me,E.state.transmissionRenderTarget[S.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let ut=_,wt=0;for(let bn of E.state.lightProbeGridArray)bn.texture!==null&&(ut.textures[wt]=bn.texture,ut.min[wt]=bn.boundingBox.min,ut.max[wt]=bn.boundingBox.max,ut.resolution[wt]=bn.resolution,ut.intensity[wt]=bn.intensity,wt++);for(let bn in ut)ut[bn].length=wt;Rt.probesSH.value=ut.textures,Rt.probesMin.value=ut.min,Rt.probesMax.value=ut.max,Rt.probesResolution.value=ut.resolution,Rt.probesIntensity.value=ut.intensity}ds.upload(N,vc(Ae),Rt,Ge)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ds.upload(N,vc(Ae),Rt,Ge),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&et.setValue(N,"center",G.center),et.setValue(N,"modelViewMatrix",G.modelViewMatrix),et.setValue(N,"normalMatrix",G.normalMatrix),et.setValue(N,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let ut=H.uniformsGroups;for(let wt=0,bn=ut.length;wt<bn;wt++){let Sc=ut[wt];_e.update(Sc,Lt),_e.bind(Sc,Lt)}}return Lt}function ld(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function cd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,L,X){let H=Oe.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=L,Oe.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let X=Oe.get(S);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,X=0){j=S,$=L,V=X;let H=null,G=!1,fe=!1;if(S){let pe=Oe.get(S);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),oe.copy(S.viewport),re.copy(S.scissor),Ue=S.scissorTest,ue.viewport(oe),ue.scissor(re),ue.setScissorTest(Ue),q=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(pe.__hasExternalTextures)Ge.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(pe.__boundDepthTexture!==ke){if(ke!==null&&Oe.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Le=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?H=Le[L][X]:H=Le[L],G=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?H=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[X]:H=Le,oe.copy(S.viewport),re.copy(S.scissor),Ue=S.scissorTest}else oe.copy(Se).multiplyScalar(ae).round(),re.copy(Re).multiplyScalar(ae).round(),Ue=Ve;if(X!==0&&(H=P),ue.bindFramebuffer(N.FRAMEBUFFER,H)&&ue.drawBuffers(S,H),ue.viewport(oe),ue.scissor(re),ue.setScissorTest(Ue),G){let pe=Oe.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,X)}else if(fe){let pe=L;for(let Me=0;Me<S.textures.length;Me++){let Le=Oe.get(S.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Le.__webglTexture,X,pe)}}else if(S!==null&&X!==0){let pe=Oe.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,X)}q=-1};function bc(S){let L=Oe.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=gt.textureFormatReadable(S.format),L.__typeReadable=gt.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,X,H,G,fe,Te,pe=0){if(!(S&&S.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Le=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Me);try{let ke=S.textures[pe],Je=ke.format,Ce=ke.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ke=bc(ke);if(Ke.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-H&&X>=0&&X<=S.height-G&&N.readPixels(L,X,H,G,le.convert(Je),le.convert(Ce),fe)}finally{ue.bindFramebuffer(N.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,L,X,H,G,fe,Te,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(L>=0&&L<=S.width-H&&X>=0&&X<=S.height-G){let Le=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Me);let ke=S.textures[pe],Je=ke.format,Ce=ke.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ke=bc(ke);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(L,X,H,G,le.convert(Je),le.convert(Ce),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(N.READ_FRAMEBUFFER,Le);let ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await iu(N,ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(yt),N.deleteSync(ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,X=0){let H=Math.pow(2,-X),G=Math.floor(S.image.width*H),fe=Math.floor(S.image.height*H),Te=L!==null?L.x:0,pe=L!==null?L.y:0;Ge.setTexture2D(S,0),ue.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Te,pe,G,fe),ue.unbindTexture()},this.copyTextureToTexture=function(S,L,X=null,H=null,G=0,fe=0){let Te,pe,Me,Le,ke,Je,Ce,Ke,yt,ct=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(X!==null)Te=X.max.x-X.min.x,pe=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,Le=X.min.x,ke=X.min.y,Je=X.isBox3?X.min.z:0;else{let et=Math.pow(2,-G);Te=Math.floor(S.width*et),pe=Math.floor(S.height*et),S.isDataArrayTexture?Me=ct.depth:S.isData3DTexture?Me=Math.floor(ct.depth*et):Me=1,Le=0,ke=0,Je=0}H!==null?(Ce=H.x,Ke=H.y,yt=H.z):(Ce=0,Ke=0,yt=0);let at=le.convert(L.format),Pt=le.convert(L.type),Ae;L.isData3DTexture?(Ge.setTexture3D(L,0),Ae=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Ae=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Ae=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Bt=ue.getParameter(N.UNPACK_ROW_LENGTH),it=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),hi=ue.getParameter(N.UNPACK_SKIP_PIXELS),Lt=ue.getParameter(N.UNPACK_SKIP_ROWS),hr=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),ue.pixelStorei(N.UNPACK_SKIP_ROWS,ke),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let $n=S.isDataArrayTexture||S.isData3DTexture,ui=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let et=Oe.get(S),Rt=Oe.get(L),cn=Oe.get(et.__renderTarget),ut=Oe.get(Rt.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let wt=0;wt<Me;wt++)$n&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,G,Je+wt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(L).__webglTexture,fe,yt+wt)),N.blitFramebuffer(Le,ke,Le+Te,ke+pe,Ce,Ke,Ce+Te,Ke+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Oe.has(S)){let et=Oe.get(S),Rt=Oe.get(L);ue.bindFramebuffer(N.READ_FRAMEBUFFER,z),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let cn=0;cn<Me;cn++)$n?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.__webglTexture,G,Je+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,et.__webglTexture,G),ui?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,fe,yt+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rt.__webglTexture,fe),G!==0?N.blitFramebuffer(Le,ke,Le+Te,ke+pe,Ce,Ke,Ce+Te,Ke+pe,N.COLOR_BUFFER_BIT,N.NEAREST):ui?N.copyTexSubImage3D(Ae,fe,Ce,Ke,yt+cn,Le,ke,Te,pe):N.copyTexSubImage2D(Ae,fe,Ce,Ke,Le,ke,Te,pe);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ui?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Ae,fe,Ce,Ke,yt,Te,pe,Me,at,Pt,ct.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,fe,Ce,Ke,yt,ct.width,ct.height,Me,at,ct.data):N.texSubImage3D(Ae,fe,Ce,Ke,yt,Te,pe,Me,at,Pt,ct):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,Ce,Ke,Te,pe,at,Pt,ct.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,Ce,Ke,ct.width,ct.height,at,ct.data):N.texSubImage2D(N.TEXTURE_2D,fe,Ce,Ke,Te,pe,at,Pt,ct);ue.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,hi),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,hr),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){$=0,V=0,j=null,ue.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var rc=new Map;function Gu(i="solid",e="#2563eb"){let t=`${i}_${e}`;if(rc.has(t))return rc.get(t);let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");if(s.fillStyle=e,s.fillRect(0,0,256,256),i==="hawaiian"){let o=["#fde047","#38bdf8","#ffffff","#4ade80"];for(let a=0;a<28;a++){let c=a*67%240+8,l=a*93%240+8;s.fillStyle=o[a%o.length];for(let h=0;h<5;h++){let u=h/5*Math.PI*2;s.beginPath(),s.arc(c+Math.cos(u)*9,l+Math.sin(u)*9,6,0,Math.PI*2),s.fill()}s.fillStyle="#f97316",s.beginPath(),s.arc(c,l,4,0,Math.PI*2),s.fill()}}else if(i==="knit"){s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=3;for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)s.beginPath(),s.moveTo(a+16,o),s.lineTo(a+32,o+16),s.lineTo(a+16,o+32),s.lineTo(a,o+16),s.closePath(),s.stroke()}else i==="uniform"&&(s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=4,s.beginPath(),s.moveTo(128,0),s.lineTo(128,256),s.stroke());let r=new xn(n);return r.colorSpace=vt,r.userData.shared=!0,rc.set(t,r),r}function Vu(){let i=document.createElement("canvas");i.width=320,i.height=128;let e=i.getContext("2d"),t=new xn(i);t.colorSpace=vt;let n=new _i({map:t,transparent:!0,depthTest:!1}),s=new rs(n);return s.scale.set(1.15,.46,1),s.userData={canvas:i,ctx:e,tex:t,lastKey:""},s}function Ri(i,e,t,n="#38bdf8",s=null){let{canvas:r,ctx:o,tex:a}=i.userData,c=`${e}|${t}|${n}|${s!==null?Math.round(s*20):-1}`;if(i.userData.lastKey!==c){if(i.userData.lastKey=c,o.clearRect(0,0,r.width,r.height),!e){i.visible=!1;return}i.visible=!0,o.fillStyle="rgba(15, 23, 42, 0.9)",o.strokeStyle=n,o.lineWidth=6,o.beginPath(),o.roundRect(10,10,300,96,22),o.fill(),o.stroke(),o.fillStyle=n,o.beginPath(),o.moveTo(148,106),o.lineTo(172,106),o.lineTo(160,124),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.font="bold 28px -apple-system, BlinkMacSystemFont, sans-serif",o.textAlign="center",o.fillText(e.slice(0,14),160,50),t&&(o.fillStyle="#cbd5e1",o.font="20px -apple-system, BlinkMacSystemFont, sans-serif",o.fillText(t.slice(0,18),160,80)),s!==null&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(28,88,264,10),o.fillStyle=s<.3?"#ef4444":n,o.fillRect(28,88,Math.max(0,Math.min(264,264*s)),10)),a.needsUpdate=!0}}function oc(i,e="rgba(15,23,42,0.85)",t="#facc15"){let n=document.createElement("canvas");n.width=220,n.height=64;let s=n.getContext("2d");s.fillStyle=e,s.strokeStyle=t,s.lineWidth=4,s.beginPath(),s.roundRect(6,6,208,52,14),s.fill(),s.stroke(),s.fillStyle="#f8fafc",s.font="bold 26px -apple-system, BlinkMacSystemFont, sans-serif",s.textAlign="center",s.fillText(i,110,41);let r=new xn(n);r.colorSpace=vt;let o=new rs(new _i({map:r,transparent:!0}));return o.scale.set(.56,.16,1),o}function Wu(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#16383a",e.fillRect(0,0,256,256),e.fillStyle="#1c4749";for(let n=0;n<256;n+=16)for(let s=0;s<256;s+=16)(s+n)/16%2===0&&e.fillRect(s,n,8,8);e.fillStyle="rgba(248, 250, 252, 0.76)",e.fillRect(88,0,5,256),e.fillRect(163,0,5,256);let t=new xn(i);return t.wrapS=xi,t.wrapT=xi,t.repeat.set(1,5),t.colorSpace=vt,t}function Xu(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=new xn(i);return t.colorSpace=vt,{canvas:i,ctx:e,tex:t}}function qu(i,e){let{ctx:t,tex:n}=i;if(t.fillStyle="#090f1d",t.fillRect(0,0,512,256),!e.powerOn){t.fillStyle="#ef4444",t.font="bold 30px monospace",t.textAlign="center",t.fillText("NO POWER / CHECK BREAKER",256,134),n.needsUpdate=!0;return}t.save(),t.beginPath(),t.rect(14,16,224,224),t.clip(),t.translate(126,128),t.rotate(-e.rollDeg*Math.PI/180);let s=e.pitchDeg*4.5;t.fillStyle="#0284c7",t.fillRect(-200,-220+s,400,220),t.fillStyle="#92400e",t.fillRect(-200,s,400,220),t.strokeStyle="#ffffff",t.lineWidth=3,t.beginPath(),t.moveTo(-180,s),t.lineTo(180,s),t.stroke(),t.restore(),t.strokeStyle="#facc15",t.lineWidth=4,t.beginPath(),t.moveTo(94,128),t.lineTo(118,128),t.moveTo(134,128),t.lineTo(158,128),t.stroke(),t.strokeStyle="#334155",t.lineWidth=2,t.strokeRect(256,16,242,224),t.strokeStyle="#22c55e",t.setLineDash([8,6]),t.beginPath(),t.moveTo(377,26),t.lineTo(377,154),t.stroke(),t.setLineDash([]);let r=Math.max(-90,Math.min(90,Number.isFinite(e.lateralOffsetM)?e.lateralOffsetM/25*90:e.headingOffsetKm*18));t.fillStyle=(Number.isFinite(e.lateralOffsetM)?Math.abs(e.lateralOffsetM)>25:Math.abs(e.headingOffsetKm)>2.2)?"#ef4444":"#38bdf8",t.beginPath(),t.moveTo(377+r,95),t.lineTo(366+r,118),t.lineTo(388+r,118),t.closePath(),t.fill(),t.fillStyle="#e2e8f0",t.font="bold 20px monospace",t.textAlign="left",t.fillText(`SPD ${Math.round(e.speedKmh)} km/h`,270,184),t.fillText(`ALT ${Math.round(e.altitudeM)} m`,270,210),t.fillStyle=e.autopilot?"#4ade80":"#facc15",t.fillText(`AP:${e.autopilot?"ON":"OFF"}  DST:${e.distanceRemainingKm.toFixed(1)}km`,270,234),n.needsUpdate=!0}function $u(){let i=document.createElement("canvas");i.width=768,i.height=72;let e=i.getContext("2d"),t=new xn(i);return t.colorSpace=vt,{canvas:i,ctx:e,tex:t,lastKey:""}}function Yu(i,e,t){let n=t.some(u=>u.kind.includes("fire")),r=[{label:"STALL",on:e.warning==="STALL",color:"#ef4444"},{label:"FIRE",on:n,color:"#ef4444"},{label:"GEAR",on:e.gearDown,color:"#22c55e"},{label:"AUTO",on:e.autopilot,color:"#38bdf8"},{label:"BELTS",on:e.seatbeltSign,color:"#facc15"},{label:"FLAPS",on:e.flapsDown,color:"#facc15"},{label:"BRAKE",on:e.braking,color:"#f97316"},{label:"POWER",on:e.powerOn,color:"#22c55e"},{label:"DOOR",on:e.doorOpen,color:"#ef4444"}],o=r.map(u=>u.on?"1":"0").join("");if(i.lastKey===o)return;i.lastKey=o;let{ctx:a,tex:c}=i;a.fillStyle="#0b1220",a.fillRect(0,0,768,72);let l=78,h=6;r.forEach((u,d)=>{let f=10+d*(l+h);a.fillStyle=u.on?u.color:"#1e293b",a.beginPath(),a.roundRect(f,12,l,48,8),a.fill(),a.fillStyle=u.on?"#090f1d":"#475569",a.font="bold 17px monospace",a.textAlign="center",a.fillText(u.label,f+l/2,42)}),c.needsUpdate=!0}function ac(i,e){let t=document.createElement("canvas");t.width=160,t.height=160;let n=t.getContext("2d"),s=new xn(t);return s.colorSpace=vt,{canvas:t,ctx:n,tex:s,title:i,maxVal:e,lastVal:-999}}function lc(i,e){let t=Math.round(e);if(Math.abs(t-i.lastVal)<2)return;i.lastVal=t;let{ctx:n,tex:s,title:r,maxVal:o}=i;n.clearRect(0,0,160,160),n.fillStyle="#0f172a",n.beginPath(),n.arc(80,80,74,0,Math.PI*2),n.fill(),n.strokeStyle="#facc15",n.lineWidth=6,n.stroke();let a=(h,u,d)=>{n.strokeStyle=d,n.lineWidth=10,n.beginPath(),n.arc(80,80,56,h,u),n.stroke()};a(Math.PI*.75,Math.PI*1.45,"#22c55e"),a(Math.PI*1.45,Math.PI*1.9,"#facc15"),a(Math.PI*1.9,Math.PI*2.25,"#ef4444"),n.fillStyle="#cbd5e1",n.font="bold 16px monospace",n.textAlign="center",n.fillText(r,80,56),n.fillStyle="#f8fafc",n.font="bold 20px monospace",n.fillText(String(t),80,128);let c=Math.max(0,Math.min(1,e/o)),l=Math.PI*.75+c*Math.PI*1.5;n.strokeStyle="#f97316",n.lineWidth=5,n.beginPath(),n.moveTo(80,80),n.lineTo(80+Math.cos(l)*52,80+Math.sin(l)*52),n.stroke(),n.fillStyle="#f8fafc",n.beginPath(),n.arc(80,80,7,0,Math.PI*2),n.fill(),s.needsUpdate=!0}function Ci(i,e="#ffffff"){let t=new $e,n=new xe({color:e,roughness:.42,metalness:.12}),s=new xe({color:"#f8fafc",roughness:.48}),r=new xe({color:"#fef3c7",roughness:.55}),o=new xe({color:"#1e293b",roughness:.38,metalness:.3}),a=new xe({color:"#cbd5e1",roughness:.22,metalness:.78}),c=new xe({color:"#b45309",roughness:.72}),l=new xe({color:"#f59e0b",roughness:.28,metalness:.65});if(i==="coffee"){let h=new U(new De(.068,.048,.16,16),r);h.position.y=.085;let u=new U(new De(.066,.058,.065,16),n);u.position.y=.085;let d=new U(new Jt(.068,.009,8,18),s);d.rotation.x=Math.PI/2,d.position.y=.165;let f=new U(new De(.072,.074,.022,16),o);f.position.y=.175,t.add(h,u,d,f)}else if(i==="soda"){let h=new U(new De(.048,.048,.145,16),n);h.position.y=.078;let u=new U(new De(.0495,.0495,.036,16),s);u.position.y=.08;let d=new U(new De(.042,.048,.018,16),a);d.position.y=.156;let f=new U(new De(.048,.042,.014,16),a);f.position.y=.007,t.add(h,u,d,f)}else if(i==="frozen_meal"||i==="hot_meal"){let h=i==="hot_meal",u=new U(new be(.32,.045,.22),o);u.position.y=.025;let d=new U(new be(.28,.025,.18),new xe({color:h?"#fbbf24":"#93c5fd",roughness:.35,metalness:h?.2:.4,emissive:h?"#ea580c":"#000000",emissiveIntensity:h?.28:0}));d.position.y=.05;let f=new U(new be(.11,.035,.09),new xe({color:h?"#9a3412":"#60a5fa",roughness:.6}));f.position.set(-.06,.072,0);let x=new U(new _n(.038,0),new xe({color:"#16a34a",roughness:.7}));x.position.set(.07,.075,-.03);let b=new U(new _t(.036,10,8),new xe({color:"#f59e0b",roughness:.65}));b.scale.set(1.1,.7,1),b.position.set(.07,.072,.045),t.add(u,d,f,x,b)}else if(i==="pillow"){let h=new U(new _t(.18,16,12),n);h.scale.set(1.15,.45,.9),h.position.y=.085;let u=new U(new Jt(.17,.012,8,20),s);u.rotation.x=Math.PI/2,u.scale.set(1.12,.88,1),u.position.y=.085,t.add(h,u)}else if(i==="extinguisher"){let h=new U(new De(.09,.09,.36,18),n);h.position.y=.19;let u=new U(new _t(.09,16,10),n);u.position.y=.37;let d=new U(new De(.092,.092,.1,18),s);d.position.y=.22;let f=new U(new De(.03,.035,.07,10),a);f.position.y=.46;let x=new U(new be(.12,.02,.035),o);x.position.set(-.05,.49,0),x.rotation.z=.22;let b=new U(new It(.048,.14,12),o);b.position.set(.11,.41,0),b.rotation.z=-1.1;let p=new U(new De(.024,.024,.02,12),l);p.rotation.x=Math.PI/2,p.position.set(0,.45,.045),t.add(h,u,d,f,x,b,p)}else if(i==="mop"){let h=new U(new De(.02,.02,.88,12),c);h.position.y=.48;let u=new U(new De(.024,.024,.14,12),n);u.position.y=.86;let d=new U(new be(.18,.05,.07),a);d.position.y=.09,t.add(h,u,d);let f=new xe({color:"#38bdf8",roughness:.85});for(let x=-3;x<=3;x++){let b=new U(new Vt(.026,.08,5,8),f);b.position.set(x*.036,.04,x%2*.035),b.rotation.z=x*.12,t.add(b)}}else if(i==="ice_hammer"){let h=new U(new De(.022,.025,.42,12),c);h.position.y=.21;let u=new U(new De(.028,.028,.14,12),n);u.position.y=.08;let d=new U(new be(.08,.07,.07),a);d.position.y=.41;let f=new U(new It(.035,.16,8),a);f.rotation.z=-Math.PI/2-.18,f.position.set(.1,.4,0);let x=new U(new be(.09,.06,.06),a);x.position.set(-.08,.41,0),t.add(h,u,d,f,x)}else if(i==="duct_tape"){let h=new U(new Jt(.095,.04,14,24),a);h.rotation.x=Math.PI/2,h.position.y=.045;let u=new U(new De(.058,.058,.075,18,1,!0),c);u.position.y=.045,t.add(h,u)}else if(i==="cork_blaster"){let h=new U(new De(.042,.052,.34,14),l);h.rotation.x=Math.PI/2,h.position.set(0,.17,-.06);let u=new U(new be(.055,.15,.075),c);u.position.set(0,.075,.04),u.rotation.x=.2;let d=new U(new De(.038,.03,.07,12),c);d.rotation.x=Math.PI/2,d.position.set(0,.17,-.25),t.add(h,u,d)}else if(i==="megaphone"){let h=new U(new It(.14,.3,18,1,!0),n);h.rotation.x=-Math.PI/2,h.position.set(0,.17,-.06);let u=new U(new Jt(.14,.015,8,20),s);u.position.set(0,.17,-.21);let d=new U(new De(.05,.05,.12,12),o);d.rotation.x=Math.PI/2,d.position.set(0,.17,.1);let f=new U(new be(.045,.14,.055),o);f.position.set(0,.07,.08),f.rotation.x=.2,t.add(h,u,d,f)}else{let h=new U(new be(.18,.18,.18),n);h.position.y=.09,t.add(h)}return t}function Ku(i,e,t){if(!(!i||e.has(i))&&(e.add(i),!i.userData?.shared)){for(let n of Object.values(i))n&&typeof n=="object"&&n.isTexture&&!t.has(n)&&(t.add(n),n.userData?.shared||n.dispose());i.dispose()}}function Ii(i,e={geoms:new Set,mats:new Set,texs:new Set}){if(!i)return;let{geoms:t,mats:n,texs:s}=e;i.traverse(r=>{if(!r.isSprite&&r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.userData?.shared||r.geometry.dispose()),r.material)if(Array.isArray(r.material))for(let o of r.material)Ku(o,n,s);else Ku(r.material,n,s)})}function ma(i){if(!i)return;let e={geoms:new Set,mats:new Set,texs:new Set};for(;i.children.length>0;){let t=i.children[i.children.length-1];i.remove(t),Ii(t,e)}}var ga=["#f97316","#22c55e","#7c3aed","#0ea5e9","#ec4899","#eab308"];function cx(i,e,t){let n=new xe({color:"#0f172a",roughness:.32}),s=new xe({color:"#1d7874",roughness:.42}),r=new xe({color:"#fef3c7",roughness:.45}),o=new xe({color:"#facc15",roughness:.25,metalness:.78}),a=new xe({color:"#f97316",roughness:.38});if(e==="captain"||t){let c=new U(new De(.27,.215,.17,22),s);c.position.set(0,.29,-.01),c.rotation.x=-.08;let l=new U(new De(.222,.222,.045,22),r);l.position.set(0,.215,0);let h=new U(new De(.25,.26,.024,18,1,!1,-.9,1.8),n);h.position.set(0,.195,.11),h.rotation.x=.16;let u=new U(new De(.052,.052,.022,16),a);u.rotation.x=Math.PI/2,u.position.set(0,.295,.235);let d=new U(new be(.11,.025,.018),o);d.position.set(-.08,.295,.23),d.rotation.z=.18;let f=d.clone();f.position.x=.08,f.rotation.z=-.18,i.add(c,l,h,u,d,f);return}if(e==="glasses"){for(let l of[-.095,.095]){let h=new U(new Jt(.082,.012,8,20),n);h.position.set(l,.04,.265),i.add(h)}let c=new U(new be(.05,.014,.014),n);c.position.set(0,.04,.265),i.add(c)}else if(e==="shades"){for(let l of[-.095,.095]){let h=new U(new be(.15,.095,.03),n);h.position.set(l,.04,.27),i.add(h)}let c=new U(new be(.32,.02,.025),o);c.position.set(0,.08,.27),i.add(c)}else if(e==="tinfoil"){let c=new xe({color:"#e2e8f0",roughness:.16,metalness:.92}),l=new U(new It(.22,.36,9),c);l.position.set(0,.34,0);let h=new U(new Jt(.22,.028,7,14),c);h.rotation.x=Math.PI/2,h.position.set(0,.18,0);let u=new U(new De(.008,.008,.14,6),c);u.position.set(0,.54,0),i.add(l,h,u)}else if(e==="fedora"){let c=new U(new De(.32,.32,.026,20),n);c.position.set(0,.2,0);let l=new U(new De(.17,.21,.16,16),n);l.position.set(0,.28,0);let h=new U(new De(.2,.205,.036,16),new xe({color:"#dc2626"}));h.position.set(0,.225,0),i.add(c,l,h)}else if(e==="cap"){let c=new xe({color:"#a855f7",roughness:.48}),l=new U(new _t(.245,18,12,0,Math.PI*2,0,Math.PI/2),c);l.position.set(0,.12,0);let h=new U(new be(.28,.028,.2),c);h.position.set(0,.13,.22),h.rotation.x=.14,i.add(l,h)}else if(e==="headband"){let c=new U(new Jt(.245,.032,8,22),new xe({color:"#ef4444",roughness:.65}));c.rotation.x=Math.PI/2,c.position.set(0,.15,0),i.add(c)}}function cc({shirt:i="#1d7874",skin:e=null,hair:t="#1e293b",accessory:n=null,archetype:s=null,isCrew:r=!1,colourIndex:o=0,bulky:a=!1}){let c=new $e,l=new $e;c.add(l);let h=r?ga[o%ga.length]:e||ga[(o+2)%ga.length],u=new xe({color:h,roughness:.45,metalness:.04}),d=new xe({color:"#f8fafc",roughness:.48}),f=new xe({color:"#ea580c",roughness:.42}),x=new xe({color:"#facc15",roughness:.28,metalness:.72}),b=new xe({color:"#0f172a",roughness:.35}),p=new xe({color:"#1e293b",roughness:.7}),g=r?"uniform":"solid";s==="sunburnt_tourist"?g="hawaiian":s==="nervous_flyer"&&(g="knit");let v=r?"#1d7874":i,y=new xe({map:Gu(g,v),roughness:.56}),_=a?.265:.23,T=new U(new Vt(_,.72,14,24),u);T.position.y=.96,T.castShadow=!0,l.add(T);let E=new U(new De(_*1.03,_*1.01,.48,22),y);E.position.y=.68,l.add(E);let m=new U(new be(.13,.09,.04),d);m.position.set(-.075,.91,_*.95),m.rotation.z=-.45;let w=m.clone();if(w.position.x=.075,w.rotation.z=.45,l.add(m,w),r||s==="air_marshal"){let Se=new U(new be(.065,.26,.032),f);Se.position.set(0,.77,_*1.01);let Re=new U(new ti(.042,0),f);Re.position.set(0,.9,_*1.02),l.add(Se,Re);for(let Ve of[-1,1]){let Pe=new U(new be(.12,.028,.07),x);Pe.position.set(Ve*(_*.95),.93,0),Pe.rotation.z=-Ve*.22,l.add(Pe)}}let C=new $e;C.position.set(0,1.24,0),l.add(C);let R=new xe({color:"#ffffff",roughness:.18}),D=new xe({color:"#0f172a",roughness:.12,metalness:.1}),F=new xe({color:h,roughness:.45}),P=new xe({color:t,roughness:.7}),z=Se=>{let Re=new $e;Re.position.set(Se*.095,.04,_*.86);let Ve=new U(new _t(.088,18,16),R),Pe=new U(new _t(.036,12,12),D);Pe.position.set(0,0,.072);let st=new U(new _t(.013,8,8),new lt({color:"#ffffff"}));st.position.set(.014,.018,.098);let ot=new U(new _t(.093,16,12,0,Math.PI*2,0,Math.PI*.52),F);ot.rotation.x=-.75;let Mt=new U(new Vt(.018,.085,5,8),P);return Mt.rotation.z=Math.PI/2,Mt.position.set(0,.115,.02),Re.add(Ve,Pe,st,ot,Mt),C.add(Re),{eyePivot:Re,pupil:Pe,lid:ot,brow:Mt}},W=z(-1),$=z(1),V=new $e;V.position.set(0,-.11,_*.96);let j=new U(new _t(.055,14,12),new xe({color:"#7f1d1d",roughness:.7}));j.scale.set(1.25,.65,.45);let q=new U(new _t(.034,10,8),new xe({color:"#fb7185",roughness:.5}));if(q.position.set(0,-.02,.012),V.add(j,q),C.add(V),s==="shifty_character"||r&&o===2)for(let Se of[-1,1]){let Re=new U(new Vt(.022,.075,5,8),b);Re.rotation.z=Se*1.15,Re.position.set(Se*.055,-.055,_*1.02),C.add(Re)}cx(C,n,r);let B=Se=>{let Re=new $e;Re.position.set(Se*(_+.04),.88,0);let Ve=new U(new De(.068,.062,.14,12),y);Ve.position.y=-.06;let Pe=new U(new Vt(.052,.24,8,12),u);Pe.position.y=-.22;let st=new U(new _t(.072,12,10),u);return st.position.y=-.38,Re.add(Ve,Pe,st),l.add(Re),Re},oe=B(-1),re=B(1),Ue=Se=>{let Re=new $e;Re.position.set(Se*.11,.42,0);let Ve=new U(new Vt(.072,.2,6,10),p);Ve.position.y=-.15;let Pe=new U(new be(.12,.09,.21),b);return Pe.position.set(0,-.34,.045),Re.add(Ve,Pe),l.add(Re),Re},K=Ue(-1),Y=Ue(1),te=new $e,me=new xe({color:"#cbd5e1",roughness:.2,metalness:.82});for(let Se of[.64,.78,.92]){let Re=new U(new Jt(_+.035,.026,8,22),me);Re.rotation.x=Math.PI/2,Re.position.y=Se,te.add(Re)}te.visible=!1,l.add(te);let ae=new U(new be(_*2.2,.055,.06),new xe({color:"#facc15",roughness:.4}));ae.position.set(0,.62,_*.88),ae.visible=!1,l.add(ae);let we=new $e;we.position.set(0,.82,.42),l.add(we);let nt=Vu();return nt.position.set(0,2.02,0),c.add(nt),{root:c,bodyGroup:l,headGroup:C,leftEye:W,rightEye:$,mouthGroup:V,leftArm:oe,rightArm:re,leftLeg:K,rightLeg:Y,tapeGroup:te,beltMesh:ae,heldMount:we,bubble:nt,blinkPhase:Math.random()*5,currentHeldKind:null}}function Zu(i,e,t){let n=(t+i.blinkPhase)%3.8>3.65;if(e==="panic")i.leftEye.lid.rotation.x=-1.2,i.rightEye.lid.rotation.x=-1.2,i.leftEye.pupil.scale.setScalar(.65),i.rightEye.pupil.scale.setScalar(.65),i.leftEye.brow.rotation.z=Math.PI/2+.35,i.rightEye.brow.rotation.z=Math.PI/2-.35,i.mouthGroup.scale.set(1.3,1.9+Math.sin(t*24)*.25,1);else if(e==="angry")i.leftEye.lid.rotation.x=-.35,i.rightEye.lid.rotation.x=-.35,i.leftEye.pupil.scale.setScalar(.95),i.rightEye.pupil.scale.setScalar(.95),i.leftEye.brow.rotation.z=Math.PI/2-.42,i.rightEye.brow.rotation.z=Math.PI/2+.42,i.mouthGroup.scale.set(1.2,.5,1);else if(e==="sick")i.leftEye.lid.rotation.x=-.2,i.rightEye.lid.rotation.x=-.2,i.leftEye.pupil.position.x=Math.sin(t*8)*.025,i.rightEye.pupil.position.x=-Math.sin(t*8)*.025,i.mouthGroup.scale.set(.8,1.2,1);else{let s=n?.35:e==="waiting"?-.45:-.82;i.leftEye.lid.rotation.x=s,i.rightEye.lid.rotation.x=s,i.leftEye.pupil.scale.setScalar(1),i.rightEye.pupil.scale.setScalar(1),i.leftEye.pupil.position.x=0,i.rightEye.pupil.position.x=0,i.leftEye.brow.rotation.z=Math.PI/2,i.rightEye.brow.rotation.z=Math.PI/2,i.mouthGroup.scale.set(e==="thrilled"?1.35:.95,e==="thrilled"?1.25:.65,1)}}function Ju(i,e,t){if(e.lost){i.root.visible=!1;return}i.root.visible=!0;let n=e.wandering?0:-.22;if(i.root.position.set(e.x,n+e.bounceY,e.z),i.root.rotation.y=e.wandering?Math.atan2(e.aisleX-e.x,1):Math.PI,i.bodyGroup.scale.y=1+Math.sin(t*2.8+i.blinkPhase)*.018,Zu(i,e.expression||"happy",t),i.tapeGroup.visible=!!e.taped,i.beltMesh.visible=!!(e.buckled&&!e.wandering&&!e.taped),e.slapStunTimer>0?(i.headGroup.rotation.z=Math.sin(t*38)*.45,i.headGroup.rotation.y=Math.cos(t*30)*.55):(i.headGroup.rotation.z=Math.sin(t*1.4+i.blinkPhase)*.04,i.headGroup.rotation.y=Math.sin(t*1.5+e.seatX)*.16),e.bounceY>.08||e.expression==="panic")i.leftArm.rotation.x=-2.55+Math.sin(t*19)*.52,i.rightArm.rotation.x=-2.55-Math.sin(t*19)*.52;else if(e.wandering){let s=Math.sin(t*9.5);i.leftArm.rotation.x=s*.72,i.rightArm.rotation.x=-s*.72,i.leftLeg.rotation.x=-s*.62,i.rightLeg.rotation.x=s*.62}else i.leftArm.rotation.x=-.52,i.rightArm.rotation.x=-.52,i.leftLeg.rotation.x=-1.25,i.rightLeg.rotation.x=-1.25;if(e.bubbleText)Ri(i.bubble,e.bubbleText,`${e.seatLabel} ${e.name}`,"#f43f5e",null);else if(e.need){let s=Math.max(0,e.need.timer/e.need.maxTimer);Ri(i.bubble,`${e.need.icon} ${e.need.label}`,`${e.seatLabel} ${e.name} (+$${e.need.reward})`,"#38bdf8",s)}else e.stolenCash>0?Ri(i.bubble,`\u{1F4B0} \u5077\u4E86 $${e.stolenCash}!`,"\u6309 [R] \u6247\u5DF4\u638C\u8FFD\u56DE","#f59e0b",null):!e.buckled&&!e.taped?Ri(i.bubble,"\u{1F513} \u672A\u7CFB\u5B89\u5168\u5E26",`${e.seatLabel} \u6309 [E] \u6263\u7D27`,"#facc15",null):Ri(i.bubble,"","","#38bdf8",null)}function Qu(i,e,t,n){if(i.root.visible=e.connected&&!e.overboard,!i.root.visible)return;i.root.position.set(e.x,e.y+(e.crouching?-.25:0),e.z),i.root.rotation.y=e.yaw+Math.PI,i.bodyGroup.scale.y=1+Math.sin(n*3+i.blinkPhase)*.018,Zu(i,e.slapStunTimer>0?"panic":"happy",n);let s=e.moving?Math.sin(n*12)*.68:0;i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,e.held?(i.leftArm.rotation.x=-1.2,i.rightArm.rotation.x=-1.2):(i.leftArm.rotation.x=-s*.8,i.rightArm.rotation.x=s*.8),e.slapStunTimer>0?i.headGroup.rotation.z=Math.sin(n*36)*.45:i.headGroup.rotation.z=0;let r=t?t.kind:null;i.currentHeldKind!==r&&(i.currentHeldKind=r,ma(i.heldMount),t&&i.heldMount.add(Ci(t.kind,t.color))),Ri(i.bubble,e.name,e.isBot?"AI \u526F\u4E58\u961F\u53CB":"\u673A\u7EC4\u961F\u53CB","#22c55e",null)}var xa=class{constructor(e){this.group=new $e,e.add(this.group),this.itemMount=new $e,this.itemMount.position.set(.32,-.28,-.52),this.group.add(this.itemMount);let t=new xe({color:"#38bdf8",roughness:.4}),n=new xe({color:"#1d7874",roughness:.5});this.holdHand=new $e;let s=new U(new _t(.068,12,10),t),r=new U(new Vt(.048,.24,6,10),t);r.position.set(.05,-.16,.08),r.rotation.set(.45,0,-.25);let o=new U(new De(.058,.064,.12,10),n);o.position.set(.08,-.26,.15),o.rotation.set(.45,0,-.25),this.holdHand.add(s,r,o),this.holdHand.position.set(.04,-.06,.05),this.holdHand.visible=!1,this.itemMount.add(this.holdHand),this.itemSlot=new $e,this.itemMount.add(this.itemSlot);let a=new xe({color:"#38bdf8",roughness:.4});this.slapHand=new $e;let c=new U(new be(.14,.16,.045),a),l=new U(new De(.055,.06,.14,10),n);l.position.y=-.14,this.slapHand.add(c,l),this.slapHand.position.set(.45,-.35,-.46),this.slapHand.visible=!1,this.group.add(this.slapHand),this.currentKind=null,this.slapAnim=0,this.useAnim=0,this.equipAnim=0,this.smoothX=.32,this.smoothY=-.28,this.smoothZ=-.52}triggerSlap(){this.slapAnim=1}triggerUse(){this.useAnim=1}update(e,t,n,s,r,o){if(this.group.visible=!s,s)return;let a=e?e.kind:null;if(a!==this.currentKind)if(this.currentKind=a,ma(this.itemSlot),e){let v=Ci(e.kind,e.color);v.scale.setScalar(1.06),this.itemSlot.add(v),this.holdHand.visible=!0,this.equipAnim=1}else this.holdHand.visible=!1;this.equipAnim>0&&(this.equipAnim=Math.max(0,this.equipAnim-r*4.8));let c=-Math.pow(this.equipAnim,2)*.36,l=Math.pow(this.equipAnim,2)*.75,h=t?Math.cos(o*9.5)*.02:0,u=t?Math.abs(Math.sin(o*9.5))*.022:Math.sin(o*2.2)*.005;this.useAnim>0&&(this.useAnim=Math.max(0,this.useAnim-r*4.6));let d=Math.sin(this.useAnim*Math.PI)*-.15,f=n*.19,x=.32+h,b=-.28+u+c+n*.06,p=-.52+d+f,g=Math.min(1,r*16);if(this.smoothX+=(x-this.smoothX)*g,this.smoothY+=(b-this.smoothY)*g,this.smoothZ+=(p-this.smoothZ)*g,this.itemMount.position.set(this.smoothX,this.smoothY,this.smoothZ),this.itemMount.rotation.set(n*.55-this.useAnim*.32-l,.24+h*.8,-h*1.1),this.slapAnim>0){this.slapAnim=Math.max(0,this.slapAnim-r*4.2),this.slapHand.visible=!0;let v=1-this.slapAnim;this.slapHand.position.set(.45-Math.sin(v*Math.PI)*.85,-.16,-.48),this.slapHand.rotation.set(.15,-.5+v*1.4,.4-v*.9)}else this.slapHand.visible=!1}};var ju={sunny:{sky:6333946,fog:9684477,sun:16776171,ambient:.72},sunset:{sky:16347926,fog:16628340,sun:16707722,ambient:.65},storm:{sky:3359061,fog:4674921,sun:13358561,ambient:.48},arctic:{sky:9741240,fog:13358561,sun:14742270,ambient:.68},night_storm:{sky:988970,fog:1976635,sun:6583435,ambient:.36}},_a=class{constructor(e){this.scene=e,this.worldPivot=new $e,e.add(this.worldPivot),this.clouds=[],this.mountains=[],this.currentTheme=null,this.lowQuality=!1,this._buildClouds(),this._buildMountains(),this._buildRunway(),this._buildSkyHazardMeshes()}setLowQuality(e){this.lowQuality=!!e;for(let t of this.clouds)t.visible=!this.lowQuality;for(let t of this.mountains)this.lowQuality&&(t.visible=!1)}_buildClouds(){let e=new xe({color:16777215,roughness:.95});for(let t=0;t<36;t++){let n=new $e,s=new U(new _n(3.5+t%4,1),e),r=new U(new _n(2.6,1),e);r.position.set(2.8,-.6,.5);let o=new U(new _n(2.4,1),e);o.position.set(-2.6,-.4,-.4),n.add(s,r,o);let c=(t%2===0?-1:1)*(12+t*17%65),l=-8+t*13%34,h=-260+t*15;n.position.set(c,l,h),this.worldPivot.add(n),this.clouds.push(n)}}_buildMountains(){let e=new xe({color:4674921,roughness:.9}),t=new xe({color:16317180,roughness:.8});for(let n=0;n<16;n++){let s=new $e,r=34+n%5*14,o=new U(new It(24,r,7),e);o.position.y=r/2;let a=new U(new It(8.5,r*.34,7),t);a.position.y=r*.84,s.add(o,a);let c=n%2===0?-1:1;s.position.set(c*(35+n%4*26),-62,-280+n*32),this.worldPivot.add(s),this.mountains.push(s)}}_buildRunway(){this.runwayGroup=new $e;let e=new U(new rn(520,560),new xe({color:4153874,roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.25,-110),this.runwayGroup.add(e);let t=new U(new be(24,.25,240),new xe({color:1976635,roughness:.85}));t.position.set(0,-2.1,-110),this.runwayGroup.add(t);let n=new lt({color:16317180});for(let u=-9;u<=9;u+=3){let d=new U(new be(1.4,.09,7.5),n);d.position.set(u,-1.94,-4),this.runwayGroup.add(d)}let s=new U(new rn(21,150),new lt({color:2278750,transparent:!0,opacity:.32}));s.rotation.x=-Math.PI/2,s.position.set(0,-1.93,-108),this.greenZone=s,this.runwayGroup.add(s);let r=new U(new rn(22,34),new lt({color:15680580,transparent:!0,opacity:.48}));r.rotation.x=-Math.PI/2,r.position.set(0,-1.93,-203),this.runwayGroup.add(r);let o=new xe({color:15680580,roughness:.45}),a=new xe({color:16317180,roughness:.45});for(let u=0;u<8;u++){let d=new U(new be(3,2.2,1.4),u%2===0?o:a);d.position.set(-10.5+u*3,-.9,-221),this.runwayGroup.add(d)}let c=new lt({color:16436245}),l=new lt({color:4906624}),h=new lt({color:15680580});for(let u=-216;u<=0;u+=14){let d=new U(new be(.9,.08,6.5),n);d.position.set(0,-1.92,u),this.runwayGroup.add(d);let f=u<-185?h:u<-30?l:c;for(let x of[-11.5,11.5]){let b=new U(new _t(.48,8,8),f);b.position.set(x,-1.65,u),this.runwayGroup.add(b)}}this.worldPivot.add(this.runwayGroup)}_buildSkyHazardMeshes(){this.balloon=new $e;let e=new U(new _t(3.4,16,14),new xe({color:15680580,roughness:.5})),t=new U(new be(1.4,1.1,1.4),new xe({color:9584654}));t.position.y=-4.6,this.balloon.add(e,t),this.balloon.visible=!1,this.worldPivot.add(this.balloon),this.birds=new $e;let n=new xe({color:988970});for(let s=0;s<8;s++){let r=new U(new It(.35,1.2,5),n);r.rotation.x=Math.PI/2,r.position.set((s-3.5)*1.4,Math.sin(s)*1.2,s%3*1.5),this.birds.add(r)}this.birds.visible=!1,this.worldPivot.add(this.birds)}applyTheme(e,t,n){if(this.currentTheme===e)return;this.currentTheme=e;let s=ju[e]||ju.sunny;this.scene.background=new Xe(s.sky),this.scene.fog=new Ds(s.fog,e.includes("storm")?.0085:.0042),t&&(t.intensity=s.ambient),n&&n.color.setHex(s.sun)}update(e,t){let n=e.flight,s=n.speedKmh/3.6*.65;if(this.worldPivot.rotation.z=wi.degToRad(-n.rollDeg*.65),this.worldPivot.rotation.x=wi.degToRad(-n.pitchDeg*.65),!this.lowQuality)for(let o of this.clouds)o.position.z+=Math.max(3,s)*t,o.position.z>60&&(o.position.z=-260);let r=!this.lowQuality&&(e.route?.mountainHeightM||0)>0;for(let o of this.mountains)o.visible=r&&n.altitudeM>80,o.visible&&(o.position.z+=Math.max(5,s*.7)*t,o.position.y=-20-n.altitudeM*.035,o.position.z>80&&(o.position.z=-290));if(e.protocol===2){let o=220/n.runwayLengthM,a=e.route.runwayWidthM*o/24;this.runwayGroup.scale.set(a,1,1);let c=n.brakeZoneStartM*o,l=n.brakeZoneEndM*o;this.greenZone.scale.y=(l-c)/150,this.greenZone.position.z=-(c+l)/2,this.runwayGroup.visible=e.phase!=="cruise"&&e.phase!=="debrief";let u=e.phase==="boarding"||e.phase==="takeoff"?n.runwayPosM*o+15:-n.thresholdDistanceM*o;this.runwayGroup.position.set(-n.lateralOffsetM*o,-n.altitudeM*o,u)}else if(e.phase==="boarding"||e.phase==="takeoff")this.runwayGroup.visible=!0,this.runwayGroup.position.set(0,-n.altitudeM*.2,20+n.elapsedSec*s%28);else if(e.phase==="rollout"){this.runwayGroup.visible=!0;let a=n.runwayPosM/Math.max(1,n.runwayLengthM)*220,c=-n.headingOffsetKm*9;this.runwayGroup.position.set(c,0,a)}else if(e.phase==="approach"||n.distanceRemainingKm<=9){this.runwayGroup.visible=!0;let o=-n.distanceRemainingKm*28,a=-n.headingOffsetKm*12;this.runwayGroup.position.set(a,-n.altitudeM*.09,o)}else this.runwayGroup.visible=!1;if(n.skyHazard){let a=-130+(1-n.skyHazard.timer/n.skyHazard.maxTimer)*125;this.birds.visible=n.skyHazard.kind==="BIRDS",this.balloon.visible=n.skyHazard.kind==="BALLOON",this.birds.position.set(0,1.5,a),this.balloon.position.set(2.5,2,a)}else this.birds.visible=!1,this.balloon.visible=!1}};var ya=class{constructor(e,t=140){this.particles=[];let n=new _n(.08,0);for(let s=0;s<t;s++){let r=new lt({color:16777215,transparent:!0,opacity:.9}),o=new U(n,r);o.visible=!1,e.add(o),this.particles.push({mesh:o,active:!1,vx:0,vy:0,vz:0,life:0,maxLife:1,gravity:0})}}spawnBurst(e,t,n,s,r=12,o=2.4,a=5){let c=0;for(let l of this.particles){if(l.active)continue;l.active=!0,l.mesh.visible=!0,l.mesh.position.set(e,t,n),l.mesh.material.color.setHex(s),l.mesh.material.opacity=.95,l.mesh.scale.setScalar(.6+Math.random()*.9);let h=Math.random()*Math.PI*2,u=(.35+Math.random()*.65)*o;if(l.vx=Math.cos(h)*u,l.vy=(.4+Math.random()*.9)*o,l.vz=Math.sin(h)*u,l.life=0,l.maxLife=.45+Math.random()*.45,l.gravity=a,++c>=r)break}}update(e){for(let t of this.particles)if(t.active){if(t.life+=e,t.life>=t.maxLife){t.active=!1,t.mesh.visible=!1;continue}t.vy-=t.gravity*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.material.opacity=1-t.life/t.maxLife}}};function ar(i=0,e=0){let t=Math.cos(e);return{x:-Math.sin(i)*t,y:Math.sin(e),z:-Math.cos(i)*t}}function lr(i,e,t,n={}){if(!i||!e||!Array.isArray(t)||t.length===0)return null;let s=n.maxReach??2.65,r=n.maxAngleRad??.26,o=n.defaultRadius??.22,a=Math.hypot(e.x,e.y,e.z)||1,c=e.x/a,l=e.y/a,h=e.z/a,u=null,d=1/0;for(let f of t){if(!f)continue;let x=f.x-i.x,b=f.y-i.y,p=f.z-i.z,g=Math.hypot(x,b,p);if(g>s||g<1e-4)continue;let v=x*c+b*l+p*h;if(v<=.02)continue;let y=x-c*v,_=b-l*v,T=p-h*v,E=Math.hypot(y,_,T),m=f.radius??o,w=Math.atan2(E,v),C=E<=m*1.15;if(!C&&w>r)continue;let R=w+(C?0:.08)+g*.012;R<d&&(d=R,u=f)}return u}var va=[{id:"btn_gear",actionType:"toggle_gear",shortLabel:"GEAR",title:"\u8D77\u843D\u67B6",x:-.74,y:1.015,z:-6.7,radius:.085,accentHex:2278750},{id:"btn_flaps",actionType:"toggle_flaps",shortLabel:"FLAPS",title:"\u895F\u7FFC",x:-.53,y:1.015,z:-6.7,radius:.085,accentHex:3718648},{id:"btn_autopilot",actionType:"toggle_autopilot",shortLabel:"AUTO",title:"\u81EA\u52A8\u9A7E\u9A76",x:-.32,y:1.015,z:-6.7,radius:.085,accentHex:16436245},{id:"btn_pa",actionType:"pa_announce",shortLabel:"PA",title:"\u673A\u957F\u5E7F\u64AD",x:-.11,y:1.015,z:-6.7,radius:.085,accentHex:16347926}];function ed(i=null){if(!i)return va;let e=i instanceof Set?i:new Set(i);return va.filter(t=>e.has(t.actionType))}function td(i,e=null){if(!i)return null;if(i.actionType==="toggle_gear"){let t=e?!!e.gearDown:!0;return{type:"toggle_gear",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u8D77\u8D77\u843D\u67B6 (GEAR UP)":"\u6309 [E / \u5DE6\u952E] \u653E\u4E0B\u8D77\u843D\u67B6 (GEAR DOWN)"}}if(i.actionType==="toggle_flaps"){let t=e?!!e.flapsDown:!0;return{type:"toggle_flaps",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u56DE\u895F\u7FFC (FLAPS OFF)":"\u6309 [E / \u5DE6\u952E] \u5C55\u5F00\u895F\u7FFC (FLAPS ON)"}}if(i.actionType==="toggle_autopilot"){let t=e?!!e.autopilot:!1;return{type:"toggle_autopilot",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u5173\u95ED\u81EA\u52A8\u9A7E\u9A76 (AP OFF)":"\u6309 [E / \u5DE6\u952E] \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76 (AP ON)"}}if(i.actionType==="pa_announce"){let t=e?.paCooldown>0?` (\u51B7\u5374 ${Math.ceil(e.paCooldown)}s)`:"";return{type:"pa_announce",buttonId:i.id,label:`\u6309 [E / \u5DE6\u952E] \u53D1\u8D77\u673A\u957F\u5E7F\u64AD (PA)${t}`}}return null}var Ma=class{constructor(e,t){this.canvas=e,this.config=t,this.renderer=new da({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vi,this.scene=new Ns,this.camera=new Ft(72,window.innerWidth/window.innerHeight,.08,450),this.scene.add(this.camera),this.viewModel=new xa(this.camera),this.sky=new _a(this.scene),this.particles=new ya(this.scene,160),this.passengerRigs=new Map,this.crewRigs=new Map,this.itemMeshes=new Map,this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.cockpitScreen=Xu(),this.annunciatorBar=$u(),this.speedDial=ac("SPD",500),this.altDial=ac("ALT",3e3),this.engineBlades=[],this.cabinLights=[],this.oxygenMasks=[],this.timeSec=0,this.quality="high",this._tmpScaleVec=new O,this.cockpitButtons=[],this._hoveredCockpitButtonId=null,this.allowedCockpitActions=null,this._setupLights(),this._buildAircraft(),this._buildTargetHighlight(),window.addEventListener("resize",()=>this._onResize()),window.addEventListener("cabin:quality",n=>{n?.detail?.level&&this.setQuality(n.detail.level)});try{window.localStorage?.getItem("cabin_quality_mode")==="low"&&this.setQuality("low")}catch{}}getQuality(){return this.quality}setQuality(e){this.quality=e==="low"?"low":"high";let t=this.quality==="low";this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!t,this.sunLight&&(this.sunLight.castShadow=!t),this.sky.setLowQuality(t),this.cabinLights.forEach((n,s)=>{n.visible=!t||s===1||s===3})}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}_setupLights(){this.hemiLight=new Vs(16317180,3359061,.78),this.scene.add(this.hemiLight),this.sunLight=new Ys(16776171,1.08),this.sunLight.position.set(16,26,12),this.sunLight.castShadow=!0,this.scene.add(this.sunLight);for(let e of[-4.2,-.8,2.4,5.2]){let t=new qs(16775149,1.48,7.8);t.position.set(0,2.38,e),this.scene.add(t),this.cabinLights.push(t)}}_buildTargetHighlight(){this.targetRing=new U(new os(.18,.27,24),new lt({color:16436245,side:Xt,transparent:!0,opacity:.9})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.visible=!1,this.scene.add(this.targetRing)}_buildAircraft(){let e=this.config.layout,t=new xe({color:15986662,roughness:.68}),n=new xe({color:1788234,roughness:.5}),s=new xe({color:1929082,roughness:.45}),r=new xe({color:1976635,roughness:.45}),o=new xe({color:9741240,roughness:.55}),a=new xe({color:12131356,roughness:.58}),c=new xe({color:10115890,roughness:.64}),l=new xe({color:16317180,roughness:.38}),h=new xe({color:14870768,roughness:.22,metalness:.85}),u=new xe({color:16708551,roughness:.4,metalness:.18}),d=new xe({color:1931380,roughness:.38,metalness:.28}),f=new xe({color:16347926,roughness:.38}),x=new xe({color:16436245,roughness:.42}),b=new lt({color:16775133}),p=new U(new be(e.width,.14,e.length),new xe({map:Wu(),roughness:.85}));p.position.set(0,-.07,0),p.receiveShadow=!0,this.scene.add(p);let g=new U(new be(e.width,.18,e.length),u);g.position.set(0,e.height+.04,0),this.scene.add(g);for(let Y=-5.4;Y<=6.2;Y+=1.45){let te=new U(new be(e.width-.16,.09,.12),n);te.position.set(0,e.height-.05,Y),this.scene.add(te)}for(let Y=-4.2;Y<=5.4;Y+=1.9){let te=new U(new De(.24,.24,.04,16),b);te.scale.set(.85,1,1.8),te.position.set(0,e.height-.06,Y),this.scene.add(te)}let v=new xe({color:16317180,roughness:.6});for(let Y of[-1,1])for(let te of[-3.5,-1.6,.3,2.2]){let me=new $e,ae=new U(new De(.008,.008,.62,6),v);ae.position.y=-.31;let we=new U(new It(.065,.11,10),x);we.rotation.x=Math.PI,we.position.y=-.64,me.add(ae,we),me.position.set(Y*1.12,e.height-.08,te),me.visible=!1,this.scene.add(me),this.oxygenMasks.push(me)}let y=new U(new be(.95,.03,12.2),r);y.position.set(0,e.roofBounds.y-.02,.5),this.scene.add(y);for(let Y of[-1,1]){let te=Y*(e.width/2+.06),me=new U(new be(.14,.95,e.length-1.2),t);me.position.set(te,.475,.6);let ae=new U(new be(.14,.82,e.length-1.2),t);ae.position.set(te,2.24,.6),this.scene.add(me,ae);let we=new U(new be(.68,.06,9.2),t);we.position.set(Y*1.48,2.02,-.5);let nt=new U(new De(.02,.02,9.2,8),h);nt.rotation.x=Math.PI/2,nt.position.set(Y*1.14,2.14,-.5),this.scene.add(we,nt);for(let st=-5.2;st<=6.2;st+=1.45){if(Y===-1&&st>5&&st<6.8)continue;let ot=new U(new be(.16,.92,.46),t);ot.position.set(te,1.39,st);let Mt=new U(new be(.17,.92,.08),r);Mt.position.set(te,1.39,st+.24),this.scene.add(ot,Mt)}let Se=new U(new be(4.4,.16,2.85),d);Se.position.set(Y*3.8,e.roofBounds.y-.12,-.7);let Re=new U(new be(.16,.72,1.6),f);Re.position.set(Y*5.95,e.roofBounds.y+.2,-.9),this.scene.add(Se,Re);let Ve=new U(new De(.56,.48,1.85,18),f);Ve.rotation.x=Math.PI/2,Ve.position.set(Y*3.85,e.roofBounds.y-.55,-.8),this.scene.add(Ve);let Pe=new U(new De(.45,.45,.08,8),r);Pe.rotation.x=Math.PI/2,Pe.position.set(Y*3.85,e.roofBounds.y-.55,-1.72),this.scene.add(Pe),this.engineBlades.push(Pe)}let _=new U(new be(e.width,e.height,.16),t);_.position.set(0,e.height/2,e.length/2),this.scene.add(_);for(let Y of e.bulkheadWalls){let te=new U(new be(Y.width,e.height,Y.depth),n);te.position.set(Y.x,e.height/2,Y.z),this.scene.add(te)}let T=new U(new be(e.width,1.02,.2),r);T.position.set(0,.51,-7.45);let E=new U(new be(e.width,.52,.2),r);E.position.set(0,2.4,-7.45);let m=new U(new be(.12,1.28,.14),r);m.position.set(0,1.6,-7.42),this.scene.add(T,E,m);let w=new U(new be(3.32,.94,.68),s);w.position.set(0,.47,-6.98);let C=new U(new be(3.36,.08,.72),f);C.position.set(0,.96,-6.96),this.scene.add(w,C);let R=new U(new rn(1.92,.18),new lt({map:this.annunciatorBar.tex}));R.position.set(0,1.26,-6.78),R.rotation.x=-.18,this.scene.add(R);let D=new U(new rn(1.24,.62),new lt({map:this.cockpitScreen.tex}));D.position.set(0,.92,-6.62),D.rotation.x=-.26,this.scene.add(D);let F=new U(new yi(.16,20),new lt({map:this.speedDial.tex}));F.position.set(-.88,.98,-6.63),F.rotation.x=-.24;let P=new U(new yi(.16,20),new lt({map:this.altDial.tex}));P.position.set(.88,.98,-6.63),P.rotation.x=-.24,this.scene.add(F,P),this.yokeGroup=new $e,this.yokeGroup.position.set(-.42,.94,-6.54);let z=new U(new De(.032,.038,.34,10),r);z.rotation.x=Math.PI/2,z.position.z=-.15;let W=new xe({color:9584654,roughness:.55}),$=new U(new be(.38,.048,.048),r);this.yokeGroup.add(z,$);for(let Y of[-1,1]){let te=new U(new De(.03,.032,.22,10),W);te.position.set(Y*.17,.08,0),te.rotation.z=Y*.18;let me=new U(new De(.036,.034,.025,10),f);me.position.set(Y*.19,.19,0),me.rotation.z=Y*.18,this.yokeGroup.add(te,me)}this.pilotHands=new $e;let V=new xe({color:3718648,roughness:.38});for(let Y of[-1,1]){let te=new U(new _t(.055,10,10),V);te.position.set(Y*.17,.08,.03);let me=new U(new Vt(.038,.28,6,8),V);me.position.set(Y*.25,-.04,.18),me.rotation.set(.75,0,Y*.35),this.pilotHands.add(te,me)}this.yokeGroup.add(this.pilotHands),this.scene.add(this.yokeGroup),this._buildCockpitButtons(r);let j=new U(new be(.58,.88,.56),n);j.position.set(-.42,.44,-6.12),this.scene.add(j);for(let Y of e.seats){let te=new $e,me=new U(new be(.52,.42,.52),c);me.position.set(0,.21,0);let ae=new U(new be(.52,.72,.13),o);ae.position.set(0,.7,.22);let we=new U(new be(.53,.22,.14),a);we.position.set(0,.96,.22);let nt=new U(new be(.38,.28,.025),l);nt.position.set(0,.68,.295);let Se=new U(new be(.08,.025,.03),r);Se.position.set(0,.84,.298),te.add(me,ae,we,nt,Se);for(let Re of[-.26,.26]){let Ve=new U(new be(.06,.1,.46),r);Ve.position.set(Re,.48,.02),te.add(Ve)}te.position.set(Y.x,0,Y.z),this.scene.add(te)}for(let Y of e.counters){let te=new U(new be(Y.width,Y.height,Y.depth),n);te.position.set(Y.x,Y.height/2,Y.z);let me=new U(new be(Y.width+.04,.06,Y.depth+.04),t);me.position.set(Y.x,Y.height+.02,Y.z),this.scene.add(te,me)}let q=e.stations.microwave,B=new U(new be(.52,.36,.42),r);B.position.set(q.x,q.y,q.z),this.mwDoorMat=new xe({color:3718648,emissive:0,emissiveIntensity:.6});let oe=new U(new be(.04,.22,.28),this.mwDoorMat);oe.position.set(q.x-.26,q.y,q.z),this.scene.add(B,oe);let re=e.stations.fuseBox,Ue=new U(new be(.14,.46,.36),x);Ue.position.set(re.x,re.y,re.z),this.scene.add(Ue),this.cabinDoorMesh=new U(new be(.14,1.98,1.05),f),this.cabinDoorMesh.position.set(-1.92,1,6.08),this.scene.add(this.cabinDoorMesh);let K=new $e;for(let Y of[-.22,.22]){let te=new U(new De(.025,.025,2.55,8),x);te.position.set(Y,1.28,7.18),K.add(te)}for(let Y=.35;Y<=2.35;Y+=.38){let te=new U(new De(.02,.02,.44,8),x);te.rotation.z=Math.PI/2,te.position.set(0,Y,7.18),K.add(te)}this.scene.add(K),this.roofHatchLid=new U(new be(.92,.08,.92),x),this.roofHatchLid.position.set(0,e.roofBounds.y+.02,6.4),this.scene.add(this.roofHatchLid),this.roofAntenna=new U(new De(.03,.05,.85,8),x),this.roofAntenna.position.set(0,e.roofBounds.y+.42,-3.8),this.scene.add(this.roofAntenna)}triggerSlapAnim(){this.viewModel.triggerSlap()}_buildCockpitButtons(e){let t=new lt({color:16436245,side:Xt});for(let n of va){let s=new $e;s.position.set(n.x,n.y,n.z),s.rotation.x=.24;let r=new U(new be(.145,.042,.115),e),o=new xe({color:n.accentHex,emissive:n.accentHex,emissiveIntensity:.35,roughness:.32}),a=new U(new be(.112,.036,.084),o);a.position.y=.026;let c=new U(new os(.068,.086,20),t);c.rotation.x=-Math.PI/2,c.position.y=.048,c.visible=!1;let l=oc(n.shortLabel,"rgba(15,23,42,0.92)","#f8fafc");l.scale.set(.24,.075,1),l.position.set(0,.095,-.02),s.add(r,a,c,l),this.scene.add(s),this.cockpitButtons.push({spec:n,group:s,cap:a,capMat:o,hoverRing:c,pressAnim:0})}}setCockpitButtonWhitelist(e=null){this.allowedCockpitActions=e?new Set(e):null;for(let t of this.cockpitButtons){let n=!this.allowedCockpitActions||this.allowedCockpitActions.has(t.spec.actionType);t.group.visible=n,n||(t.hoverRing.visible=!1)}}pressCockpitButtonVisual(e){if(this.allowedCockpitActions&&!this.allowedCockpitActions.has(e))return;let t=this.cockpitButtons.find(n=>n.spec.actionType===e);t&&(t.pressAnim=1)}getCenterAimedItem(e,t,n=2.65,s=null){let r=e?.players?.find(u=>u.id===t);if(!r||r.piloting||r.overboard||r.held||r.zone!=="cabin")return null;let o=s?s instanceof Set?s:new Set(s):null,a={x:r.x,y:r.y+(r.crouching?1.05:1.56),z:r.z},c=ar(r.yaw,r.pitch),l=[];for(let u of e.items||[])u.owner===null&&(o&&!o.has(u.id)||l.push({id:u.id,item:u,x:u.x,y:u.y+.08,z:u.z,radius:.21}));let h=lr(a,c,l,{maxReach:n,maxAngleRad:.24});return h?h.item:null}getCenterAimedCockpitButton(e,t){let n=e?.players?.find(h=>h.id===t);if(!n||!n.piloting||n.overboard)return this._hoveredCockpitButtonId=null,null;let s=ed(this.allowedCockpitActions),r={x:-.42,y:1.48,z:-6.12},o=Math.max(-.58,Math.min(.58,n.yaw*.55)),a=Math.max(-.88,Math.min(.45,n.pitch)),c=ar(o,a),l=lr(r,c,s,{maxReach:1.35,maxAngleRad:.2,defaultRadius:.085});return this._hoveredCockpitButtonId=l?l.id:null,l?td(l,e?.flight):null}triggerUseAnim(){this.viewModel.triggerUse()}handleEvents(e){for(let t of e)t.pos&&(t.sound==="slap"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16436245,14,2.8,6):t.sound==="spray"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16317180,22,3.2,1.5):t.sound==="hammer"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,8246268,18,3.4,7.5):t.sound==="boing"||t.sound==="bonk"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16347926,10,2.5,5):t.sound==="click"&&this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,14870768,6,1.4,4))}render(e,t,n,s,r=null){this.timeSec+=s;let o=e.flight;this.sky.applyTheme(e.route?.skyTheme||"sunny",this.hemiLight,this.sunLight),this.sky.update(e,s);let a=this.quality==="low"?1.95:1.48;for(let y of this.cabinLights)o.powerOn?(y.color.setHex(16775149),y.intensity=a):(y.color.setHex(15680580),y.intensity=.65+Math.sin(this.timeSec*8)*.35);let c=o.turbulence>.45||e.hazards.some(y=>y.kind==="hull_breach");for(let y=0;y<this.oxygenMasks.length;y++){let _=this.oxygenMasks[y];_.visible=c,c&&(_.rotation.z=Math.sin(this.timeSec*4.5+y)*.22,_.rotation.x=Math.cos(this.timeSec*3.8+y)*.14)}let l=o.doorOpen?7.05:6.08;this.cabinDoorMesh.position.z+=(l-this.cabinDoorMesh.position.z)*.18,o.roofHatchTorn?this.roofHatchLid.visible=!1:(this.roofHatchLid.visible=!0,this.roofHatchLid.rotation.x=o.roofHatchOpen?-1.35:0);let h=e.hazards.some(y=>y.kind==="antenna_broken");this.roofAntenna.rotation.z=h?1.15:0,e.microwave.state==="cooking"?this.mwDoorMat.emissive.setHex(16347926):e.microwave.state==="ready"?this.mwDoorMat.emissive.setHex(2278750):e.microwave.state==="burned"?this.mwDoorMat.emissive.setHex(15680580):this.mwDoorMat.emissive.setHex(0),qu(this.cockpitScreen,o),Yu(this.annunciatorBar,o,e.hazards),lc(this.speedDial,o.speedKmh),lc(this.altDial,o.altitudeM),this.yokeGroup.rotation.z=wi.degToRad(-o.rollDeg*1.4),this.yokeGroup.rotation.x=wi.degToRad(o.pitchDeg*.8);for(let y of this.cockpitButtons){let{actionType:_,accentHex:T}=y.spec,E=!1;_==="toggle_gear"?E=!!o.gearDown:_==="toggle_flaps"?E=!!o.flapsDown:_==="toggle_autopilot"?E=!!o.autopilot:_==="pa_announce"&&(E=(o.paCooldown||0)<=0);let m=y.spec.id===this._hoveredCockpitButtonId;y.hoverRing.visible=m,y.pressAnim>0&&(y.pressAnim=Math.max(0,y.pressAnim-s*5.5));let w=Math.sin(y.pressAnim*Math.PI)*.016;y.cap.position.y=.026+(m?.006:0)-w,y.capMat.color.setHex(E?T:4674921),y.capMat.emissive.setHex(m?16436245:E?T:988970),y.capMat.emissiveIntensity=m?.95:E?.55:.12}for(let y of this.engineBlades)y.rotation.z+=(4+o.throttle*28)*s;let u=new Set;for(let y of e.passengers){u.add(y.id);let _=this.passengerRigs.get(y.id);if(!_){let T=typeof y.id=="number"?y.id:String(y.id).split("").reduce((E,m)=>E+m.charCodeAt(0),0);_=cc({shirt:y.shirt,skin:y.skin,hair:y.hair,accessory:y.accessory,archetype:y.archetype,colourIndex:T,bulky:y.archetype==="bulk_bro"}),this.scene.add(_.root),this.passengerRigs.set(y.id,_)}Ju(_,y,this.timeSec)}for(let[y,_]of this.passengerRigs.entries())u.has(y)||(this.scene.remove(_.root),Ii(_.root),this.passengerRigs.delete(y));let d=new Map(e.items.map(y=>[y.id,y])),f=new Set,x=null;for(let y of e.players){if(y.id===t){x=y;continue}f.add(y.id);let _=this.crewRigs.get(y.id);if(!_){let T=this.config.layout.crewPalette[y.colour%this.config.layout.crewPalette.length];_=cc({shirt:T.coat,accessory:T.hat,colourIndex:y.colour,isCrew:!0}),this.scene.add(_.root),this.crewRigs.set(y.id,_)}Qu(_,y,y.held?d.get(y.held):null,this.timeSec)}for(let[y,_]of this.crewRigs.entries())f.has(y)||(this.scene.remove(_.root),Ii(_.root),this.crewRigs.delete(y));let b=new Set,p=null;for(let y of e.items){if(y.owner!==null)continue;b.add(y.id);let _=this.itemMeshes.get(y.id);if(!_){if(_=Ci(y.kind,y.color),y.category==="tool"||y.category==="gag"||y.category==="service"){let m=y.category==="tool"?"#facc15":y.category==="gag"?"#f472b6":"#38bdf8",w=oc(y.name,"rgba(15,23,42,0.88)",m);w.position.set(0,.44,0),_.add(w)}this.scene.add(_),this.itemMeshes.set(y.id,_)}let T=y.id===r;T&&(p=y);let E=T?1.15+Math.sin(this.timeSec*8)*.04:1;this._tmpScaleVec.set(E,E,E),_.scale.lerp(this._tmpScaleVec,Math.min(1,s*14)),_.position.set(y.x,y.y+(T?.04:0),y.z),_.rotation.y=Math.sin(this.timeSec*1.4+y.z)*.12}for(let[y,_]of this.itemMeshes.entries())b.has(y)||(this.scene.remove(_),Ii(_),this.itemMeshes.delete(y));if(p){this.targetRing.visible=!0,this.targetRing.position.set(p.x,Math.max(.03,p.y-.11),p.z);let y=1+Math.sin(this.timeSec*9)*.12;this.targetRing.scale.setScalar(y)}else this.targetRing.visible=!1;let g=new Set;for(let y of e.hazards){g.add(y.id);let _=this.hazardMeshes.get(y.id);if(_||(_=this._createHazardMesh(y.kind),this.scene.add(_),this.hazardMeshes.set(y.id,_)),_.position.set(y.x,y.y,y.z),y.kind.includes("fire")){let T=.85+Math.sin(this.timeSec*22+y.x)*.25;_.scale.set(T,T*1.2,T),Math.random()<.35&&this.particles.spawnBurst(y.x,y.y+.35,y.z,16347926,1,1.2,-1.8)}}for(let[y,_]of this.hazardMeshes.entries())g.has(y)||(this.scene.remove(_),Ii(_),this.hazardMeshes.delete(y));let v=new Set;for(let y of e.projectiles){v.add(y.id);let _=this.projectileMeshes.get(y.id);_||(_=y.kind==="cork"?new U(new De(.05,.04,.1,10),new xe({color:14251782})):Ci(y.kind,"#facc15"),this.scene.add(_),this.projectileMeshes.set(y.id,_)),_.position.set(y.x,y.y,y.z),_.rotation.x+=8*s,_.rotation.y+=6*s}for(let[y,_]of this.projectileMeshes.entries())v.has(y)||(this.scene.remove(_),Ii(_),this.projectileMeshes.delete(y));if(x){this.pilotHands.visible=!!x.piloting;let y=e.phase==="rollout"&&o.speedKmh>25?o.bellyLanding?.06:.022:0,_=o.turbulence*.055+y+(x.zone==="roof"&&o.speedKmh>120?.025:0),T=(Math.random()-.5)*_,E=(Math.random()-.5)*_;if(x.overboard)this.camera.position.set(Math.sin(this.timeSec*.4)*9,6.5,14.5+Math.cos(this.timeSec*.4)*2),this.camera.lookAt(0,1.5,0);else if(x.piloting)this.camera.position.set(-.42+T,1.48+E,-6.12),this.camera.rotation.order="YXZ",this.camera.rotation.y=Math.max(-.58,Math.min(.58,x.yaw*.55)),this.camera.rotation.x=Math.max(-.88,Math.min(.45,x.pitch)),this.getCenterAimedCockpitButton(e,t);else{let w=x.y+(x.crouching?1.05:1.56);this.camera.position.set(x.x+T,w+E,x.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=x.yaw,this.camera.rotation.x=x.pitch}let m=x.held?d.get(x.held):null;this.viewModel.update(m,x.moving,n,x.piloting||x.overboard,s,this.timeSec)}this.particles.update(s),this.renderer.render(this.scene,this.camera)}_createHazardMesh(e){let t=new $e;if(e==="cabin_fire"||e==="engine_fire"){let n=new U(new It(.36,.85,8),new lt({color:16347926}));n.position.y=.4;let s=new U(new It(.2,.52,8),new lt({color:16707722}));s.position.y=.3,t.add(n,s)}else if(e==="vomit"){let n=new U(new De(.45,.52,.04,16),new xe({color:8702998,roughness:.25}));t.add(n)}else if(e==="wing_ice"){let n=new xe({color:8246268,roughness:.15,metalness:.2});for(let s of[-.3,0,.32]){let r=new U(new ti(.28,0),n);r.position.set(s,.18,s*.4),t.add(r)}}else if(e==="hull_breach"){let n=new U(new yi(.38,12),new lt({color:132631,side:Xt}));n.rotation.y=Math.PI/2,t.add(n)}else{let n=new U(new ti(.26,0),new lt({color:15680580,wireframe:!0}));t.add(n)}return t}};var ba=class{constructor(e,t){this.canvas=e,this.cb=t||{},this.keys=new Set,this.yaw=0,this.pitch=-.05,this.seq=0,this.locked=!1,this.dragging=!1,this.lastX=0,this.lastY=0,this.throwCharging=!1,this.throwStartMs=0,this.enabled=!1,this.mode="local",this._listeners=[],this._bind()}setMode(e){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",this.mode!=="local"&&(this.throwCharging=!1)}setEnabled(e){this.enabled=!!e,this.enabled||(this.resetAxes(),typeof document<"u"&&document.pointerLockElement===this.canvas&&document.exitPointerLock?.())}resetAxes(){this.keys.clear(),this.dragging=!1,this.throwCharging=!1}getThrowCharge(){if(this.mode!=="local"||!this.throwCharging)return 0;let e=performance.now()-this.throwStartMs;return e<180?0:Math.min(1,(e-180)/820)}_on(e,t,n){!e||typeof e.addEventListener!="function"||(e.addEventListener(t,n),this._listeners.push({target:e,event:t,handler:n}))}dispose(){this.resetAxes();for(let{target:e,event:t,handler:n}of this._listeners)e.removeEventListener?.(t,n);this._listeners=[]}_bind(){this._on(window,"keydown",e=>{this.enabled&&(["Space","ArrowUp","ArrowDown"].includes(e.code)&&e.preventDefault?.(),!e.repeat&&(this.keys.add(e.code),e.code==="KeyE"?this.cb.onInteract?.():e.code==="KeyG"?this.cb.onGive?.():e.code==="KeyQ"||e.code==="KeyX"?this.cb.onDrop?.():e.code==="KeyH"?this.cb.onToggleHelp?.():this.mode==="cloud-flight"?e.code==="KeyP"?this.cb.onAutopilot?.():e.code==="KeyL"&&this.cb.onGear?.():this.mode==="local"&&(e.code==="KeyR"?this.cb.onSlap?.():e.code==="KeyP"?this.cb.onAutopilot?.():e.code==="KeyL"?this.cb.onGear?.():e.code==="KeyF"?this.cb.onFlapsOrHatch?.():e.code==="KeyB"&&this.cb.onBroadcast?.())))}),this._on(window,"keyup",e=>{this.keys.delete(e.code)}),this._on(window,"blur",()=>{this.resetAxes()}),this._on(document,"visibilitychange",()=>{document.hidden&&this.resetAxes()}),this._on(document,"pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)}),this._on(this.canvas,"contextmenu",e=>e.preventDefault?.()),this._on(this.canvas,"mousedown",e=>{if(this.enabled)if(this.cb.onUserGesture?.(),e.button===0)if(this.locked)this.cb.onPrimaryUse?.();else{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY;try{let t=this.canvas.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}else e.button===2&&(this.mode==="cloud-training"||this.mode==="cloud-flight"?this.cb.onDrop?.():(this.throwCharging=!0,this.throwStartMs=performance.now()))}),this._on(window,"mouseup",e=>{if(e.button===0&&(this.dragging=!1),e.button===2&&this.throwCharging){let t=performance.now()-this.throwStartMs,n=this.getThrowCharge();if(this.throwCharging=!1,this.mode!=="local")return;t<180?this.cb.onDrop?.():this.cb.onThrow?.(Math.max(.25,n))}}),this._on(window,"mousemove",e=>{if(this.enabled){if(this.locked)this.yaw-=e.movementX*.0023,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-e.movementY*.0022));else if(this.dragging){let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.yaw-=t*.0045,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-n*.0042))}}})}sampleInput(e){this.seq++;let t=this.keys.has("KeyW")?1:0,n=this.keys.has("KeyS")?1:0,s=this.keys.has("KeyA")?1:0,r=this.keys.has("KeyD")?1:0;if(this.mode==="cloud-training")return{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?1:0,a=this.keys.has("ControlLeft")||this.keys.has("ControlRight")?1:0,c=this.keys.has("Space");if(this.mode==="cloud-flight")return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:!1,pilotBrake:!!(a||c)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let l=this.keys.has("KeyC");return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:c,pilotBrake:!!(a||c)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:l,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1}}};var Sa=class{constructor(){this.ctx=null,this.muted=!1,this.engineOsc=null,this.engineGain=null,this.windGain=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._initAmbience()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=!!e,this.ctx&&this.muted&&(this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.windGain&&this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08))}_initAmbience(){let e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=50;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=145;let n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.engineOsc=e,this.engineGain=n;let s=this.ctx.sampleRate*2,r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),o=r.getChannelData(0);for(let h=0;h<s;h++)o[h]=Math.random()*2-1;let a=this.ctx.createBufferSource();a.buffer=r,a.loop=!0;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=460,c.Q.value=.85;let l=this.ctx.createGain();l.gain.value=0,a.connect(c),c.connect(l),l.connect(this.ctx.destination),a.start(),this.windGain=l}updateAmbience({throttle:e=0,turbulence:t=0,onRoof:n=!1,doorOpen:s=!1,airborne:r=!1}){if(!this.ctx||this.muted)return;let o=this.ctx.currentTime;this.engineOsc.frequency.setTargetAtTime(46+e*56+(r?14:0),o,.14),this.engineGain.gain.setTargetAtTime(.012+e*.04,o,.14);let a=(n?.095:0)+(s&&r?.055:0)+t*.045;this.windGain.gain.setTargetAtTime(Math.min(.14,a),o,.12)}play(e){if(!this.ctx||this.muted||!e)return;let t=this.ctx.currentTime;switch(e){case"chime":case"pa":this._tone(880,t,.15,.08,"sine"),this._tone(659.25,t+.16,.26,.08,"sine");break;case"ding":this._tone(1318.5,t,.35,.09,"sine");break;case"pickup":this._tone(520,t,.06,.07,"triangle"),this._tone(740,t+.05,.08,.07,"triangle");break;case"click":this._tone(620,t,.045,.06,"square");break;case"success":this._tone(523.25,t,.08,.07,"triangle"),this._tone(659.25,t+.08,.08,.07,"triangle"),this._tone(783.99,t+.16,.16,.08,"triangle");break;case"error":this._tone(210,t,.12,.07,"sawtooth"),this._tone(155,t+.11,.16,.07,"sawtooth");break;case"alarm":this._tone(960,t,.11,.06,"square"),this._tone(710,t+.12,.11,.06,"square");break;case"slap":this._noiseBurst(t,.085,1600,.22),this._tone(240,t,.06,.1,"triangle");break;case"tape":this._noiseBurst(t,.18,2400,.12);break;case"spray":this._noiseBurst(t,.28,3200,.12);break;case"hammer":this._tone(420,t,.06,.12,"square"),this._tone(280,t+.07,.09,.1,"triangle");break;case"pop":this._sweep(220,680,t,.07,.14);break;case"boing":this._sweep(260,720,t,.16,.11);break;case"bonk":this._sweep(310,120,t,.11,.14);break;case"megaphone":this._tone(580,t,.12,.1,"sawtooth"),this._tone(780,t+.12,.24,.1,"sawtooth");break;case"whoosh":this._noiseBurst(t,.14,900,.09);break;case"thud":this._sweep(125,34,t,.26,.18);break;default:break}}_tone(e,t,n,s,r="sine"){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(e,t),a.gain.setValueAtTime(s,t),a.gain.exponentialRampToValueAtTime(.001,t+n),o.connect(a),a.connect(this.ctx.destination),o.start(t),o.stop(t+n+.02)}_sweep(e,t,n,s,r){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,n),o.frequency.exponentialRampToValueAtTime(t,n+s),a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(.001,n+s),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+s+.02)}_noiseBurst(e,t,n,s){let r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=Math.random()*2-1;let c=this.ctx.createBufferSource();c.buffer=o;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n;let h=this.ctx.createGain();h.gain.setValueAtTime(s,e),h.gain.exponentialRampToValueAtTime(.001,e+t),c.connect(l),l.connect(h),h.connect(this.ctx.destination),c.start(e)}};var nd="cabin_quality_mode";function hx(){try{return window.localStorage?.getItem(nd)==="low"?"low":"high"}catch{return"high"}}function ux(i){try{window.localStorage?.setItem(nd,i)}catch{}}var Ea=class{constructor(e={}){this.cb=e,this.el={topBar:document.querySelector?.(".top-bar")??null,bottomDock:document.querySelector?.(".bottom-dock")??null,crosshair:document.querySelector?.(".crosshair")??null,quotaText:document.getElementById("quota-text"),netStatus:document.getElementById("net-status"),speed:document.getElementById("m-speed"),alt:document.getElementById("m-alt"),dist:document.getElementById("m-dist"),hull:document.getElementById("m-hull"),fuel:document.getElementById("m-fuel"),ap:document.getElementById("m-ap"),gear:document.getElementById("m-gear"),trRoom:document.getElementById("tr-room"),trOnline:document.getElementById("tr-online"),trRtt:document.getElementById("tr-rtt"),trTransfers:document.getElementById("tr-transfers"),sidePanelTitle:document.getElementById("side-panel-title"),taskList:document.getElementById("task-list"),warningBanner:document.getElementById("warning-banner"),prompt:document.getElementById("interaction-prompt"),toast:document.getElementById("toast"),heldItem:document.getElementById("held-item"),throwBar:document.getElementById("throw-bar"),throwFill:document.getElementById("throw-fill"),briefingOverlay:document.getElementById("briefing-overlay"),briefingSub:document.getElementById("briefing-sub"),routeGrid:document.getElementById("route-grid"),aiToggle:document.getElementById("ai-toggle"),debriefOverlay:document.getElementById("debrief-overlay"),receiptBox:document.getElementById("receipt-box"),continueBtn:document.getElementById("continue-btn"),helpOverlay:document.getElementById("help-overlay"),helpTitle:document.getElementById("help-title"),helpLocalBody:document.getElementById("help-local-body"),helpTrainingBody:document.getElementById("help-training-body"),helpCloudFlightBody:document.getElementById("help-cloud-flight-body"),qualityBtn:document.getElementById("quality-btn"),muteBtn:document.getElementById("mute-btn"),helpBtn:document.getElementById("help-btn"),closeHelpBtn:document.getElementById("close-help-btn")},this.mode="local",this.roomCode="",this.isHost=!1,this.isOnline=!0,this.netStatusLabel="",this.lastLatencyMs=null,this.toastTimer=null,this.lastPhase=null,this.lastRouteKey="",this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.muted=!1,this.quality=hx(),this._layoutObserver=null,this._onWindowResize=()=>this._syncHudLayoutOffsets(),this.el.continueBtn?.addEventListener("click",()=>{this.mode==="cloud-flight"?this.isHost&&this.isOnline&&this.cb.onRestartFlight?.():this.cb.onContinueDebrief?.()}),this.el.muteBtn?.addEventListener("click",()=>{this.muted=!this.muted,this.el.muteBtn&&(this.el.muteBtn.textContent=this.muted?"\u{1F507} \u9759\u97F3":"\u{1F50A} \u97F3\u6548"),this.cb.onMuteToggle?.(this.muted)}),this.el.qualityBtn?.addEventListener("click",()=>{this.setQuality(this.quality==="low"?"high":"low")}),this.el.helpBtn?.addEventListener("click",()=>this.toggleHelp()),this.el.closeHelpBtn?.addEventListener("click",()=>this.toggleHelp(!1)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver=="function"&&(this._layoutObserver=new ResizeObserver(()=>this._syncHudLayoutOffsets()),this.el.topBar&&this._layoutObserver.observe(this.el.topBar),this.el.bottomDock&&this._layoutObserver.observe(this.el.bottomDock)),this._syncQualityUi(),this.setMode("local")}_syncHudLayoutOffsets(){let e=document?.documentElement?.style;if(!e||typeof e.setProperty!="function")return;let t=this.el.topBar?.getBoundingClientRect?.();t&&Number.isFinite(t.bottom)&&t.height>0&&e.setProperty("--hud-top-offset",`${Math.ceil(t.bottom+8)}px`);let n=this.el.bottomDock?.getBoundingClientRect?.();n&&Number.isFinite(n.height)&&n.height>0&&e.setProperty("--hud-bottom-offset",`${Math.ceil(n.height+24)}px`)}dispose(){this.toastTimer&&(clearTimeout(this.toastTimer),this.toastTimer=null),this._layoutObserver&&(this._layoutObserver.disconnect(),this._layoutObserver=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._onWindowResize)}setMode(e,t={}){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",t.roomCode&&(this.roomCode=String(t.roomCode)),typeof t.isHost=="boolean"&&(this.isHost=t.isHost),this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.lastPhase=null,this.el.continueBtn&&(this.el.continueBtn.disabled=!1),document.body&&(document.body.dataset.hudMode=this.mode);let n=this.mode==="cloud-training",s=this.mode==="cloud-flight",r=n||s;this.el.briefingOverlay&&r&&this.el.briefingOverlay.classList.add("hidden"),this.el.debriefOverlay&&n&&this.el.debriefOverlay.classList.add("hidden"),this.el.throwBar&&r&&this.el.throwBar.classList.add("hidden"),this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent=n?"\u{1F465} \u5728\u7EBF\u673A\u7EC4\u4E0E\u4EA4\u4E92\u6307\u5F15":s?"\u2708\uFE0F \u77ED\u9014\u822A\u73ED\u76EE\u6807\u4E0E\u673A\u7EC4":"\u{1F4CB} \u5BA2\u8231\u5B9E\u65F6\u7A81\u53D1\u6E05\u5355"),this.el.helpTitle&&(this.el.helpTitle.textContent=n?"\u{1F4D6} \u4E91\u7AEF\u8BAD\u7EC3\u64CD\u4F5C\u8BF4\u660E (V1)":s?"\u{1F4D6} \u4E91\u7AEF\u77ED\u9014\u822A\u73ED\u8BF4\u660E (V2)":"\u{1F4D6} \u673A\u7EC4\u64CD\u4F5C\u4E0E\u5F69\u86CB\u624B\u518C"),this.el.helpLocalBody?.classList.toggle("hidden",r),this.el.helpTrainingBody?.classList.toggle("hidden",!n),this.el.helpCloudFlightBody?.classList.toggle("hidden",!s),r&&(this.isOnline=!1,this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.quotaText&&(this.el.quotaText.textContent=s?this.roomCode?`\u4E91\u7AEF\u77ED\u9014\u822A\u73ED V2 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u77ED\u9014\u822A\u73ED \xB7 V2":this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231")),this._syncHudLayoutOffsets()}setQuality(e){this.quality=e==="low"?"low":"high",ux(this.quality),this._syncQualityUi(),this.cb.onQualityToggle?.(this.quality),window.dispatchEvent(new CustomEvent("cabin:quality",{detail:{level:this.quality}}))}_syncQualityUi(){if(!this.el.qualityBtn)return;let e=this.quality==="low";this.el.qualityBtn.textContent=e?"\u26A1 \u4F4E\u753B\u8D28":"\u2728 \u6807\u51C6\u753B\u8D28",this.el.qualityBtn.classList.toggle("active",e),this.el.qualityBtn.title=e?"\u5F53\u524D\u4E3A\u4F4E\u753B\u8D28\uFF08\u5DF2\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\u4EE5\u4FDD\u969C\u6D41\u7545\u5EA6\uFF09\uFF0C\u70B9\u51FB\u5207\u6362\u56DE\u6807\u51C6\u753B\u8D28":"\u70B9\u51FB\u5207\u6362\u5230\u4F4E\u753B\u8D28\uFF08\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\uFF0C\u63D0\u5347\u4F4E\u914D\u8BBE\u5907\u5E27\u7387\uFF09"}toggleHelp(e=null){if(!this.el.helpOverlay)return;let t=e!==null?e:this.el.helpOverlay.classList.contains("hidden");this.el.helpOverlay.classList.toggle("hidden",!t)}setNetStatus(e){if(e){if(this.isOnline=!!e.connected,this.netStatusLabel=e.label||"",this.lastLatencyMs=typeof e.latencyMs=="number"?e.latencyMs:null,this.el.netStatus){let t=this.lastLatencyMs!==null?` (${this.lastLatencyMs}ms)`:"";this.el.netStatus.textContent=`${this.netStatusLabel}${t}`}(this.mode==="cloud-training"||this.mode==="cloud-flight")&&(this.mode==="cloud-training"&&this.el.trRtt&&(this.isOnline?this.lastLatencyMs===null?(this.el.trRtt.textContent="\u6D4B\u91CF\u4E2D\u2026",this.el.trRtt.className="warn"):(this.el.trRtt.textContent=`${this.lastLatencyMs} ms`,this.el.trRtt.className=this.lastLatencyMs>180?"danger":this.lastLatencyMs>90?"warn":"ok"):(this.el.trRtt.textContent="\u5DF2\u65AD\u5F00",this.el.trRtt.className="danger")),this.isOnline||(this.el.prompt?.classList.add("hidden"),this.el.warningBanner&&(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))))}}showActionResult(e){if(!e||!e.message)return;if((this.mode==="cloud-training"||this.mode==="cloud-flight")&&!this.isOnline){this.showToast("\u5F53\u524D\u5DF2\u79BB\u7EBF\uFF0C\u64CD\u4F5C\u672A\u9001\u8FBE\u670D\u52A1\u7AEF","err");return}let t=!!e.ok,n=t?"\u2705 ":"\u26A0 ";this.showToast(`${n}${e.message}`,t?"ok":"err")}showToast(e,t="info"){!e||!this.el.toast||(this.el.toast.textContent=e,this.el.toast.classList.remove("hidden","ok","err"),t==="ok"?this.el.toast.classList.add("ok"):t==="err"&&this.el.toast.classList.add("err"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.el.toast?.classList.add("hidden"),3200))}update(e,t,n,s){if(!e)return;let r=this.mode==="cloud-training"||this.mode==="cloud-flight",o=!!(n&&n.type&&n.type!=="hint"&&(!r||this.isOnline)&&e.phase!=="briefing"&&e.phase!=="debrief");if(this.el.crosshair?.classList?.toggle("locked",o),this.mode==="cloud-training"){this._updateCloudTraining(e,t,n);return}if(this.mode==="cloud-flight"){this._updateCloudFlight(e,t,n);return}this._updateLocal(e,t,n,s)}_formatPauseReason(e){return{pilot_unresponsive:"\u9A7E\u9A76\u8F93\u5165\u4E2D\u65AD\uFF0C\u822A\u73ED\u5DF2\u6682\u505C\uFF1B\u56DE\u5230\u753B\u9762\u6062\u590D\u64CD\u63A7",pilot_disconnected:"\u9A7E\u9A76\u5458\u5DF2\u65AD\u7EBF\uFF0810s \u5BBD\u9650\u671F\u5185\u4FDD\u7559\u5E2D\u4F4D\uFF0C\u7B49\u5F85\u91CD\u8FDE\u6216\u63A5\u7BA1\uFF09",awaiting_pilot:"\u5DF2\u8FDB\u5165 4km \u8FDB\u8FD1\u63A5\u7BA1\u70B9\uFF0C\u9A7E\u9A76\u5E2D\u4E3A\u7A7A\uFF08\u8BF7\u5C3D\u5FEB\u5165\u5EA7\u63A5\u7BA1\uFF09",empty_cabin:"\u5168\u5458\u79BB\u7EBF\uFF0C\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C"}[e]||(e?String(e):"\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u9A7E\u9A76\u5458\u63A5\u7BA1")}_updateCloudFlight(e,t,n){let s=e.flight||{},r=e.players||[],o=e.items||[],a=r.find(d=>d.id===t),c=r.filter(d=>d.connected!==!1);e.hostId!==void 0&&e.hostId!==null?this.isHost=e.hostId===t:typeof a?.isHost=="boolean"&&(this.isHost=a.isHost);let l=this.lastLatencyMs!==null?` \xB7 ${this.lastLatencyMs}ms`:"";if(this.el.quotaText){let d=this.roomCode?`\u623F\u95F4 ${this.roomCode}`:"\u77ED\u9014\u8054\u673A V2",f=s.paused?" \xB7 \u23F8 \u6682\u505C":"";this.el.quotaText.textContent=`${d} \xB7 ${c.length} \u4EBA\u5728\u7EBF${l}${f}`}if(this.el.speed&&(this.el.speed.textContent=`${Math.round(s.speedKmh||0)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(s.altitudeM||0)} m`),this.el.dist&&(this.el.dist.textContent=Number.isFinite(s.distanceRemainingKm)?`${Number(s.distanceRemainingKm).toFixed(1)} km`:"--"),this.el.hull){let d=Number.isFinite(s.hull)?Math.round(s.hull):null;this.el.hull.textContent=d!==null?`${d}%`:"--",this.el.hull.className=d===null?"":d<45?"danger":d<75?"warn":"ok"}this.el.ap&&(this.el.ap.textContent=s.autopilot?"ON":"OFF",this.el.ap.className=s.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=s.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=s.gearDown?"warn":"ok");let h=a?.held?o.find(d=>d.id===a.held):null;if(this.el.heldItem&&(this.isOnline?a?.piloting?this.el.heldItem.textContent="\u6B63\u5728\u9A7E\u9A76 \xB7 \u4F4E\u5934\u51C6\u661F\u70B9\u6309 GEAR / AUTO \xB7 [Shift/Ctrl] \u6CB9\u95E8\u5239\u8F66 \xB7 \u5DE1\u822A AP \u5F00\u542F\u540E [E] \u79BB\u5EA7":h?this.el.heldItem.textContent=`${h.name}  \xB7  [Q/\u53F3\u952E] \u653E\u4E0B  \xB7  [G] \u9762\u5411\u7A7A\u624B\u961F\u53CB\u9012\u4EA4`:this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u51C6\u661F\u5BF9\u51C6\u7269\u54C1/\u8231\u95E8/\u9A7E\u9A76\u4F4D\u6309 [E]\uFF09":this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09"),this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let d=[];if(!this.isOnline)d.push(`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`);else if(s.paused)d.push(`\u23F8 \u822A\u73ED\u5DF2\u6682\u505C\uFF1A${this._formatPauseReason(s.pauseReason)}`);else if(e.phase==="rollout"){let f=(s.runwayPosM||0)>=(s.brakeZoneStartM||110)&&(s.runwayPosM||0)<=(s.brakeZoneEndM||773),x=Math.max(0,Math.round((s.runwayLengthM||920)-(s.runwayPosM||0)));d.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${f?"\u2705 \u7EFF\u533A\u5185":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934 ${x}m`)}else e.phase==="approach"&&d.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${s.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u653E\u4E0B!"} | \u9AD8\u5EA6 ${Math.round(s.altitudeM||0)}m | \u6A2A\u504F ${Math.round(s.lateralOffsetM||0)}m | W \u538B\u4F4E / S \u62C9\u8D77`);if(this.isOnline&&s.warning){let f={CLOSE_DOOR:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",STALL:"\u5931\u901F\uFF1A\u589E\u52A0\u6CB9\u95E8\u5E76\u63A7\u5236\u59FF\u6001",RETURN_TO_COCKPIT:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",GO_AROUND:"\u5DF2\u590D\u98DE\uFF0C\u8BF7\u91CD\u65B0\u5BF9\u6B63\u8FDB\u8FD1",close_door:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",rotate:"\u901F\u5EA6\u8DB3\u591F\uFF0C\u6309 S \u62AC\u5934\u8D77\u98DE",return_to_cockpit:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",take_over:"\u624B\u52A8\u63A5\u7BA1\u8FDB\u8FD1",gear:"\u6309 L \u653E\u4E0B\u8D77\u843D\u67B6"};d.push(`\u26A0 ${f[s.warning]||s.warning}`)}d.length>0&&e.phase!=="debrief"?(this.el.warningBanner.textContent=d.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderCloudFlightSidePanel(e,c,o,t);let u=e.phase==="debrief";if(this.el.debriefOverlay?.classList.toggle("hidden",!u),u){let d=s.report||null,f=[e.runId??"",this.isHost?"1":"0",this.isOnline?"1":"0",d?.grade??"",d?.outcome??"",d?.servedCount??""].join("|");f!==this.lastDebriefKey&&(this.lastDebriefKey=f,this._renderCloudFlightDebrief(d,s))}else this.lastDebriefKey="";this.lastPhase=e.phase}_renderCloudFlightSidePanel(e,t,n,s){let r=this.el.taskList;if(!r)return;let o=e.flight||{},a=e.microwave||{state:"idle",timer:0},c=e.passengers||[],l=o.servedCount||0,h=o.targetServeCount??0,u=e.capabilities?.meals===!0&&o.serviceEnabled===!0,d=new Map;for(let p of n)d.set(p.id,p.name);let x=[this.isOnline?"1":"0",e.phase||"boarding",o.doorOpen?"1":"0",o.paused?`P:${o.pauseReason||""}`:"R",o.gearDown?"1":"0",`${l}/${h}`,`${a.state}:${Math.ceil(a.timer||0)}`,...c.map(p=>`${p.id}:${p.need?p.need.kind:""}`),...t.map(p=>`${p.id}:${p.piloting?1:0}:${p.held||""}`)].join("|");if(x===this.lastCloudFlightPanelKey)return;this.lastCloudFlightPanelKey=x,r.textContent="";let b=(p,g,v=!1)=>{let y=document.createElement("div");y.className=v?"task-item urgent":"task-item";let _=document.createElement("span");_.textContent=p;let T=document.createElement("strong");T.textContent=g,y.append(_,T),r.appendChild(y)};if(o.paused&&b("\u23F8 \u822A\u73ED\u6682\u505C\u7B49\u5F85\u63A5\u7BA1",o.pauseReason==="pilot_disconnected"?"\u9A7E\u9A76\u5458\u65AD\u7EBF":"\u9A7E\u9A76\u5E2D\u4E3A\u7A7A",!0),e.phase==="boarding"?(b(o.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u51C6\u5907\u8D77\u98DE",!!o.doorOpen),b("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","S \u62AC\u8F6E",!1)):e.phase==="takeoff"?b("\u{1F6EB} \u8DD1\u9053\u6ED1\u8DD1\u722C\u5347","\u8FDB\u5165\u5DE1\u822A",!1):e.phase==="approach"?b("\u{1F6EC} \u5BF9\u51C6\u8DD1\u9053\u8FDB\u8FD1",o.gearDown?"\u8D77\u843D\u67B6\u2705":"\u5FEB\u653E\u8D77\u843D\u67B6!",!o.gearDown):e.phase==="rollout"&&b("\u{1F6D1} \u6309\u4F4F Ctrl/Space \u5239\u8F66","\u505C\u5728\u7EFF\u533A",!0),u){b("\u{1F371} \u6709\u9650\u70ED\u9910\u534F\u4F5C",`${l} / ${h}`,l<h&&e.phase==="cruise"),a.state==="cooking"?b("\u23F1 \u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D",`${Math.max(0,Math.ceil(7-(a.timer||0)))}s`,!1):a.state==="ready"&&b("\u{1F514} \u70ED\u9910\u5DF2\u51FA\u7089","\u5FEB\u53BB\u53D6\u51FA!",!0);for(let p of c)p.need&&b(`\u{1F37D} ${p.seatLabel||p.id} \u70B9\u5355`,p.need.label||"\u70ED\u822A\u7A7A\u9910",!0)}for(let p of t){let g=p.held?d.get(p.held)||String(p.held):null,v=p.id===s?`${p.name} (\u4F60)`:p.name,y=p.piloting?"\u2708\uFE0F \u9A7E\u9A76\u4E2D":g?`\u624B\u6301: ${g}`:"\u7A7A\u624B";b(`\u{1F9D1}\u200D\u2708\uFE0F ${v}`,y,!1)}}_renderCloudFlightDebrief(e,t){let n=this.el.receiptBox;if(!n)return;n.textContent="";let s=document.createElement("h2");if(!e||!e.outcome){s.textContent="\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u7B49\u5F85\u6743\u5A01\u7ED3\u679C",n.appendChild(s);let r=document.createElement("div");r.className="receipt-row";let o=document.createElement("span");o.textContent="\u5C1A\u672A\u6536\u5230\u670D\u52A1\u7AEF\u5B8C\u6574\u7ED3\u7B97\u6570\u636E\uFF08\u4E0D\u9ED8\u8BA4\u5224\u5B9A\u6210\u529F\uFF09",r.appendChild(o),n.appendChild(r)}else{s.textContent=`\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u8BC4\u7EA7 ${e.grade||"--"}`,n.appendChild(s);let r=(g,v,y="")=>{let _=document.createElement("div");_.className=y==="total"?"receipt-row total":"receipt-row";let T=document.createElement("span");T.textContent=g;let E=document.createElement("span");E.textContent=v,(y==="pos"||y==="neg")&&(E.className=y),_.append(T,E),n.appendChild(_)},o={runway:"\u5B89\u5168\u505C\u7A33",overrun:"\u51B2\u51FA\u8DD1\u9053",crash:"\u5760\u673A\u8FEB\u964D",water:"\u6D77\u4E0A\u8FEB\u964D",timeout:"\u8D85\u51FA\u6709\u6548\u98DE\u884C\u65F6\u9650",missed_approach:"\u8D85\u8FC7\u590D\u98DE\u6B21\u6570\u4E0A\u9650"},a=e.outcome==="runway",l=Number.isFinite(e.elapsedSec)||Number.isFinite(t?.elapsedSec)?Math.max(0,Math.round(e.elapsedSec??t.elapsedSec)):null,h=l!==null?`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`:"--",u=typeof e.bellyLanding=="boolean"?e.bellyLanding?"\u672A\u653E\uFF08\u673A\u8179\u8FEB\u964D\uFF09":"\u6B63\u5E38\u653E\u4E0B":"--",d=typeof e.bellyLanding=="boolean"?e.bellyLanding?"neg":"pos":"",f=Number.isFinite(e.servedCount)?e.servedCount:Number.isFinite(t?.servedCount)?t.servedCount:null,x=Number.isFinite(e.targetServeCount)?e.targetServeCount:Number.isFinite(t?.targetServeCount)?t.targetServeCount:null,b=f!==null&&x!==null?`${f} / ${x}`:"--",p=Number.isFinite(e.hull)?Math.round(e.hull):Number.isFinite(t?.hull)?Math.round(t.hull):null;r("\u7740\u9646\u7ED3\u679C",o[e.outcome]||String(e.outcome),a?"pos":"neg"),r("\u8D77\u843D\u67B6\u72B6\u6001",u,d),e.serviceEnabled===!0&&t?.serviceEnabled===!0&&r("\u70ED\u9910\u534F\u4F5C\u5B8C\u6210",b,f>=x?"pos":""),Number.isFinite(e.runwayPosM)&&r("\u505C\u7A33\u4F4D\u7F6E",`${Math.round(e.runwayPosM)} m`),r("\u5269\u4F59\u8239\u4F53\u8010\u4E45",p!==null?`${p}%`:"--"),r("\u672C\u8D9F\u6709\u6548\u7528\u65F6",h,"total")}this.el.continueBtn&&(this.isOnline?this.isHost?(this.el.continueBtn.disabled=!1,this.el.continueBtn.textContent="\u{1F504} \u518D\u6765\u4E00\u8D9F (\u8FD4\u56DE\u767B\u673A)"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u23F3 \u7B49\u5F85\u623F\u4E3B\u518D\u5F00\u4E00\u8D9F"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u26A0 \u5DF2\u65AD\u5F00\u8FDE\u63A5\uFF08\u8BF7\u5148\u91CD\u8FDE\uFF09"))}_updateCloudTraining(e,t,n){let s=e.players||[],r=e.items||[],o=s.find(l=>l.id===t),a=s.filter(l=>l.connected!==!1);this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.trOnline&&(this.el.trOnline.textContent=`${a.length} \u4EBA`,this.el.trOnline.className=a.length>=2?"ok":"warn"),this.el.trTransfers&&(this.el.trTransfers.textContent=String(e.transfers||0)),this.el.quotaText&&(this.el.quotaText.textContent=this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231");let c=o?.held?r.find(l=>l.id===o.held):null;this.el.heldItem&&(this.isOnline?c?this.el.heldItem.textContent=`${c.name}  \xB7  [Q / \u53F3\u952E] \u653E\u4E0B  \xB7  \u9762\u5411\u7A7A\u624B\u961F\u53CB\u6309 [G] \u9012\u4EA4`:this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\u6309 [E] \u62FF\u53D6\uFF09":this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u79BB\u7EBF\u72B6\u6001\u4E0B\u65E0\u6CD5\u62FF\u53D6\u6216\u9012\u4EA4\uFF09"),this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.debriefOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner&&(this.isOnline?this.el.warningBanner.classList.add("hidden"):(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))),this._renderTrainingSidePanel(a,r,t)}_renderTrainingSidePanel(e,t,n){let s=this.el.taskList;if(!s)return;let r=new Map;for(let l of t)r.set(l.id,l.name);let o=[this.isOnline?"1":"0",String(n??"")];for(let l of e){let h=l.held?r.get(l.held)||String(l.held):"";o.push(`${l.id}:${l.name}:${l.held||""}:${h}`)}let a=o.join("|");if(a===this.lastTrainingPanelKey)return;this.lastTrainingPanelKey=a,s.textContent="";let c=(l,h,u=!1)=>{let d=document.createElement("div");d.className=u?"task-item urgent":"task-item";let f=document.createElement("span");f.textContent=l;let x=document.createElement("strong");x.textContent=h,d.append(f,x),s.appendChild(d)};for(let l of e){let h=l.held?r.get(l.held)||String(l.held):null,u=l.id===n?`${l.name} (\u4F60)`:l.name;c(`\u{1F9D1}\u200D\u2708\uFE0F ${u}`,h?`\u624B\u6301: ${h}`:"\u7A7A\u624B",!1)}e.length===0&&c("\u7B49\u5F85\u673A\u7EC4\u52A0\u5165\u2026","0 \u4EBA",!this.isOnline),c("\u62FF\u53D6\u8DDD\u79BB/\u671D\u5411","\u22641.85m \u4E14\u6B63\u5BF9",!1),c("\u9012\u4EA4\u8DDD\u79BB/\u671D\u5411","\u22641.70m \u4E14\u961F\u53CB\u7A7A\u624B",!1)}_updateLocal(e,t,n,s){let r=e.flight,o=e.players.find(h=>h.id===t);this.el.quotaText&&(this.el.quotaText.textContent=`Day ${e.day} \xB7 \u7B2C ${Math.max(1,e.cycleFlight)}/3 \u8D9F \xB7 \u8D44\u91D1 $${e.bankCash} / \u914D\u989D $${e.quota}`),this.el.speed&&(this.el.speed.textContent=`${Math.round(r.speedKmh)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(r.altitudeM)} m`),this.el.dist&&(this.el.dist.textContent=`${r.distanceRemainingKm.toFixed(1)} km`),this.el.hull&&(this.el.hull.textContent=`${Math.round(r.hull)}%`,this.el.hull.className=r.hull<45?"danger":r.hull<75?"warn":"ok"),this.el.fuel&&(this.el.fuel.textContent=`${Math.round(r.fuel)}%`,this.el.fuel.className=r.fuel<20?"danger":r.fuel<45?"warn":""),this.el.ap&&(this.el.ap.textContent=r.autopilot?"ON":"OFF",this.el.ap.className=r.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=r.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=r.gearDown?"warn":"ok");let a=o?.held?e.items.find(h=>h.id===o.held):null;if(this.el.heldItem&&(this.el.heldItem.textContent=a?`${a.name}  \xB7  [Q / \u53F3\u952E\u77ED\u6309] \u653E\u4E0B  \xB7  [\u53F3\u952E\u957F\u6309] \u629B\u51FA`:"\u53CC\u624B\u7A7A\u7A7A\uFF08\u6309 [E] \u62FE\u53D6 \xB7 \u6309 [R] \u6247\u5DF4\u638C\uFF09"),this.el.throwBar&&this.el.throwFill&&(s>.02?(this.el.throwBar.classList.remove("hidden"),this.el.throwFill.style.width=`${Math.round(s*100)}%`):this.el.throwBar.classList.add("hidden")),this.el.prompt&&(n&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let h=[];if(e.phase==="rollout"){let u=r.runwayPosM>=r.brakeZoneStartM&&r.runwayPosM<=r.brakeZoneEndM,d=Math.max(0,Math.round(r.runwayLengthM-r.runwayPosM));h.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${u?"\u2705 \u5DF2\u8FDB\u5165\u7EFF\u8272\u505C\u673A\u533A":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934\u62A4\u680F ${d}m | \u901F\u5EA6 ${Math.round(r.speedKmh)} km/h`)}else e.phase==="approach"&&h.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${r.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u6309L\u653E\u4E0B!"} | \u895F\u7FFC:${r.flapsDown?"\u2705\u5DF2\u653E":"\u274C\u6309F\u5C55\u5F00"} | \u9AD8\u5EA6 ${Math.round(r.altitudeM)}m | \u504F\u822A ${r.headingOffsetKm.toFixed(1)}km`);r.warning&&h.push(`\u26A0 ${r.warning}`),r.doorOpen&&(e.phase==="takeoff"||e.phase==="cruise"||e.phase==="approach")&&h.push("\u540E\u8231\u95E8\u655E\u5F00\uFF01"),r.roofHatchOpen&&!r.roofHatchTorn&&r.altitudeM>60&&r.speedKmh>270&&h.push(`\u673A\u9876\u8231\u76D6\u5373\u5C06\u88AB\u5439\u98DE (${(3-r.roofHatchOpenSec).toFixed(1)}s)`),r.skyHazard&&h.push(`${r.skyHazard.kind==="BIRDS"?"BIRDS AHEAD":"\u70ED\u6C14\u7403\u78B0\u649E\u9884\u8B66"} ${r.skyHazard.timer.toFixed(1)}s`),h.length>0&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.warningBanner.textContent=h.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderTasks(e);let c=e.phase==="briefing",l=e.phase==="debrief";this.el.briefingOverlay?.classList.toggle("hidden",!c),this.el.debriefOverlay?.classList.toggle("hidden",!l),c&&this._renderRouteBoard(e),l&&this.lastPhase!=="debrief"&&r.report&&this._renderDebriefReceipt(r.report),this.lastPhase=e.phase}_renderTasks(e){let t=this.el.taskList;if(!t)return;t.textContent="";let n=(s,r,o=!1)=>{let a=document.createElement("div");a.className=o?"task-item urgent":"task-item";let c=document.createElement("span");c.textContent=s;let l=document.createElement("strong");l.textContent=r,a.append(c,l),t.appendChild(a)};e.phase==="boarding"&&(n(e.flight.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u5FC5\u5907",e.flight.doorOpen),n("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","220km/h S\u62AC\u8F6E",!1));for(let s of e.hazards||[])n(`\u{1F525} ${s.label}`,s.zone==="roof"?"\u4E0A\u673A\u9876!":s.toolLabel,!0);e.microwave?.state==="ready"&&n("\u{1F371} \u5FAE\u6CE2\u7089\u70ED\u9910\u51FA\u7089","\u5FEB\u53D6\u51FA\u9632\u8D77\u706B!",!0);for(let s of e.passengers||[])s.lost||(s.stolenCash>0?n(`\u{1F4B0} ${s.seatLabel} \u5077\u94B1 $${s.stolenCash}`,"\u6309 R \u6247\u5DF4\u638C",!0):s.need?n(`${s.need.icon} ${s.seatLabel} ${s.need.label}`,`${Math.ceil(s.need.timer)}s`,s.need.timer<12):!s.buckled&&!s.taped&&e.flight.turbulence>.25&&n(`\u{1F513} ${s.seatLabel} \u6CA1\u7CFB\u5B89\u5168\u5E26`,"\u5FEB\u6263\u7D27",!0));t.children.length===0&&n("\u2728 \u5BA2\u8231\u6682\u65F6\u592A\u5E73","\u76EF\u7D27\u822A\u7EBF",!1)}_renderRouteBoard(e){if(!this.el.routeGrid||!this.el.briefingSub)return;let t=`${e.day}_${e.cycleFlight}_${e.currentAirport}`;if(this.lastRouteKey!==t){this.lastRouteKey=t,this.el.briefingSub.textContent=`\u5F53\u524D\u505C\u9760\uFF1A${e.currentAirport}  |  \u672C\u5468\u671F\u914D\u989D\uFF1A$${e.bankCash} / $${e.quota}\uFF08\u5269\u4F59 ${3-e.cycleFlight} \u8D9F\uFF09`,this.el.routeGrid.textContent="";for(let n of e.routeChoices||[]){let s=document.createElement("div");s.className="route-card";let r=document.createElement("h3");r.textContent=n.name;let o=document.createElement("div");o.className="mult",o.textContent=`\u7968\u4EF7\u500D\u7387 x${n.baseMultiplier.toFixed(2)}`;let a=document.createElement("div");a.className="danger-row",a.textContent=`\u5371\u9669\u7B49\u7EA7\uFF1A${"\u2620\uFE0F".repeat(n.danger)}  \xB7  ${n.weatherLabel}`;let c=document.createElement("div");c.className="meta",c.textContent=`\u822A\u7A0B ${n.distanceKm} km \xB7 \u4E58\u5BA2 ${n.passengers} \u4EBA \xB7 \u9884\u4ED8\u8D27\u8FD0 +$${n.upfrontFreight} \xB7 ${n.runwayNote}`;let l=document.createElement("button");l.className="primary-btn",l.type="button",l.textContent="\u7B7E\u6D3E\u8D77\u98DE \u2197",l.addEventListener("click",()=>{let h=!!this.el.aiToggle?.checked;this.cb.onSelectRoute?.(n.id,h)}),s.append(r,o,a,c,l),this.el.routeGrid.appendChild(s)}}}_renderDebriefReceipt(e){let t=this.el.receiptBox;if(!t)return;t.textContent="";let n=document.createElement("h2");n.textContent=`TRASH JETS \u7ED3\u7B97\u5C0F\u7968 \xB7 ${e.grade}`,t.appendChild(n);let s=(r,o,a="")=>{let c=document.createElement("div");c.className=a==="total"?"receipt-row total":"receipt-row";let l=document.createElement("span");l.textContent=r;let h=document.createElement("span");h.textContent=o,(a==="pos"||a==="neg")&&(h.className=a),c.append(l,h),t.appendChild(c)};s("\u9884\u4ED8\u8D27\u8FD0 (\u5760\u673A\u4E0D\u9000!)",`+$${e.upfrontFreight}`,"pos"),s("\u9001\u8FBE\u8D27\u8FD0\u5C3E\u6B3E",`+$${e.deliveryFreightPaid}`,"pos"),s("\u4E58\u5BA2\u7968\u4EF7\u6536\u5165",`+$${e.faresEarned}`,"pos"),s("\u5BA2\u8231\u670D\u52A1\u4E0E\u7EF4\u4FEE\u5C0F\u8D39",`+$${e.serviceEarned}`,"pos"),s("\u7740\u9646\u8BC4\u7EA7\u5956\u91D1",`+$${e.landingBonus}`,"pos"),s(`\u8239\u4F53\u7EF4\u4FEE (${e.hullDamagePct}% \u635F\u4F24)`,`-$${e.repairCost}`,"neg"),s("\u71C3\u6CB9\u8865\u7ED9\u8D39",`-$${e.fuelCost}`,"neg"),e.fines>0&&s("\u504F\u822A\u7A7A\u7BA1\u7F5A\u6B3E",`-$${e.fines}`,"neg"),e.lawsuits>0&&s(`\u4E58\u5BA2\u5438\u51FA\u8BC9\u8BBC\u8D39 (${e.lostPassengers}\u4EBA)`,`-$${e.lawsuits}`,"neg"),e.netSteal>0&&s("\u9B3C\u795F\u4E58\u5BA2\u672A\u8FFD\u56DE\u5931\u7A83",`-$${e.netSteal}`,"neg"),e.wreckFee>0&&s("\u5760\u673A\u6B8B\u9AB8\u4E0E\u8D54\u507F\u8D39",`-$${e.wreckFee}`,"neg"),e.waterRescue>0&&s("\u6D77\u4E0A\u8FEB\u964D\u6551\u63F4\u8D39",`-$${e.waterRescue}`,"neg"),s("\u672C\u8D9F\u51C0\u6536\u76CA",`${e.netFlightProfit>=0?"+":"-"}$${Math.abs(e.netFlightProfit)}`,"total"),s(`\u516C\u53F8\u8D26\u6237 / \u5468\u671F\u914D\u989D (${e.cycleFlight}/${e.flightsPerCycle})`,`$${e.bankCash} / $${e.quota}`,"total"),this.el.continueBtn&&(e.cycleEnded?this.el.continueBtn.textContent=e.quotaMet?"\u{1F389} \u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F \u2197":"\u{1F4B8} \u672A\u8FBE\u914D\u989D\u7834\u4EA7\uFF01\u91CD\u56DE Day 1 \u21BB":this.el.continueBtn.textContent="\u524D\u5F80\u4E0B\u4E00\u8D9F\u822A\u7EBF\u7B7E\u6D3E \u2197")}};function hc(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s);return r<=t&&(r<.2||(-Math.sin(i.yaw)*n-Math.cos(i.yaw)*s)/r>=.25)}function dx(i,e,t=[]){let n=[i.x,1.56,i.z],s=[e.x-i.x,e.y-1.56,e.z-i.z];for(let r of t){let o=[[r.x-r.width/2,r.x+r.width/2],[0,r.height??(r.z<-6?1.15:1.1)],[r.z-r.depth/2,r.z+r.depth/2]],a=0,c=1;for(let l=0;l<3;l++)if(Math.abs(s[l])<1e-9)(n[l]<o[l][0]||n[l]>o[l][1])&&(c=-1);else{let h=o[l].map(u=>(u-n[l])/s[l]).sort((u,d)=>u-d);a=Math.max(a,h[0]),c=Math.min(c,h[1])}if(a<=c&&c>.02&&a<.98)return!1}return!0}function uc(i,e){let t=i?.players.find(s=>s.id===e);if(!t?.held||t.piloting||i.phase==="debrief")return null;let n=i.players.filter(s=>s.id!==e&&s.connected&&!s.held&&!s.piloting&&hc(t,s,1.7)).sort((s,r)=>Math.hypot(s.x-t.x,s.z-t.z)-Math.hypot(r.x-t.x,r.z-t.z))[0];return n?{type:"give",target:n.id,label:`\u6309 [G] \u9012\u7ED9 ${n.name}`}:null}function id(i,e,t,n){let s=i?.players.find(h=>h.id===e),r=i?.flight;if(!s||!t||i.phase==="debrief")return null;let o=h=>i.capabilities.actions.includes(h);if(s.piloting){let h=n?.getCenterAimedCockpitButton(i,e);return h&&o(h.type)?h:i.phase==="boarding"&&r.speedKmh<1||i.phase==="cruise"&&r.autopilot?{type:"leave_cockpit",label:"\u6309 [E] \u79BB\u5F00\u9A7E\u9A76\u5E2D"}:{type:"hint",label:"Shift \u52A0\u6CB9\u95E8 \xB7 W \u538B\u4F4E / S \u62C9\u8D77 \xB7 P \u81EA\u52A8\u9A7E\u9A76 \xB7 L \u8D77\u843D\u67B6"}}let a=[];for(let[h,u]of[["pilotSeat","enter_cockpit"],["cabinDoor","toggle_door"]]){let d=t.stations[h];!d||!o(u)||u==="enter_cockpit"&&(s.held||r.pilotId!==null)||u==="toggle_door"&&i.phase!=="boarding"||hc(s,d,d.reach)&&dx(s,d,t.colliders)&&a.push({...d,type:u,radius:.3})}if(!s.held)for(let h of i.items)h.owner===null&&hc(s,h,1.85)&&a.push({...h,y:h.y+.08,type:"grab",item:h.id,radius:.21});let c=lr({x:s.x,y:1.56,z:s.z},ar(s.yaw,s.pitch),a,{maxReach:2.65,maxAngleRad:.24});if(!c)return uc(i,e);let l=c.type==="grab"?`\u6309 [E] \u62FF\u8D77 ${c.name}`:c.type==="enter_cockpit"?"\u6309 [E] \u8FDB\u5165\u9A7E\u9A76\u5E2D":`\u6309 [E] ${r.doorOpen?"\u5173\u95ED":"\u6253\u5F00"}\u540E\u767B\u673A\u95E8`;return{type:c.type,...c.type==="grab"?{item:c.item}:{},label:l}}var sd={assets:"\u6B63\u5728\u52A0\u8F7D 3D \u8D44\u6E90\u2026",config:"\u6B63\u5728\u51C6\u5907\u673A\u8231\u914D\u7F6E\u2026",ticket:"\u6B63\u5728\u9A8C\u8BC1\u767B\u673A\u8D44\u683C\u2026",socket:"\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",handshake:"\u6B63\u5728\u540C\u6B65\u540C\u8231\u673A\u7EC4\u2026",scene:"\u6B63\u5728\u5E03\u7F6E 3D \u673A\u8231\u2026",frame:"\u6B63\u5728\u7ED8\u5236\u7B2C\u4E00\u5E27\u2026",ready:"\u673A\u8231\u5DF2\u51C6\u5907\u597D\uFF0C\u53EF\u4EE5\u8FDB\u5165\u3002",failed:"\u51C6\u5907\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4\u3002"};function Pi(i){let e=document.getElementById("cloud-startup");!e||!sd[i]||["ready","failed"].includes(e.dataset.stage)||(e.dataset.stage=i,e.textContent=sd[i],performance.mark(`cabin:startup:${i}`),window.dispatchEvent(new CustomEvent("cabin:startup",{detail:{stage:i,at:Math.round(performance.now())}})))}function dc(i){Pi("failed");let e=document.getElementById("cloud-enter");e&&(e.disabled=!0);let t=document.getElementById("cloud-error-message");t&&(t.textContent=i),document.getElementById("cloud-entry")?.classList.add("hidden"),document.getElementById("cloud-error")?.classList.remove("hidden")}async function fx(){let i=document.getElementById("cabin-config"),e=!!i,t=e?JSON.parse(i.textContent):null;e&&Pi("config");let n=e&&t.protocol===2,s=e?n?"cloud-flight":"cloud-training":"local",r=await wc();e&&Ia(r,t.layout);let o=document.getElementById("scene");o.tabIndex=0;let a=new Sa,c=e?new pr(t,r):new fr(r,"\u673A\u957F \xB7 \u4F60"),l=null,h=null,u=t?.self??1,d=!e,f=!e,x=!0,b=!0,p=performance.now(),g=0,v=p,y=0,_=0,T="",E=document.getElementById("cloud-entry"),m=document.getElementById("cloud-enter"),w=document.getElementById("cloud-error"),C=document.getElementById("cloud-error-message"),R=new Ea({onSelectRoute:(B,oe)=>{a.unlock(),$({type:"start_route",routeId:B,aiCrewEnabled:oe})},onRestartFlight:()=>$({type:"restart_flight"}),onContinueDebrief:()=>$({type:"continue_debrief"}),onMuteToggle:B=>a.setMuted(B)});R.setMode(s,{roomCode:t?.code,isHost:t?.hostId===u});let D=()=>n?c.canSendInput()?id(c.getRenderState(0,P),u,c.layout,l):null:c.getInteractionHint(P),F=()=>{let B=D();B&&B.type!=="hint"&&(!n||B.type!=="give")?$(B):e&&R.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\uFF0C\u518D\u6309 E\uFF1B\u9012\u4EA4\u65F6\u8BF7\u9762\u5411\u7A7A\u624B\u961F\u53CB")},P=new ba(o,{onUserGesture:()=>a.unlock(),onInteract:F,onPrimaryUse:()=>{let B=h?.players.find(re=>re.id===u),oe=h?.items.find(re=>re.id===B?.held);!e&&["cork_blaster","megaphone"].includes(oe?.kind)?$({type:"use_tool"}):F()},onGive:()=>{let B=n?uc(c.getRenderState(0,P),u):D();B?.type==="give"?$(B):R.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u4E00\u540D\u7A7A\u624B\u961F\u53CB\uFF0C\u518D\u6309 G")},onDrop:()=>$({type:"drop"}),onSlap:()=>{e||(l?.triggerSlapAnim(),$({type:"slap"}))},onThrow:B=>{e||$({type:"throw",charge:B})},onAutopilot:()=>{(!e||n)&&$({type:"toggle_autopilot"})},onGear:()=>{(!e||n)&&$({type:"toggle_gear"})},onFlapsOrHatch:()=>{if(e)return;let B=h?.players.find(oe=>oe.id===u);$({type:B?.piloting?"toggle_flaps":"close_roof_hatch"})},onBroadcast:()=>{e||$({type:"pa_announce"})},onToggleHelp:()=>R.toggleHelp()});P.setMode(s);let z=()=>P.setEnabled(d&&f&&h&&!["briefing","debrief"].includes(h.phase));function W(){if(e&&!c.canSendInput())return;let B=h?.players.find(Ue=>Ue.id===u),oe=P.sampleInput(!!B?.piloting);(!P.enabled||document.hidden)&&(P.resetAxes(),Object.assign(oe,{forward:0,strafe:0,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBrake:!1}));let re=c.sendInput(oe);e&&!re&&P.seq--}function $(B){if(!d||!f)return;e&&W();let oe=c.sendAction(B);e&&!oe&&R.showToast("\u6682\u65F6\u65E0\u6CD5\u64CD\u4F5C\uFF0C\u8BF7\u7B49\u5F85\u540C\u6B65\u6216\u91CD\u65B0\u8FDE\u63A5"),e||l?.triggerUseAnim()}c.onStatus(B=>{e&&B.startupStage&&Pi(B.startupStage),d=!!B.connected,R.setNetStatus(B),z(),e&&!d&&(m&&(m.disabled=!0),f&&C&&(C.textContent=B.label,w?.classList.remove("hidden"),document.getElementById("cloud-retry")?.classList.toggle("hidden",!!B.terminal)))}),c.onResult(B=>{R.showActionResult(B),e&&B.ok&&(l?.triggerUseAnim(),["toggle_gear","toggle_autopilot"].includes(B.actionType)&&l?.pressCockpitButtonVisual(B.actionType),(!n||["grab","give","drop"].includes(B.actionType))&&a.play("pickup"))}),c.onState(B=>{let oe=h;if(n&&oe&&(B.runId!==oe.runId||B.players.find(re=>re.id===u)?.piloting!==oe.players.find(re=>re.id===u)?.piloting)){P.resetAxes();let re=B.players.find(Ue=>Ue.id===u);P.yaw=re?.yaw??0,P.pitch=re?.pitch??-.04}h=B,z(),n&&R.update(B,u,D(),0);for(let re of B.events||[])l?.handleEvents([re]),re.sound&&a.play(re.sound),re.toast&&R.showToast(re.toast)}),document.getElementById("cloud-retry")?.addEventListener("click",()=>location.reload()),m?.addEventListener("click",()=>{!d||!l||(f=!0,E.classList.add("hidden"),a.unlock(),z(),o.focus(),o.requestPointerLock?.()?.catch?.(()=>{}))}),window.addEventListener("pagehide",()=>{x=!1,c.disconnect(),P.dispose(),R.dispose(),a.dispose?.()},{once:!0}),window.addEventListener("pageshow",B=>{B.persisted&&location.reload()});let V;try{V=await c.connect()}catch(B){throw C&&(C.textContent=B.message),E?.classList.add("hidden"),w?.classList.remove("hidden"),B}u=V.selfId;let j=h?.players.find(B=>B.id===u);e&&(Ia(r,V.layout),P.seq=j?.ack??0,P.yaw=j?.yaw??0,P.pitch=j?.pitch??-.05),e&&(Pi("scene"),await new Promise(B=>setTimeout(B,0)));try{l=new Ma(o,r),e&&l.setCockpitButtonWhitelist(n?["toggle_gear","toggle_autopilot"]:[])}catch(B){throw c.disconnect(),B}e&&Pi("frame"),z();function q(B){if(!x)return;y++,B-v>=1e3&&(_=Math.round(y*1e3/(B-v)),y=0,v=B);let oe=Math.min(.05,(B-p)/1e3);if(p=B,h){g+=oe,g>=.05&&(g%=.05,W());let re=e?c.getRenderState(oe,P):h,Ue=re.players.find(we=>we.id===u);a.updateAmbience({throttle:re.flight.throttle,turbulence:re.flight.turbulence,onRoof:Ue?.zone==="roof",doorOpen:re.flight.doorOpen,airborne:["cruise","approach"].includes(re.phase)});let K=e?0:P.getThrowCharge(),Y=D();R.update(re,u,Y,K);let te=re.players.filter(we=>we.connected).length,me=document.getElementById("cloud-summary"),ae=`${te} / 6 \u4EBA\u5728\u7EBF \xB7 ${re.transfers} \u6B21\u6210\u529F\u9012\u4EA4 \xB7 ${_||"\u2014"} FPS`;me&&ae!==T&&(me.textContent=ae,T=ae);try{l.render(re,u,K,oe,Y?.type==="grab"?Y.item:null)}catch(we){if(!b||!e)throw we;x=!1,c.disconnect(),dc("3D \u753B\u9762\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u652F\u6301 WebGL \u7684\u6D4F\u89C8\u5668\u3002");return}b&&(b=!1,e&&d&&(Pi("ready"),m&&(m.disabled=!1,m.textContent="\u8FDB\u5165 3D \u673A\u8231")))}requestAnimationFrame(q)}requestAnimationFrame(q)}fx().catch(i=>{console.error("\u673A\u8231\u542F\u52A8\u5931\u8D25:",i.message);let e=document.getElementById("net-status");e&&(e.textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${i.message}`),dc(i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
