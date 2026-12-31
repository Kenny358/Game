var Wn={step:.05,width:3.8,length:15,height:2.65,radius:.23,speed:2.55,roofSpeed:2.05,crouchSpeed:1.25,reach:2.1,giveReach:1.95,slapReach:2.05,seatRows:[-3.7,-1.8,.1,2],seatCols:[-1.48,-.91,.91,1.48],seatCollider:{width:.55,depth:.86},counters:[{id:"counter_left",x:-1.32,z:4.7,width:.86,depth:1.85,height:.92},{id:"counter_right",x:1.32,z:4.7,width:.86,depth:1.85,height:.92}],bulkheadWalls:[{id:"bulkhead_left",x:-1.21,z:-5.35,width:1.38,depth:.24},{id:"bulkhead_right",x:1.21,z:-5.35,width:1.38,depth:.24}],cockpitConsole:{id:"cockpit_console",x:0,z:-6.95,width:3.4,depth:.65},spawns:[[-.32,5.85],[.32,5.85],[-.32,6.45],[.32,6.45],[-.32,5.15],[.32,5.15]],roofBounds:{fuselage:{minX:-1.35,maxX:1.35,minZ:-5.6,maxZ:6.8},wings:{minX:-5.5,maxX:5.5,minZ:-2.15,maxZ:.75},y:2.74},stations:{pilotSeat:{id:"pilot_seat",name:"\u9A7E\u9A76\u4F4D",x:-.42,y:.95,z:-6.15,reach:1.95},cabinDoor:{id:"cabin_door",name:"\u767B\u673A\u8231\u95E8",x:-1.72,y:1.15,z:6.1,reach:2.05},roofHatch:{id:"roof_hatch",name:"\u673A\u9876\u68C0\u4FEE\u68AF",x:0,y:1.65,z:6.65,reach:2.15},microwave:{id:"microwave",name:"\u914D\u9910\u5FAE\u6CE2\u7089",x:1.28,y:1.22,z:5.32,reach:1.95},fuseBox:{id:"fuse_box",name:"\u673A\u5C3E\u914D\u7535\u7BB1",x:-1.68,y:1.32,z:6.72,reach:2.05},register:{id:"register",name:"\u7968\u52A1\u6536\u94F6\u53F0",x:1.26,y:1,z:3.92,reach:1.9}},crewPalette:[{name:"\u673A\u957F\u84DD",coat:"#2563eb",accent:"#facc15",hat:"captain"},{name:"\u4E58\u52A1\u7EA2",coat:"#e11d48",accent:"#fde047",hat:"beret"},{name:"\u7A7A\u7BA1\u7EFF",coat:"#059669",accent:"#fef08a",hat:"headset"},{name:"\u673A\u52A1\u6A59",coat:"#ea580c",accent:"#ffffff",hat:"cap"},{name:"\u7D2B\u7F57\u5170",coat:"#7c3aed",accent:"#f9a8d4",hat:"beret"},{name:"\u6D77\u6E7E\u9752",coat:"#0891b2",accent:"#bef264",hat:"cap"}]};var wl={flightsPerCycle:3,quotas:[1500,3800,6250,9500],startAirport:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",airports:[{id:"flatville",name:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",shortName:"Flatville",runwayNote:"\u8D85\u957F\u5E73\u5766\u519C\u7530\u8DD1\u9053 (920m)",skyTheme:"sunny",baseMultiplier:2.55,danger:1,distanceKm:24,runwayLengthM:920,mountainHeightM:0,turbulenceStrength:.42,hazardRate:.6,weatherLabel:"\u6674\u6717\u5FAE\u98CE",passengers:6,upfrontFreight:240,deliveryFreight:240},{id:"yeehaw",name:"\u725B\u4ED4\u8349\u539F\u673A\u573A (Yeehaw Intl)",shortName:"Yeehaw",runwayNote:"\u5F00\u9614\u5927\u8349\u539F\u5BBD\u8DD1\u9053 (860m)",skyTheme:"sunset",baseMultiplier:3.1,danger:2,distanceKm:29,runwayLengthM:860,mountainHeightM:700,turbulenceStrength:.58,hazardRate:.8,weatherLabel:"\u9635\u98CE\u6A2A\u6D41",passengers:7,upfrontFreight:310,deliveryFreight:310},{id:"dusty_gulch",name:"\u98CE\u6C99\u5CE1\u8C37 (Dusty Gulch)",shortName:"Dusty Gulch",runwayNote:"\u5E72\u71E5\u7EA2\u5CA9\u5CE1\u8C37\u8DD1\u9053 (800m)",skyTheme:"sunset",baseMultiplier:3.35,danger:2,distanceKm:31,runwayLengthM:800,mountainHeightM:1100,turbulenceStrength:.72,hazardRate:.9,weatherLabel:"\u6C99\u5C18\u6C14\u7A74",passengers:7,upfrontFreight:340,deliveryFreight:340},{id:"coconut_strip",name:"\u6930\u6797\u6CE5\u571F\u8DD1\u9053 (Coconut Strip)",shortName:"Coconut",runwayNote:"\u70ED\u5E26\u7FA4\u5C71\u73AF\u7ED5\u77ED\u6CE5\u9053 (740m)",skyTheme:"storm",baseMultiplier:4.05,danger:3,distanceKm:35,runwayLengthM:740,mountainHeightM:1450,turbulenceStrength:.88,hazardRate:1.15,weatherLabel:"\u70ED\u5E26\u96F7\u66B4 + \u98DE\u9E1F",passengers:8,upfrontFreight:420,deliveryFreight:420},{id:"mount_regret",name:"\u6094\u6068\u96EA\u5CF0 (Mount Regret)",shortName:"Mt. Regret",runwayNote:"\u51B0\u96EA\u8986\u76D6\u9AD8\u6D77\u62D4\u6ED1\u9053 (660m \xB7 \u6613\u6253\u6ED1)",skyTheme:"arctic",baseMultiplier:4.65,danger:4,distanceKm:39,runwayLengthM:660,mountainHeightM:1850,turbulenceStrength:.95,hazardRate:1.35,weatherLabel:"\u66B4\u96EA + \u673A\u7FFC\u7ED3\u51B0",passengers:9,upfrontFreight:480,deliveryFreight:480},{id:"fort_forgotten",name:"\u9057\u5FD8\u5E9F\u5821 (Fort Forgotten)",shortName:"Fort Forgotten",runwayNote:"\u5E9F\u5F03\u7834\u635F\u6781\u7AEF\u9669\u9053 (640m)",skyTheme:"night_storm",baseMultiplier:5.45,danger:5,distanceKm:42,runwayLengthM:640,mountainHeightM:2100,turbulenceStrength:1,hazardRate:1.55,weatherLabel:"\u591C\u822A\u96F7\u66B4 + \u5168\u5458\u53D1\u75AF",passengers:10,upfrontFreight:510,deliveryFreight:510}],paLines:["\u5404\u4F4D\u4E58\u5BA2\uFF0C\u8FD9\u91CC\u662F\u673A\u957F\u5E7F\u64AD\uFF1A\u5DE6\u5F15\u64CE\u53EA\u662F\u5728\u70E4\u68C9\u82B1\u7CD6\uFF0C\u8BF7\u52FF\u60CA\u614C\u3002","\u6B22\u8FCE\u4E58\u5750\u5783\u573E\u822A\u7A7A\uFF01\u6211\u4EEC\u7684\u5B89\u5168\u5E26\u662F\u7528\u80F6\u5E26\u548C\u4FE1\u5FF5\u7CFB\u7D27\u7684\u3002","\u524D\u65B9\u9884\u8BA1\u6709\u8F7B\u5FAE\u98A0\u7C38\uFF0C\u6CA1\u7CFB\u5B89\u5168\u5E26\u7684\u4E58\u5BA2\u8BF7\u51C6\u5907\u4F53\u9A8C\u96F6\u91CD\u529B\u3002","\u53CB\u60C5\u63D0\u793A\uFF1A\u8BF7\u4E0D\u8981\u5728 2000 \u7C73\u9AD8\u7A7A\u5C1D\u8BD5\u6253\u5F00\u7D27\u6025\u9003\u751F\u95E8\u900F\u98CE\u3002","\u4ECA\u65E5\u7279\u4F9B\u70ED\u9910\u5DF2\u5728\u5FAE\u6CE2\u7089\u91CC\u65CB\u8F6C\uFF0C\u5E0C\u671B\u4E58\u52A1\u5458\u8BB0\u5F97\u6309\u65F6\u62FF\u51FA\u6765\u3002","\u5982\u679C\u60A8\u770B\u5230\u7A97\u5916\u6709\u4EBA\u5728\u673A\u7FFC\u4E0A\u6325\u9524\u5B50\uFF0C\u90A3\u662F\u6211\u4EEC\u7684\u91D1\u724C\u673A\u52A1\u3002","\u7A7A\u8B66\u63D0\u9192\u5404\u4F4D\uFF1A\u8BF7\u52FF\u5077\u62FF\u6536\u94F6\u53F0\u949E\u7968\uFF0C\u672C\u822A\u73ED\u652F\u6301\u4EBA\u5DE5\u6247\u5DF4\u638C\u8FFD\u503A\u3002","\u597D\u6D88\u606F\uFF0C\u6211\u4EEC\u8FD8\u5728\u822A\u7EBF\u4E0A\uFF01\u574F\u6D88\u606F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u521A\u624D\u53F9\u4E86\u53E3\u6C14\u3002","\u672C\u822A\u73ED\u627F\u8BFA\u51C6\u70B9\u5230\u8FBE\u2014\u2014\u81F3\u4E8E\u964D\u843D\u58F0\u97F3\u5927\u4E0D\u5927\uFF0C\u5168\u770B\u673A\u957F\u5FC3\u60C5\u3002","\u8BF7\u7CFB\u597D\u5B89\u5168\u5E26\u3001\u6536\u8D77\u5C0F\u684C\u677F\uFF0C\u5982\u679C\u770B\u5230\u98DE\u9E1F\u8BF7\u5411\u5B83\u4EEC\u5FAE\u7B11\u3002"]};var Tl={items:[{id:"coffee",kind:"coffee",name:"\u70ED\u5496\u5561",category:"service",infinite:!0,x:1.26,y:.99,z:4.18,color:"#6f4e37"},{id:"soda",kind:"soda",name:"\u51B0\u9547\u6C7D\u6C34",category:"service",infinite:!0,x:1.26,y:.99,z:4.62,color:"#0ea5e9"},{id:"frozen_meal",kind:"frozen_meal",name:"\u51B7\u51BB\u822A\u7A7A\u9910",category:"service",infinite:!0,x:1.26,y:.99,z:5.06,color:"#93c5fd"},{id:"pillow",kind:"pillow",name:"\u4E91\u6735\u62B1\u6795",category:"service",infinite:!0,x:-1.26,y:.99,z:4.02,color:"#f472b6"},{id:"extinguisher",kind:"extinguisher",name:"\u706D\u706B\u5668",category:"tool",infinite:!1,x:-1.26,y:1.04,z:4.46,color:"#dc2626"},{id:"mop",kind:"mop",name:"\u6E05\u6D01\u62D6\u628A",category:"tool",infinite:!1,x:-1.26,y:1.02,z:4.86,color:"#38bdf8"},{id:"ice_hammer",kind:"ice_hammer",name:"\u7834\u51B0\u9524",category:"tool",infinite:!1,x:-1.26,y:1,z:5.2,color:"#f59e0b"},{id:"duct_tape",kind:"duct_tape",name:"\u94F6\u8272\u80F6\u5E26",category:"tool",infinite:!1,x:-1.26,y:.99,z:5.5,color:"#cbd5e1"},{id:"cork_blaster",kind:"cork_blaster",name:"\u8F6F\u6728\u585E\u67AA",category:"gag",infinite:!1,x:1.26,y:1,z:5.52,color:"#f97316"},{id:"megaphone",kind:"megaphone",name:"\u5927\u5587\u53ED",category:"gag",infinite:!1,x:1.26,y:1.02,z:3.84,color:"#eab308"}],serviceNeeds:[{kind:"coffee",label:"\u70ED\u5496\u5561",icon:"\u2615",reward:45,duration:44},{kind:"soda",label:"\u51B0\u9547\u6C7D\u6C34",icon:"\u{1F964}",reward:38,duration:42},{kind:"hot_meal",label:"\u70ED\u822A\u7A7A\u9910",icon:"\u{1F371}",reward:75,duration:52},{kind:"pillow",label:"\u4E91\u6735\u62B1\u6795",icon:"\u{1F6CF}\uFE0F",reward:42,duration:44}],microwave:{cookSeconds:7,burnSeconds:12.5}};var Al={archetypes:[{id:"nervous_flyer",name:"\u80C6\u5C0F\u4E58\u5BA2",baseFare:68,shirt:"#3b82f6",hair:"#451a03",skin:"#ffdbac",accessory:"glasses",note:"\u4E00\u9047\u98A0\u7C38\u5C31\u89E3\u5B89\u5168\u5E26\u5C16\u53EB\u4E71\u8DD1",unbuckleOnTurbulence:.85,wanderChance:.45},{id:"truth_seeker",name:"\u771F\u76F8\u8FFD\u5BFB\u8005",baseFare:82,shirt:"#7c3aed",hair:"#1e293b",skin:"#f1c27d",accessory:"tinfoil",note:"\u603B\u60F3\u5077\u5077\u53BB\u62C9\u7D27\u6025\u8231\u95E8\u9A8C\u8BC1\u5730\u5E73\u8BF4",unbuckleOnTurbulence:.55,wanderChance:.7},{id:"air_marshal",name:"\u4FBF\u8863\u7A7A\u8B66",baseFare:74,shirt:"#1e3a5f",hair:"#0f172a",skin:"#e0ac69",accessory:"shades",note:"\u5E2E\u62BC\u4E71\u8DD1\u4E58\u5BA2\uFF1B\u6EE1\u610F\u5EA6<22%\u4F1A\u53CD\u624B\u902E\u6355\u4F60",unbuckleOnTurbulence:.05,wanderChance:0},{id:"shifty_character",name:"\u9B3C\u795F\u4E58\u5BA2",baseFare:108,shirt:"#374151",hair:"#111827",skin:"#f1c27d",accessory:"fedora",note:"\u8D81\u6CA1\u4EBA\u5077\u5077\u6478\u8D70$20\uFF0C\u6309R\u6247\u5DF4\u638C\u53EF\u6253\u56DE",unbuckleOnTurbulence:.35,wanderChance:.25},{id:"sunburnt_tourist",name:"\u6652\u4F24\u6E38\u5BA2",baseFare:62,shirt:"#ec4899",hair:"#fbbf24",skin:"#fca5a5",accessory:"cap",note:"\u80C3\u5F88\u8106\u5F31\uFF0C\u98A0\u7C38\u65F6\u5BB9\u6613\u5236\u9020\u7EFF\u6CE1\u6C61\u6E0D",unbuckleOnTurbulence:.3,wanderChance:.15},{id:"bulk_bro",name:"\u589E\u808C\u58EE\u6C49",baseFare:88,shirt:"#10b981",hair:"#78350f",skin:"#d99b66",accessory:"headband",note:"\u75AF\u72C2\u60F3\u5403\u70ED\u822A\u7A7A\u9910\uFF0C\u997F\u4E86\u4F1A\u72C2\u8E81",unbuckleOnTurbulence:.25,wanderChance:.2}],rules:{tapeSatisfactionPenalty:8,slapInnocentPenalty:12,airMarshalArrestMood:22,airMarshalPatrolCooldown:16,airMarshalArrestDuration:5,shiftyStealAmount:20,shiftyStealInterval:24,lawsuitPerLostPassenger:180}};var Ch={types:{cabin_fire:{label:"\u5BA2\u8231\u8D77\u706B",zone:"cabin",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.75,reward:70,disablesAutopilot:!1},vomit:{label:"\u6655\u673A\u6C61\u6E0D",zone:"cabin",tool:"mop",toolLabel:"\u6E05\u6D01\u62D6\u628A",hullDps:0,moodDps:.9,reward:40,disablesAutopilot:!1},hull_breach:{label:"\u8237\u7A97\u7834\u6D1E",zone:"cabin",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:.35,suction:!0,reward:80,disablesAutopilot:!1},power_out:{label:"\u5BA2\u8231\u8DF3\u95F8\u65AD\u7535",zone:"cabin",tool:null,toolLabel:"\u7A7A\u624B\u5408\u7535\u95F8",hullDps:0,reward:65,disablesAutopilot:!0},engine_fire:{label:"\u673A\u7FFC\u5F15\u64CE\u8D77\u706B",zone:"roof",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.9,reward:120,disablesAutopilot:!0},wing_ice:{label:"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0",zone:"roof",tool:"ice_hammer",toolLabel:"\u7834\u51B0\u9524",hullDps:.15,reward:100,disablesAutopilot:!0},antenna_broken:{label:"\u673A\u9876\u5929\u7EBF\u6298\u65AD",zone:"roof",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:0,reward:95,disablesAutopilot:!0}},roofHatchTear:{minAltitudeM:60,minSpeedKmh:270,tearSeconds:3},costs:{hullRepairPerPercent:8,crashWreckFee:600,waterRescueFee:480,offCourseFineNear:20,offCourseFineFar:40}};var Kr=null;async function Ih(){if(Kr)return Kr;let i=["A","B","C","D"],e=Wn.seatRows.flatMap((o,a)=>Wn.seatCols.map((l,c)=>({id:`seat_${a+1}${i[c]}`,label:`${a+1}${i[c]}`,x:l,z:o,side:l<0?-1:1,aisleX:l<0?-.45:.45}))),t=[...e.map(o=>({x:o.x,z:o.z,width:Wn.seatCollider.width,depth:Wn.seatCollider.depth})),...Wn.counters,...Wn.bulkheadWalls,Wn.cockpitConsole],n=Object.fromEntries(Tl.items.map(o=>[o.id,o])),s=Object.fromEntries(Al.archetypes.map(o=>[o.id,o])),r=Object.fromEntries(wl.airports.map(o=>[o.id,o]));return Kr={layout:{...Wn,seats:e,colliders:t},routes:{...wl,airportsById:r},items:{...Tl,itemsById:n},passengers:{...Al,archetypesById:s},hazards:Ch},Kr}function Rl(i,e){if(!e)throw new Error("\u7F3A\u5C11\u670D\u52A1\u5668\u673A\u8231\u5E03\u5C40\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");let t=i.layout,n=[...e.seats,...e.counters];return i.layout={...t,...e,stations:{...t.stations,...e.stations},seats:e.seats.map((s,r)=>({...t.seats[r],...s})),bulkheadWalls:e.bulkheadWalls||e.colliders.filter(s=>!n.some(r=>r.x===s.x&&r.z===s.z))},i}function Ph(i=133742){let e=i>>>0;function t(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}return{next:t,range(n,s){return n+t()*(s-n)},int(n,s){return Math.floor(n+t()*(s-n+1))},chance(n){return t()<n},pick(n){return!n||n.length===0?null:n[Math.floor(t()*n.length)]},shuffle(n){let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}}}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e,t){let n=t.fuselage,s=t.wings,r=i>=n.minX&&i<=n.maxX&&e>=n.minZ&&e<=n.maxZ,o=i>=s.minX&&i<=s.maxX&&e>=s.minZ&&e<=s.maxZ;return r||o}function Os(i,e,t,n=[],s=null){let r=t.radius;if(Math.abs(i)>t.width/2-r-.06||Math.abs(e)>t.length/2-r-.16)return!1;for(let o of t.colliders){let a=ht(i,o.x-o.width/2,o.x+o.width/2),l=ht(e,o.z-o.depth/2,o.z+o.depth/2);if((i-a)**2+(e-l)**2<r*r)return!1}for(let o of n)if(o.id!==s&&o.connected&&o.zone==="cabin"&&!o.piloting&&!o.overboard&&(i-o.x)**2+(e-o.z)**2<(r*1.8)**2)return!1;return!0}function Lh(i,e,t,n,s,r){if(i.overboard||i.piloting)return{fellOff:!1};if(i.arrestedTimer>0)return{fellOff:!1};let o=ht(i.forward||0,-1,1),a=ht(i.strafe||0,-1,1),l=Math.max(1,Math.hypot(o,a)),c=i.zone==="roof"?t.roofSpeed:t.speed;i.crouching&&(c=t.crouchSpeed);let h=0;i.zone==="roof"&&n.speedKmh>120&&(h=(Math.sin(r*.09)*.65+Math.cos(r*.04)*.35)*(.45+n.turbulence*.95)*(i.crouching?.25:1));let u=((-Math.sin(i.yaw)*o+Math.cos(i.yaw)*a)*c/l+h)*e,d=(-Math.cos(i.yaw)*o-Math.sin(i.yaw)*a)*c/l*e;if(i.zone==="roof"){let f=i.x+u,m=i.z+d;return Cl(f,m,t.roofBounds)?(i.x=f,i.z=m,i.y=t.roofBounds.y,{fellOff:!1}):i.crouching?(Cl(f,i.z,t.roofBounds)&&(i.x=f),Cl(i.x,m,t.roofBounds)&&(i.z=m),{fellOff:!1}):(i.x=f,i.z=m,{fellOff:!0})}return Os(i.x+u,i.z,t,s,i.id)&&(i.x+=u),Os(i.x,i.z+d,t,s,i.id)&&(i.z+=d),i.y=0,{fellOff:!1}}function oi(i,e,t,n){let s=e-i.x,r=t-i.z,o=Math.hypot(s,r);return o>n?!1:o<.45?!0:(-Math.sin(i.yaw)*s-Math.cos(i.yaw)*r)/o>=.16}function Dh(i,e){let{layout:t}=i.config,n=9.8;for(let s=i.projectiles.length-1;s>=0;s--){let r=i.projectiles[s];r.age+=e,r.vy-=n*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let o=!1;for(let c of i.passengers){if(c.lost)continue;if(Math.hypot(r.x-c.x,r.z-c.z)<.55&&r.y>=.25&&r.y<=1.9){o=!0,r.kind==="cork"?(c.wandering=!1,c.x=c.seatX,c.z=c.seatZ,c.buckled=!0,c.slapStunTimer=1.6,c.expression="panic",i.emitEvent("boing",`\u8F6F\u6728\u585E\u7CBE\u51C6\u547D\u4E2D ${c.seatLabel} ${c.name}\uFF01\u77AC\u95F4\u8001\u5B9E\u5750\u597D\uFF01`,{x:c.x,y:1.3,z:c.z})):(c.slapStunTimer=1.2,c.expression="panic",c.mood=ht(c.mood-6,0,100),i.emitEvent("bonk",`${c.seatLabel} \u88AB\u98DE\u6765\u7684\u7269\u54C1\u7838\u5230\uFF1A\u201C\u54CE\u54DF\uFF01\u201D`,{x:c.x,y:1.3,z:c.z}));break}}if(!o&&r.itemId){for(let c of i.players.values())if(!(c.id===r.ownerId||c.held||c.piloting||c.overboard||c.zone!==r.zone)&&Math.hypot(r.x-c.x,r.z-c.z)<.65&&r.y>=.4&&r.y<=1.8){let h=i.items.get(r.itemId);h&&(h.owner=c.id,c.held=h.id,i.transfers++,i.emitEvent("success",`${c.name} \u7A7A\u4E2D\u7A33\u7A33\u63A5\u4F4F\u4E86 ${h.name}\uFF01`)),o=!0,r.caught=!0;break}}let a=r.zone==="roof"?t.roofBounds.y+.08:.12,l=Math.abs(r.x)>t.width/2-.15||Math.abs(r.z)>t.length/2-.2;if(o||r.y<=a||l||r.age>3.5){if(r.itemId&&!r.caught){let c=i.items.get(r.itemId);if(c)if(c.category==="service")i.items.delete(c.id);else{let h=!l&&r.zone==="cabin"&&Os(r.x,r.z,t);c.owner=null,c.x=h?r.x:c.homeX,c.y=h?a:c.homeY,c.z=h?r.z:c.homeZ}}i.projectiles.splice(s,1)}}}function Il(i,e,t,n){let s=i.runwayLengthM||840;return{day:e,cycleFlight:t,originAirport:n,destAirport:i.name,routeId:i.id,doorOpen:!0,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,engineHeat:0,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,offCourseSec:0,distanceRemainingKm:i.distanceKm,totalDistanceKm:i.distanceKm,runwayLengthM:s,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:Math.round(s*.84),bellyLanding:!1,touchdownSpeedKmh:0,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!0,seatbeltSign:!0,powerOn:!0,turbulence:0,turbulenceTimer:0,skyHazard:null,warning:null,warningTimer:0,paCooldown:0,lastPaText:"",upfrontFreight:i.upfrontFreight,deliveryFreight:i.deliveryFreight,serviceEarned:0,fines:0,stolenCash:0,recoveredCash:0,lawsuits:0,lostPassengers:0,servedCount:0,buckledCount:0,repairedCount:0,slapCount:0,elapsedSec:0,report:null}}function Nh(i){let e=i.flight;return e.powerOn?i.hazards.some(t=>t.kind==="antenna_broken")?"\u673A\u9876\u5929\u7EBF\u6298\u65AD\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5931\u6548\uFF01":i.hazards.some(t=>t.kind==="engine_fire")?"\u5F15\u64CE\u8D77\u706B\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5F3A\u5236\u65AD\u5F00\uFF01":i.hazards.some(t=>t.kind==="wing_ice")?"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.turbulence>.86||e.altitudeM>150&&e.speedKmh<155?"\u5F3A\u6C14\u6D41\u6216\u4F4E\u901F\u5931\u901F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":Math.abs(e.rollDeg)>40||Math.abs(e.headingOffsetKm)>4.6?"\u5761\u5EA6\u8FC7\u5927\u6216\u4E25\u91CD\u504F\u822A\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.distanceRemainingKm<=9?"\u8DDD\u79BB\u8DD1\u9053\u4E0D\u8DB3 9km\uFF0C\u8BF7\u624B\u52A8\u8FDB\u8FD1\u964D\u843D\uFF01":null:"\u5168\u8231\u65AD\u7535\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5DF2\u65AD\u5F00\uFF01"}function Fh(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5148\u5165\u5EA7\u9A7E\u9A76\u4F4D"};if(i.phase==="rollout")return{ok:!1,message:"\u5DF2\u5728\u8DD1\u9053\u6ED1\u884C\uFF0C\u8BF7\u6309 Ctrl/Space \u5239\u8F66\uFF01"};if(t.autopilot)return t.autopilot=!1,i.emitEvent("chime","\u5DF2\u5207\u56DE\u624B\u52A8\u9A7E\u9A76"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 OFF"};if(i.phase==="boarding"||t.altitudeM<220)return{ok:!1,message:"\u9700\u722C\u5347\u81F3 220m \u4EE5\u4E0A\u624D\u80FD\u5F00\u542F\u81EA\u52A8\u9A7E\u9A76"};let n=Nh(i);return n?{ok:!1,message:n}:(t.autopilot=!0,i.emitEvent("chime","\u81EA\u52A8\u9A7E\u9A76\u5DF2\u5F00\u542F\uFF01\u73B0\u5728\u53EF\u79BB\u5EA7\u53BB\u7167\u987E\u5BA2\u8231"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 ON"})}function Uh(i,e){return e.piloting?i.phase==="rollout"||i.phase==="boarding"?{ok:!1,message:"\u5730\u9762\u6ED1\u884C\u65F6\u65E0\u6CD5\u6536\u653E\u8D77\u843D\u67B6"}:(i.flight.gearDown=!i.flight.gearDown,i.emitEvent("click",i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B (GEAR DOWN)":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77 (GEAR UP)"),{ok:!0,message:i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u8D77\u843D\u67B6"}}function Oh(i,e){return e.piloting?(i.flight.flapsDown=!i.flight.flapsDown,i.emitEvent("click",i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00 (FLAPS ON)":"\u895F\u7FFC\u5DF2\u6536\u56DE (FLAPS OFF)"),{ok:!0,message:i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00":"\u895F\u7FFC\u5DF2\u6536\u56DE"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u895F\u7FFC"}}function Bh(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u6309 B \u53D1\u8D77\u673A\u957F\u5E7F\u64AD"};if(t.paCooldown>0)return{ok:!1,message:`\u673A\u957F\u5E7F\u64AD\u51B7\u5374\u4E2D (${Math.ceil(t.paCooldown)}s)`};let n=i.rng.pick(i.config.routes.paLines);t.paCooldown=20,t.lastPaText=n;for(let s of i.passengers)s.lost||(s.mood=ht(s.mood+4,0,100));return i.emitEvent("pa",`\u{1F4E2} \u673A\u957F\u5E7F\u64AD\uFF1A${n}`),{ok:!0,message:"\u5DF2\u5E7F\u64AD\u5168\u8231 (+4 \u6EE1\u610F\u5EA6)"}}function kh(i,e){let t=i.flight,n=i.route,s=i.config.hazards.costs;t.elapsedSec+=e,t.paCooldown>0&&(t.paCooldown=Math.max(0,t.paCooldown-e)),t.warningTimer>0&&(t.warningTimer-=e,t.warningTimer<=0&&(t.warning=null));let r=Array.from(i.players.values()).find(u=>u.piloting),o=i.hazards.some(u=>u.kind==="engine_fire"),a=i.hazards.some(u=>u.kind==="wing_ice");if(i.phase==="rollout"){t.altitudeM=0,t.verticalSpeedMps=0,t.pitchDeg+=(0-t.pitchDeg)*5*e,t.rollDeg+=(0-t.rollDeg)*6*e,t.autopilot=!1;let u=!!(r&&(r.pilotThrottle<0||r.pilotBrake));t.braking=u,r&&r.pilotThrottle>0?t.throttle=ht(t.throttle+r.pilotThrottle*.6*e,0,1):u?t.throttle=Math.max(0,t.throttle-1.8*e):t.throttle=Math.max(0,t.throttle-.5*e),r&&(t.headingOffsetKm=ht(t.headingOffsetKm+(r.pilotRoll||0)*.16*e,-3.5,3.5));let d=n.skyTheme==="arctic",f=u?d?36:62:11,m=t.bellyLanding?24:0,y=t.throttle*55-f-m;if(t.speedKmh=Math.max(0,t.speedKmh+y*e),t.runwayPosM+=t.speedKmh/3.6*e,t.distanceRemainingKm=Math.max(0,(t.runwayLengthM-t.runwayPosM)/1e3),t.bellyLanding&&t.speedKmh>30&&i.tick%10===0&&(t.hull=Math.max(0,t.hull-2)),Math.abs(t.headingOffsetKm)>1.85&&t.speedKmh>40){t.hull=Math.max(0,t.hull-35),xn(i,"crash");return}if(t.runwayPosM>=t.runwayLengthM){t.speedKmh>22?(t.hull=Math.max(0,t.hull-55),xn(i,"overrun")):xn(i,"runway");return}if(t.speedKmh<=3.5){xn(i,"runway");return}return}if(t.braking=!1,r){if(t.throttle=ht(t.throttle+(r.pilotThrottle||0)*.55*e,0,1),t.boost=!!(r.pilotBoost&&t.throttle>.85&&t.fuel>2&&i.phase!=="approach"),!t.autopilot){let u=(r.pilotPitch||0)*15,d=(r.pilotRoll||0)*28;t.pitchDeg+=(u-t.pitchDeg)*3.8*e,t.rollDeg+=(d-t.rollDeg)*4.2*e}}else t.boost=!1,t.autopilot||(t.rollDeg*=1-1.2*e);if(t.autopilot){let u=Nh(i);if(u)t.autopilot=!1,t.warning="AP_OFF",t.warningTimer=4,i.emitEvent("alarm",u);else{let f=Math.max(1500,(n.mountainHeightM||0)+450)-t.altitudeM;t.pitchDeg+=(ht(f*.025,-8,8)-t.pitchDeg)*2.5*e;let m=ht(-t.headingOffsetKm*10,-14,14);t.rollDeg+=(m-t.rollDeg)*2.4*e,t.throttle=ht(t.throttle+(.72-t.throttle)*e,0,1)}}t.boost?(t.engineHeat+=18*e,t.engineHeat>=100&&!o&&(t.engineHeat=0,i.spawnSpecificHazard("engine_fire"))):t.engineHeat=Math.max(0,t.engineHeat-10*e);let l=(t.gearDown?.14:0)+(t.flapsDown?.11:0)+(a?.22:0)+(o?.24:0),c=t.fuel>0?t.throttle*(t.boost?550:440):0,h=Math.max(0,c*(1-l)-t.pitchDeg*3.5);if(t.speedKmh+=(h-t.speedKmh)*.85*e,i.phase==="boarding"&&t.throttle>.22&&(i.phase="takeoff",t.doorOpen?(t.warning="DOOR_OPEN",t.warningTimer=4,i.emitEvent("alarm","\u8B66\u544A\uFF1A\u540E\u767B\u673A\u8231\u95E8\u6CA1\u5173\u5C31\u5F00\u59CB\u6ED1\u8DD1\u4E86\uFF01")):i.emitEvent("chime","\u8DD1\u9053\u52A0\u901F\u4E2D\uFF01\u8FBE\u5230 220 km/h \u540E\u6309 S \u62C9\u8D77\u673A\u5934\u8D77\u98DE\uFF01")),i.phase==="takeoff"&&(t.speedKmh>=210&&t.pitchDeg>2.2?(t.verticalSpeedMps=Math.max(12,t.pitchDeg*8.5),t.altitudeM+=t.verticalSpeedMps*e):t.verticalSpeedMps=0,t.altitudeM>=180&&(i.phase="cruise",i.emitEvent("chime","\u8D77\u98DE\u6210\u529F\uFF01\u6309 L \u6536\u8D77\u843D\u67B6\u3001F \u6536\u895F\u7FFC\u3001P \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76\u53BB\u7167\u987E\u5BA2\u8231\uFF01"))),i.phase==="cruise"||i.phase==="approach"){let u=t.flapsDown?132:158,d=t.speedKmh<u?26:0;d>0&&t.altitudeM>30&&(t.warning="STALL",t.warningTimer=1);let f=t.pitchDeg*9.8-(a?12:0)-d;t.verticalSpeedMps=f,t.altitudeM=ht(t.altitudeM+f*e,0,4200);let m=t.speedKmh/3600*1.45;t.distanceRemainingKm=Math.max(0,t.distanceRemainingKm-m*e);let y=t.turbulence*Math.sin(i.tick*.045)*.14;t.headingOffsetKm=ht(t.headingOffsetKm+(t.rollDeg*.011+y)*e,-7.2,7.2);let p=(.035+t.throttle*.11)*(t.boost?6:1);t.fuel=Math.max(0,t.fuel-p*e);let x=Math.abs(t.headingOffsetKm),v=t.headingOffsetKm>0&&t.rollDeg<-4||t.headingOffsetKm<0&&t.rollDeg>4;if(x>2.2&&!v){if(t.offCourseSec+=e,t.offCourseSec>=12){t.offCourseSec=0;let _=x>5?s.offCourseFineFar:s.offCourseFineNear;t.fines+=_,t.warning="OFF_COURSE",t.warningTimer=3,i.emitEvent("alarm",`\u504F\u79BB NAV \u822A\u7EBF\uFF01\u7A7A\u7BA1\u7F5A\u6B3E -$${_}`)}}else t.offCourseSec=Math.max(0,t.offCourseSec-e*2);if(n.mountainHeightM>0&&t.distanceRemainingKm<n.distanceKm*.78&&t.distanceRemainingKm>n.distanceKm*.32&&t.altitudeM<n.mountainHeightM&&(t.warning="TERRAIN",t.warningTimer=1.5,i.tick%40===0&&i.emitEvent("alarm",`TERRAIN\uFF01\u524D\u65B9\u5C71\u8109\u9AD8\u5EA6 ${n.mountainHeightM}m\uFF0C\u5FEB\u62C9\u5347\uFF01`),t.altitudeM<n.mountainHeightM-280&&i.tick%60===0&&(t.hull=Math.max(5,t.hull-8),i.emitEvent("thud","\u673A\u8179\u64E6\u649E\u5C71\u810A\uFF01\u8239\u4F53\u53D7\u635F -8%\uFF01"))),t.skyHazard)t.skyHazard.timer-=e,(Math.abs(t.rollDeg)>12||t.pitchDeg>6)&&(t.skyHazard.dodged=!0),t.skyHazard.timer<=0&&(t.skyHazard.dodged?i.emitEvent("success","\u6F02\u4EAE\u89C4\u907F\u524D\u65B9\u7A7A\u4E2D\u969C\u788D\uFF01"):(t.hull=Math.max(5,t.hull-12),i.emitEvent("thud",`\u649E\u4E0A\u4E86${t.skyHazard.kind==="BIRDS"?"\u98DE\u9E1F\u7FA4":"\u70ED\u6C14\u7403"}\uFF01\u8239\u4F53 -12%\uFF01`),i.rng.chance(.55)&&i.spawnSpecificHazard("engine_fire")),t.skyHazard=null);else if(i.phase==="cruise"&&t.distanceRemainingKm>10&&i.rng.chance(9e-4*n.hazardRate)){let _=i.rng.chance(.6)?"BIRDS":"BALLOON";t.skyHazard={kind:_,timer:11,maxTimer:11,dodged:!1},t.warning=_==="BIRDS"?"BIRDS AHEAD":"TRAFFIC AHEAD",t.warningTimer=4,i.emitEvent("alarm",_==="BIRDS"?"BIRDS AHEAD\uFF0111\u79D2\u5185\u8F6C\u5411(A/D)\u6216\u722C\u5347(S)\u89C4\u907F\u9E1F\u7FA4\uFF01":"\u524D\u65B9\u70ED\u6C14\u7403\u95EF\u5165\u822A\u9053\uFF01\u8BF7\u7ACB\u5373\u8F6C\u5411\u89C4\u907F\uFF01")}if(i.phase==="cruise"&&t.distanceRemainingKm<=9&&(i.phase="approach",t.autopilot=!1,i.emitEvent("chime","\u8FDB\u5165\u6700\u540E 9km \u8FDB\u8FD1\uFF01\u8BF7\u56DE\u9A7E\u9A76\u4F4D\uFF1A\u6309 [L] \u653E\u8D77\u843D\u67B6\u3001[F] \u653E\u895F\u7FFC\u3001[Ctrl] \u51CF\u6CB9\u95E8\u3001[W] \u7F13\u6162\u4E0B\u964D\u5BF9\u51C6\u8DD1\u9053\uFF01")),t.hull<=0){xn(i,"crash");return}if(i.phase==="approach"&&t.distanceRemainingKm<=.05&&t.altitudeM>65){if(t.fuel>6){t.distanceRemainingKm=5.5,t.fines+=60,t.warning="GO AROUND",t.warningTimer=4,i.emitEvent("alarm","\u8FDB\u8FD1\u9AD8\u5EA6\u8FC7\u9AD8\u9519\u8FC7\u8DD1\u9053\uFF01\u81EA\u52A8\u590D\u98DE\u76D8\u65CB (+5.5km\uFF0C\u71C3\u6CB9/\u8BEF\u70B9 -$60)\uFF01");return}xn(i,"crash");return}if(i.phase==="approach"&&t.altitudeM<=10||i.phase==="approach"&&t.distanceRemainingKm<=.08&&t.altitudeM<=65){if(t.distanceRemainingKm>2.2){xn(i,"water");return}if(Math.abs(t.headingOffsetKm)>1.75){t.hull=Math.max(0,t.hull-45),xn(i,"crash");return}if(t.verticalSpeedMps<-26||Math.abs(t.rollDeg)>38){t.hull=Math.max(0,t.hull-60),xn(i,"crash");return}if(t.touchdownSpeedKmh=Math.round(t.speedKmh),t.runwayPosM=ht((1.2-t.distanceRemainingKm)*140,0,Math.round(t.runwayLengthM*.35)),t.altitudeM=0,t.gearDown)t.speedKmh>275||t.verticalSpeedMps<-16?(t.hull=Math.max(10,t.hull-10),i.emitEvent("thud","\u91CD\u7740\u9646\u63A5\u5730\uFF01\u5FEB\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF\u5185\uFF01")):i.emitEvent("thud","\u4E3B\u8F6E\u63A5\u5730\uFF01\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\uFF0C\u7A33\u7A33\u505C\u5728\u8DD1\u9053\u7EFF\u8272\u505C\u673A\u533A\uFF01"),i.phase="rollout";else{if(t.bellyLanding=!0,t.hull=Math.max(0,t.hull-32),t.hull<=0||t.speedKmh>300){xn(i,"crash");return}i.phase="rollout",i.emitEvent("alarm","\u{1F4A5} \u5FD8\u4E86\u653E\u8D77\u843D\u67B6\uFF01\u673A\u8179\u706B\u82B1\u56DB\u6E85\u64E6\u5730\u6ED1\u884C\uFF01\u7ACB\u5373\u6309\u4F4F [Ctrl] \u6216 [Space] \u6B7B\u8E29\u5239\u8F66\uFF01")}return}if(i.phase==="cruise"&&t.altitudeM<=8&&t.elapsedSec>18){xn(i,"water");return}}if(t.turbulenceTimer>0)t.turbulenceTimer-=e,t.turbulenceTimer<=0&&(t.turbulence=0);else if((i.phase==="cruise"||i.phase==="approach")&&i.rng.chance(.0016*n.hazardRate)){t.turbulence=.52+i.rng.next()*.48*n.turbulenceStrength,t.turbulenceTimer=7+i.rng.next()*6,i.emitEvent("alarm","\u5F3A\u6C14\u6D41\u6C14\u7A74\u6765\u88AD\uFF01\u68C0\u67E5\u5168\u8231\u4E58\u5BA2\u5B89\u5168\u5E26\uFF01");for(let u of i.passengers)!u.lost&&!u.taped&&u.buckled&&i.rng.chance(u.unbuckleOnTurbulence)&&(u.buckled=!1)}}function xn(i,e="runway"){let t=i.flight,n=i.route,s=i.config.hazards.costs,r="\u4E1D\u6ED1\u7740\u9646 S",o=260,a=t.deliveryFreight,l=0,c=0,h=0;for(let _ of i.passengers){if(_.lost)continue;let b=_.mood>=50?1:.45;h+=Math.round(_.baseFare*n.baseMultiplier*b)}if(e==="crash"||e==="overrun")r=e==="overrun"?"\u51B2\u51FA\u8DD1\u9053\u5760\u6BC1 F (\u5239\u8F66\u592A\u665A!)":"\u5760\u673A\u8FEB\u964D F",o=0,a=0,h=0,l=s.crashWreckFee+i.passengers.length*60;else if(e==="water")r="\u6D77\u4E0A\u8FEB\u964D D (\u6551\u63F4\u961F\u51FA\u52A8)",o=0,a=0,c=s.waterRescueFee,h=Math.round(h*.4);else{let _=t.runwayPosM>=t.brakeZoneStartM&&t.runwayPosM<=t.brakeZoneEndM,b=Math.abs(t.headingOffsetKm)<=1.1;t.bellyLanding?(r="\u673A\u8179\u8FEB\u964D C (\u5FD8\u4E86\u653E\u8D77\u843D\u67B6!)",o=0):_&&b&&t.touchdownSpeedKmh<=265?(r="\u7CBE\u51C6\u505C\u9760\u7EFF\u533A S+",o=280):_?(r="\u7A33\u59A5\u7740\u9646 A",o=180):(r="\u504F\u79BB\u505C\u673A\u533A\u7740\u9646 B",o=90)}let u=Math.round(100-t.hull),d=u*s.hullRepairPerPercent,f=Math.round((100-t.fuel)*.55),m=Math.max(0,t.stolenCash-t.recoveredCash),y=t.upfrontFreight+a+h+t.serviceEarned+o,p=d+f+t.fines+t.lawsuits+l+c+m,x=y-p;i.bankCash+=x,e==="runway"&&(i.currentAirport=n.name);let v=i.cycleFlight>=i.config.routes.flightsPerCycle,E=i.bankCash>=i.quota;t.report={outcome:e,grade:r,upfrontFreight:t.upfrontFreight,deliveryFreightPaid:a,faresEarned:h,serviceEarned:t.serviceEarned,landingBonus:o,repairCost:d,hullDamagePct:u,fuelCost:f,fines:t.fines,lawsuits:t.lawsuits,lostPassengers:t.lostPassengers,wreckFee:l,waterRescue:c,netSteal:m,totalIn:y,totalOut:p,netFlightProfit:x,bankCash:i.bankCash,quota:i.quota,cycleFlight:i.cycleFlight,flightsPerCycle:i.config.routes.flightsPerCycle,cycleEnded:v,quotaMet:E},i.phase="debrief";for(let _ of i.players.values())_.piloting=!1,_.overboard=!1,_.zone="cabin",_.y=0;i.emitEvent("thud",`\u672C\u8D9F\u822A\u73ED\u7ED3\u7B97\u5B8C\u6210\uFF1A${r}`)}function zh(i){let{layout:e,passengers:t}=i.config,n=Math.min(e.seats.length,i.route.passengers),s=i.rng.shuffle(e.seats).slice(0,n),r=t.archetypes,o=[];for(let l=0;l<n;l++)o.push(r[l%r.length]);let a=i.rng.shuffle(o);return s.map((l,c)=>{let h=a[c];return{id:`pax_${c+1}`,archetype:h.id,name:h.name,note:h.note,baseFare:h.baseFare,shirt:h.shirt,hair:h.hair,skin:h.skin,accessory:h.accessory,unbuckleOnTurbulence:h.unbuckleOnTurbulence,wanderChance:h.wanderChance,seatId:l.id,seatLabel:l.label,seatX:l.x,seatZ:l.z,aisleX:l.aisleX,side:l.side,x:l.x,z:l.z,bounceY:0,buckled:i.rng.chance(.55),taped:!1,wandering:!1,wanderingTarget:null,mood:84,expression:"happy",need:null,needCooldown:7+i.rng.range(0,14),slapStunTimer:0,stolenCash:0,stealTimer:t.rules.shiftyStealInterval,marshalCooldown:6,lost:!1,bubbleText:"",bubbleTimer:0}})}function Hh(i,e){let t=i.flight,n=i.config.passengers.rules,s=i.config.items.serviceNeeds,r=i.phase==="cruise"||i.phase==="approach",o=r&&(t.doorOpen||i.hazards.some(a=>a.kind==="hull_breach"));for(let a of i.passengers)if(!a.lost){if(a.slapStunTimer>0&&(a.slapStunTimer=Math.max(0,a.slapStunTimer-e)),a.bubbleTimer>0&&(a.bubbleTimer-=e,a.bubbleTimer<=0&&(a.bubbleText="")),o&&!a.buckled&&!a.taped){let l=i.config.layout.stations.cabinDoor,c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h);if(a.wandering=!0,a.expression="panic",a.bounceY=.45+Math.abs(Math.sin(i.tick*.4))*.45,u<.75){a.lost=!0,t.lostPassengers+=1,t.lawsuits+=n.lawsuitPerLostPassenger,i.emitEvent("alarm",`\u60E8\u5267\uFF01${a.seatLabel} ${a.name} \u88AB\u5438\u51FA\u673A\u8231\uFF01\u5F8B\u5E08\u51FD\u8BC9\u8BBC\u8D39 +$${n.lawsuitPerLostPassenger}`);continue}a.x+=c/u*.95*e,a.z+=h/u*.95*e;continue}if(!a.buckled&&!a.taped&&t.turbulence>.28?(a.bounceY=Math.abs(Math.sin(i.tick*.34+a.seatX*3))*.72*t.turbulence,a.expression="panic",a.mood=ht(a.mood-1.9*e,0,100),a.archetype==="sunburnt_tourist"&&i.rng.chance(.004)&&i.hazards.length<4&&(i.spawnSpecificHazard("vomit",a.aisleX,a.z),a.expression="sick",a.bubbleText="\u5455\u2026\u597D\u6655\uFF01",a.bubbleTimer=3.5)):a.bounceY*=.78,r&&a.slapStunTimer<=0){if(a.archetype==="shifty_character"&&!a.taped&&(a.stealTimer-=e,a.stealTimer<=0&&(a.stealTimer=n.shiftyStealInterval,Array.from(i.players.values()).some(c=>c.zone==="cabin"&&Math.hypot(c.x-a.x,c.z-a.z)<3)||(a.stolenCash+=n.shiftyStealAmount,t.stolenCash+=n.shiftyStealAmount,a.bubbleText="\u563F\u563F\uFF0C\u987A\u8D70$20\u2026",a.bubbleTimer=3,i.emitEvent("error",`${a.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u5077\u8D70\u4E86 $${n.shiftyStealAmount}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)))),a.archetype==="truth_seeker"&&!a.taped&&(!a.wandering&&!a.buckled&&i.rng.chance(.005)&&(a.wandering=!0,a.wanderingTarget="door",a.bubbleText="\u6211\u8981\u5F00\u95E8\u770B\u770B\u5730\u7403\u662F\u4E0D\u662F\u5E73\u7684\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`${a.seatLabel} \u771F\u76F8\u8FFD\u5BFB\u8005\u6B63\u8D70\u5411\u8231\u95E8\uFF01\u5FEB\u62E6\u4F4F\u4ED6\uFF01`)),a.wandering&&a.wanderingTarget==="door")){let l=i.config.layout.stations.cabinDoor,c=l.x+.55-a.x,h=l.z-a.z,u=Math.hypot(c,h);u>.35?(a.x+=c/u*.9*e,a.z+=h/u*.9*e):(t.doorOpen=!0,a.wandering=!1,a.x=a.seatX,a.z=a.seatZ,i.emitEvent("alarm","\u8B66\u62A5\uFF01\u771F\u76F8\u8FFD\u5BFB\u8005\u628A\u767B\u673A\u8231\u95E8\u62C9\u5F00\u4E86\uFF01\u5FEB\u53BB\u5173\u95E8\uFF01"))}if(a.archetype==="air_marshal"&&(a.marshalCooldown=Math.max(0,a.marshalCooldown-e),a.marshalCooldown<=0))if(a.mood<n.airMarshalArrestMood){let l=Array.from(i.players.values()).find(c=>!c.isBot&&c.zone==="cabin"&&!c.piloting&&Math.hypot(c.x-a.x,c.z-a.z)<2.8);l&&(l.arrestedTimer=n.airMarshalArrestDuration,a.marshalCooldown=25,a.expression="angry",a.bubbleText="\u670D\u52A1\u592A\u5DEE\uFF01\u4F60\u88AB\u902E\u6355\u4E86\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`\u7A7A\u8B66\u6EE1\u610F\u5EA6\u8FC7\u4F4E\uFF0C\u76F4\u63A5\u62F7\u4F4F\u4E86 ${l.name}\uFF08\u5B9A\u8EAB 5 \u79D2\uFF09\uFF01`))}else{let l=i.passengers.find(c=>!c.lost&&c.wandering&&c.id!==a.id);l&&(l.wandering=!1,l.x=l.seatX,l.z=l.seatZ,l.buckled=!0,a.marshalCooldown=n.airMarshalPatrolCooldown,a.bubbleText="\u56DE\u5EA7\u4F4D\u8001\u5B9E\u5F85\u7740\uFF01",a.bubbleTimer=3,i.emitEvent("chime",`\u4FBF\u8863\u7A7A\u8B66\u51FA\u624B\u628A ${l.seatLabel} \u62BC\u56DE\u4E86\u5EA7\u4F4D\uFF01`))}}if(a.need)a.need.timer-=e,a.expression!=="panic"&&a.slapStunTimer<=0&&(a.expression="waiting"),a.need.timer<=0&&(a.mood=ht(a.mood-18,0,100),a.need=null,a.needCooldown=11+i.rng.range(0,10),a.expression="angry",i.emitEvent("error",`${a.seatLabel} ${a.name} \u7B49\u5F97\u6293\u72C2\u4E86\uFF01\u6EE1\u610F\u5EA6\u4E0B\u964D`));else if(r){a.needCooldown-=e;let l=i.passengers.filter(c=>!c.lost&&c.need).length;if(a.needCooldown<=0&&l<4){let c=i.rng.pick(s);a.archetype==="bulk_bro"&&i.rng.chance(.65)&&(c=s.find(h=>h.kind==="hot_meal")||c),a.need={...c,timer:c.duration,maxTimer:c.duration},a.expression="waiting",i.emitEvent("chime",`${a.seatLabel} ${a.name} \u547C\u53EB\uFF1A\u60F3\u8981 ${c.label}`)}else a.expression!=="panic"&&a.slapStunTimer<=0&&a.expression!=="sick"&&(a.expression=a.mood>=72?"happy":"waiting")}}}function Gh(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||!n.need||!s)return{ok:!1,message:"\u6CA1\u6709\u53EF\u4EA4\u4ED8\u7684\u9700\u6C42"};if(s.kind!==n.need.kind)return s.kind==="frozen_meal"&&n.need.kind==="hot_meal"?{ok:!1,message:"\u8FD9\u662F\u51BB\u50F5\u7684\u9910\u76D2\uFF01\u8BF7\u5148\u653E\u8FDB\u540E\u8231\u5FAE\u6CE2\u7089\u52A0\u70ED 7 \u79D2\uFF01"}:{ok:!1,message:`${n.seatLabel} \u60F3\u8981\u7684\u662F ${n.need.label}`};let r=n.need.reward;return i.flight.serviceEarned+=r,i.flight.servedCount+=1,n.mood=ht(n.mood+26,0,100),n.expression="thrilled",n.bubbleText="\u4E94\u661F\u597D\u8BC4\uFF01",n.bubbleTimer=2.5,n.need=null,n.needCooldown=14+i.rng.range(0,12),i.items.delete(s.id),e.held=null,i.emitEvent("success",`\u9001\u8FBE ${n.seatLabel}\uFF01\u83B7\u5F97\u5C0F\u8D39 +$${r}`),{ok:!0,message:`\u670D\u52A1\u6210\u529F +$${r}`}}function Vh(i,e,t){let n=i.passengers.find(s=>s.id===t&&!s.lost);return n?n.buckled&&!n.wandering?{ok:!1,message:"\u5DF2\u7CFB\u597D\u5B89\u5168\u5E26"}:(n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.bounceY=0,n.mood=ht(n.mood+8,0,100),i.flight.serviceEarned+=20,i.flight.buckledCount+=1,i.emitEvent("click",`\u5DF2\u4E3A ${n.seatLabel} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`),{ok:!0,message:"\u5B89\u5168\u5E26\u5DF2\u6263\u7D27 (+$20)"}):{ok:!1,message:"\u627E\u4E0D\u5230\u4E58\u5BA2"}}function Wh(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||s?.kind!=="duct_tape")return{ok:!1,message:"\u9700\u8981\u624B\u6301\u94F6\u8272\u80F6\u5E26"};if(n.taped)return{ok:!1,message:"\u4ED6\u5DF2\u7ECF\u88AB\u80F6\u5E26\u7F20\u6210\u6728\u4E43\u4F0A\u4E86\uFF01"};let r=i.config.passengers.rules.tapeSatisfactionPenalty;return n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.taped=!0,n.bounceY=0,n.mood=ht(n.mood-r,0,100),n.expression="panic",n.bubbleText="\u5514\u5514\u5514\uFF01\uFF08\u88AB\u80F6\u5E26\u5C01\u5EA7\uFF09",n.bubbleTimer=3.5,i.emitEvent("tape",`\u5DF2\u7528\u94F6\u8272\u80F6\u5E26\u628A ${n.seatLabel} \u5F7B\u5E95\u56FA\u5B9A\u5728\u5EA7\u6905\u4E0A (-${r} \u6EE1\u610F\u5EA6)`),{ok:!0,message:"\u80F6\u5E26\u5C01\u5EA7\u6210\u529F\uFF01"}}function Xh(i,e){if(e.slapCooldown>0)return{ok:!1,message:"\u624B\u8FD8\u5728\u53D1\u9EBB\uFF0C\u7A0D\u7B49\u4E00\u4E0B\uFF01"};e.slapCooldown=.6,i.flight.slapCount+=1;let t=i.config.layout.slapReach;for(let n of i.passengers){if(n.lost)continue;if(Math.hypot(n.x-e.x,n.z-e.z)<=t){if(n.slapStunTimer=1.6,n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.stolenCash>0){let o=n.stolenCash;return n.stolenCash=0,i.flight.recoveredCash+=o,n.expression="panic",n.bubbleText=`\u522B\u6253\u4E86\uFF01$${o} \u8FD8\u7ED9\u4F60\uFF01`,n.bubbleTimer=3.5,i.emitEvent("slap",`\u556A\uFF01\u4E00\u5DF4\u638C\u4ECE ${n.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u624B\u91CC\u8FFD\u56DE $${o}\uFF01`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:`\u8FFD\u56DE\u8D43\u6B3E +$${o}\uFF01`}}let r=i.config.passengers.rules.slapInnocentPenalty;return n.mood=ht(n.mood-r,0,100),n.expression="angry",n.bubbleText="\u6211\u8981\u6295\u8BC9 Trash Jets\uFF01",n.bubbleTimer=3,i.emitEvent("slap",`\u556A\uFF01\u4F60\u6247\u4E86 ${n.seatLabel} \u4E00\u5DF4\u638C\uFF08\u6EE1\u610F\u5EA6 -${r}\uFF09`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:"\u6E05\u8106\u7684\u4E00\u5DF4\u638C\uFF01"}}}for(let n of i.players.values())if(!(n.id===e.id||n.zone!==e.zone||n.overboard)&&Math.hypot(n.x-e.x,n.z-e.z)<=t)return n.slapStunTimer=1.2,i.emitEvent("slap",`\u556A\uFF01${e.name} \u7ED9\u4E86\u961F\u53CB ${n.name} \u4E00\u8BB0\u6E05\u9192\u5DF4\u638C\uFF01`),{ok:!0,message:`\u6247\u4E86 ${n.name} \u4E00\u5DF4\u638C\uFF01`};return i.emitEvent("whoosh",null),{ok:!0,message:"\u6325\u7A7A\u4E86\uFF01"}}function $h(i,e){let t=e.held?i.items.get(e.held):null;if(!t)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u6574\u6D3B\u9053\u5177"};if(t.kind==="cork_blaster"){if(e.toolCooldown>0)return{ok:!1,message:"\u8F6F\u6728\u585E\u88C5\u586B\u4E2D\u2026"};e.toolCooldown=1.2;let n=12;return i.projectiles.push({id:`cork_${i.tick}_${e.id}`,kind:"cork",itemId:null,ownerId:e.id,zone:e.zone,x:e.x-Math.sin(e.yaw)*.45,y:e.y+1.42,z:e.z-Math.cos(e.yaw)*.45,vx:-Math.sin(e.yaw)*Math.cos(e.pitch)*n,vy:Math.sin(e.pitch)*n+1.4,vz:-Math.cos(e.yaw)*Math.cos(e.pitch)*n,age:0}),i.emitEvent("pop","\u5575\uFF01\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"),{ok:!0,message:"\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"}}if(t.kind==="megaphone"){if(e.toolCooldown>0)return{ok:!1,message:"\u5927\u5587\u53ED\u51B7\u5374\u4E2D\u2026"};e.toolCooldown=7.5;let n=0;for(let s of i.passengers)s.lost||Math.hypot(s.x-e.x,s.z-e.z)<=5.5&&((!s.buckled||s.wandering)&&n++,s.wandering=!1,s.x=s.seatX,s.z=s.seatZ,s.buckled=!0,s.bounceY=0,s.bubbleText="\u9075\u547D\uFF01\u9A6C\u4E0A\u5750\u597D\uFF01",s.bubbleTimer=2.6);return i.emitEvent("megaphone",`\u{1F4E3} \u5927\u5587\u53ED\u6012\u543C\uFF1A\u201CALL PASSENGERS BUCKLE UP!\u201D\uFF08\u9707\u6151 ${n} \u4EBA\u5750\u597D\uFF09`),{ok:!0,message:`\u5927\u5587\u53ED\u751F\u6548\uFF0C${n} \u4EBA\u4E56\u4E56\u5750\u597D\uFF01`}}return{ok:!1,message:"\u6B64\u7269\u54C1\u4E0D\u53EF\u76F4\u63A5\u4F7F\u7528"}}function Pl(){return{state:"idle",timer:0}}function Vf(i,e){let t=i.microwave,n=i.config.items.microwave;if(t.state==="cooking")t.timer+=e,t.timer>=n.cookSeconds&&(t.state="ready",i.emitEvent("ding","\u5FAE\u6CE2\u7089\u201C\u53EE\uFF01\u201D\u70ED\u822A\u7A7A\u9910\u51FA\u7089\u4E86\uFF0C\u5FEB\u53D6\u51FA\u6765\u5426\u5219\u4F1A\u70E7\u7740\uFF01"));else if(t.state==="ready"&&(t.timer+=e,t.timer>=n.burnSeconds)){t.state="burned";let s=i.config.layout.stations.microwave;i.spawnSpecificHazard("cabin_fire",s.x-.35,s.z),i.emitEvent("alarm","\u7CDF\u4E86\uFF01\u822A\u7A7A\u9910\u70E4\u7126\u4E86\uFF0C\u5FAE\u6CE2\u7089\u7740\u706B\u4E86\uFF01\u5FEB\u62FF\u3010\u706D\u706B\u5668\u3011\uFF01")}}function qh(i,e){let t=i.microwave,n=e.held?i.items.get(e.held):null;if(t.state==="burned"){if(i.hazards.some(r=>r.kind==="cabin_fire"))return{ok:!1,message:"\u5FAE\u6CE2\u7089\u6B63\u5728\u7740\u706B\uFF01\u8BF7\u5148\u7528\u706D\u706B\u5668\u6251\u706D\uFF01"};t.state="idle",t.timer=0}if(t.state==="idle")return n?.kind!=="frozen_meal"?{ok:!1,message:"\u8BF7\u5148\u62FF\u4E00\u4EFD\u3010\u51B7\u51BB\u822A\u7A7A\u9910\u3011\u653E\u8FDB\u5FAE\u6CE2\u7089\u52A0\u70ED"}:(i.items.delete(n.id),e.held=null,t.state="cooking",t.timer=0,i.emitEvent("click","\u51B7\u51BB\u9910\u5DF2\u653E\u5165\u5FAE\u6CE2\u7089\uFF087\u79D2\u52A0\u70ED\uFF0C\u522B\u5FD8\u53D6\u51FA\uFF01\uFF09"),{ok:!0,message:"\u52A0\u70ED\u4E2D (7s)\u2026"});if(t.state==="cooking")return{ok:!1,message:`\u8FD8\u5728\u52A0\u70ED\u4E2D\uFF0C\u5269\u4F59 ${Math.max(0,i.config.items.microwave.cookSeconds-t.timer).toFixed(1)} \u79D2\u2026`};if(t.state==="ready"){if(e.held)return{ok:!1,message:"\u53CC\u624B\u7A7A\u7740\u624D\u80FD\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"};let s=`hot_meal_${i.tick}_${e.id}`;return i.items.set(s,{id:s,kind:"hot_meal",name:"\u70ED\u822A\u7A7A\u9910",category:"service",infinite:!1,owner:e.id,x:e.x,y:1,z:e.z,color:"#f97316"}),e.held=s,t.state="idle",t.timer=0,i.emitEvent("pickup","\u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"),{ok:!0,message:"\u5DF2\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"}}return{ok:!1,message:"\u5FAE\u6CE2\u7089\u4E0D\u53EF\u7528"}}function Ll(i,e,t=null,n=null){let s=i.config.hazards.types[e];if(!s||["power_out","antenna_broken"].includes(e)&&i.hazards.some(u=>u.kind===e))return null;let r=i.config.layout.roofBounds.y,o=t,a=.08,l=n;if(e==="cabin_fire")o=o??.85,a=.85,l=l??5.1;else if(e==="vomit")o=o??i.rng.range(-.35,.35),a=.04,l=l??i.rng.range(-2.6,2.6);else if(e==="hull_breach")o=(i.rng.chance(.5)?-1:1)*1.78,a=1.25,l=i.rng.pick([-2.8,-.9,1]);else if(e==="power_out"){let u=i.config.layout.stations.fuseBox;o=u.x,a=u.y,l=u.z,i.flight.powerOn=!1}else e==="engine_fire"?(o=(i.rng.chance(.5)?-1:1)*3.85,a=r+.1,l=-.7):e==="wing_ice"?(o=(i.rng.chance(.5)?-1:1)*3.5,a=r+.08,l=-.55):e==="antenna_broken"&&(o=0,a=r+.35,l=-3.8);let c={id:`haz_${i.tick}_${Math.floor(i.rng.next()*1e3)}`,kind:e,label:s.label,zone:s.zone,tool:s.tool,toolLabel:s.toolLabel,x:o,y:a,z:l,createdTick:i.tick};i.hazards.push(c);let h=s.zone==="roof"?"\u8BF7\u722C\u4E0A\u673A\u9876\u68C0\u4FEE\u68AF\u5904\u7406\uFF01":"";return i.emitEvent("alarm",`\u7A81\u53D1\u6545\u969C\uFF1A${s.label}\uFF01\u9700\u3010${s.toolLabel}\u3011${h}`),c}function Yh(i,e){let t=i.flight,n=i.config.hazards,s=i.phase==="cruise"||i.phase==="approach";Vf(i,e);let r=n.roofHatchTear;t.roofHatchOpen&&!t.roofHatchTorn&&t.altitudeM>r.minAltitudeM&&t.speedKmh>r.minSpeedKmh?(t.roofHatchOpenSec+=e,t.roofHatchOpenSec>=r.tearSeconds&&(t.roofHatchTorn=!0,t.hull=Math.max(5,t.hull-6),i.emitEvent("alarm","\u7CDF\u7CD5\uFF01\u9AD8\u7A7A\u5FD8\u8BB0\u5173\u673A\u9876\u8231\u76D6\uFF0C\u8231\u76D6\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01\u8239\u4F53 -6%\uFF01"))):t.roofHatchOpen||(t.roofHatchOpenSec=0);for(let l of i.hazards){let c=n.types[l.kind];if(c&&(c.hullDps&&(t.hull=Math.max(0,t.hull-c.hullDps*e)),c.moodDps))for(let h of i.passengers)h.lost||(h.mood=ht(h.mood-c.moodDps*e,0,100))}let o=Array.from(i.players.values()).filter(l=>!l.isBot).length,a=Math.min(4,Math.max(2,o+1));if(s&&i.hazards.length<a&&i.rng.chance(.0017*i.route.hazardRate)){let l=["vomit","cabin_fire","hull_breach","power_out","engine_fire","antenna_broken"];(i.route.skyTheme==="arctic"||i.route.danger>=3)&&l.push("wing_ice","wing_ice");let c=i.rng.pick(l);Ll(i,c)}}function Kh(i,e,t){let n=i.hazards.findIndex(l=>l.id===t);if(n===-1)return{ok:!1,message:"\u8BE5\u6545\u969C\u5DF2\u6392\u9664"};let s=i.hazards[n],r=i.config.hazards.types[s.kind],o=e.held?i.items.get(e.held):null;if(r.tool!==null&&o?.kind!==r.tool)return{ok:!1,message:`\u9700\u8981\u624B\u6301\u3010${r.toolLabel}\u3011\u624D\u80FD\u5904\u7406 ${s.label}\uFF01`};i.hazards.splice(n,1),s.kind==="power_out"&&(i.flight.powerOn=!0),s.kind==="cabin_fire"&&i.microwave.state==="burned"&&(i.microwave.state="idle",i.microwave.timer=0),i.flight.repairedCount+=1,i.flight.serviceEarned+=r.reward;let a=s.kind.includes("fire")?"spray":s.kind==="wing_ice"?"hammer":"success";return i.emitEvent(a,`\u6210\u529F\u6392\u9664\u3010${s.label}\u3011\uFF01\u7EF4\u4FEE\u5956\u52B1 +$${r.reward}`,{x:s.x,y:s.y,z:s.z}),{ok:!0,message:`\u5DF2\u6392\u9664 ${s.label} (+$${r.reward})`}}function Zh(i,e,t){if(!e.connected||e.zone!=="cabin"||e.overboard)return;if(e.slapStunTimer>0){e.slapStunTimer=Math.max(0,e.slapStunTimer-t),e.forward=0;return}if(e.botCooldown>0){e.botCooldown-=t,e.forward=0;return}let n=0,s=3.2,r=null,o=i.hazards.find(h=>h.kind==="power_out");if(o&&(n=-.6,s=6.2,r=()=>i.performAction(e.id,{type:"fix_hazard",targetId:o.id})),!r){let h=i.passengers.find(u=>!u.lost&&(u.wandering||!u.buckled&&i.flight.turbulence>.25));h&&(n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"buckle_passenger",targetId:h.id}))}if(!r){let h=i.passengers.find(u=>!u.lost&&u.need&&["coffee","soda","pillow"].includes(u.need.kind));if(h){let u=e.held?i.items.get(e.held):null;if(!u||u.kind!==h.need.kind){u&&i.performAction(e.id,{type:"drop"});let d=i.config.items.items.find(f=>f.kind===h.need.kind);d&&(n=d.x>0?.45:-.45,s=d.z,r=()=>i.performAction(e.id,{type:"grab",item:d.id}))}else n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"serve_passenger",targetId:h.id})}}let a=n-e.x,l=s-e.z;Math.hypot(a,l)>.42?(e.yaw=Math.atan2(-a,-l),e.forward=.78,e.strafe=0):(e.forward=0,e.strafe=0,r&&(r(),e.botCooldown=1.45))}var Zr=class{constructor(e,t=Date.now()&4294967295){this.config=e,this.rng=Ph(t),this.epoch=Math.floor(this.rng.next()*1e9).toString(16),this.tick=0,this.revision=0,this.transfers=0,this.players=new Map,this.items=new Map,this.passengers=[],this.hazards=[],this.projectiles=[],this.events=[],this.phase="briefing",this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=e.routes.quotas[0],this.currentAirport=e.routes.startAirport,this.routeChoices=this._rollRouteChoices(),this.route=this.routeChoices[0],this.aiCrewEnabled=!0,this.microwave=Pl(),this.flight=Il(this.route,this.day,1,this.currentAirport),this._resetItems()}_rollRouteChoices(){let e=this.config.routes.airports,t=e.filter(l=>l.name!==this.currentAirport),s=[...t.length>=3?t:e].sort((l,c)=>l.danger-c.danger),r=s[0],o=s[Math.floor(s.length/2)],a=s[s.length-1];return[r,o,a].map(l=>({...l}))}_resetItems(){this.items.clear();for(let e of this.config.items.items)this.items.set(e.id,{...e,owner:null,homeX:e.x,homeY:e.y,homeZ:e.z})}emitEvent(e,t=null,n=null){this.events.push({sound:e,toast:t,pos:n,tick:this.tick}),this.events.length>24&&this.events.shift()}spawnSpecificHazard(e,t=null,n=null){return Ll(this,e,t,n)}attachPlayer(e,t,n=!1){if(this.players.has(e)){let l=this.players.get(e);return l.connected=!0,l}let s=this.config.layout.spawns,[r,o]=s[this.players.size%s.length],a={id:e,name:t,isBot:n,x:r,y:0,z:o,yaw:0,pitch:0,forward:0,strafe:0,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1,seq:0,ack:0,connected:!0,held:null,colour:e%this.config.layout.crewPalette.length,zone:"cabin",piloting:!1,overboard:!1,arrestedTimer:0,slapCooldown:0,slapStunTimer:0,toolCooldown:0,botCooldown:0};return this.players.set(e,a),a}detachPlayer(e){let t=this.players.get(e);t&&(t.connected=!1,t.piloting=!1,t.held&&this.performAction(e,{type:"drop"}))}startRoute(e,t=!0){let n=this.routeChoices.find(o=>o.id===e)||this.config.routes.airportsById[e]||this.routeChoices[0];this.route={...n},this.aiCrewEnabled=t,this.cycleFlight=Math.min(this.config.routes.flightsPerCycle,this.cycleFlight+1),this.phase="boarding",this.hazards=[],this.projectiles=[],this.microwave=Pl(),this.flight=Il(this.route,this.day,this.cycleFlight,this.currentAirport),this._resetItems();let s=0,r=this.config.layout.spawns;for(let o of this.players.values()){let[a,l]=r[s%r.length];o.x=a,o.y=0,o.z=l,o.yaw=0,o.pitch=0,o.held=null,o.zone="cabin",o.piloting=!1,o.overboard=!1,o.arrestedTimer=0,s++}t&&!this.players.has(99)?this.attachPlayer(99,"AI\u526F\u4E58 \xB7 \u5C0F\u822A",!0):!t&&this.players.has(99)&&this.players.delete(99),this.passengers=zh(this),this.emitEvent("chime",`\u7B2C ${this.cycleFlight}/3 \u8D9F\uFF1A\u98DE\u5F80 ${this.route.shortName}\uFF01\u9884\u4ED8\u8D27\u8FD0 +$${this.route.upfrontFreight} \u5DF2\u5165\u8D26\uFF0C\u5FEB\u5173\u8231\u95E8\u8D77\u98DE\uFF01`),this.revision++}continueFromDebrief(){if(this.phase!=="debrief")return;let e=this.flight.report;if(e&&e.cycleEnded)if(e.quotaMet){this.cycleIndex+=1;let t=this.config.routes.quotas;this.quota=this.cycleIndex<t.length?t[this.cycleIndex]:Math.round(this.quota*1.45),this.cycleFlight=0,this.day+=1,this.emitEvent("success",`\u606D\u559C\u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F\uFF0C\u65B0\u76EE\u6807 $${this.quota}\uFF01`)}else this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=this.config.routes.quotas[0],this.currentAirport=this.config.routes.startAirport,this.emitEvent("error","\u672A\u5B8C\u6210\u5468\u671F\u914D\u989D\uFF0CTrash Jets \u7834\u4EA7\u91CD\u7EC4\uFF01\u56DE\u5230 Day 1\uFF01");else this.day+=1;this.routeChoices=this._rollRouteChoices(),this.phase="briefing",this.revision++}applyInput(e,t){let n=this.players.get(e);return n?(n.seq=t.seq??n.seq+1,typeof t.yaw=="number"&&Number.isFinite(t.yaw)&&(n.yaw=t.yaw),typeof t.pitch=="number"&&Number.isFinite(t.pitch)&&(n.pitch=ht(t.pitch,-1.28,1.28)),n.forward=ht(t.forward??0,-1,1),n.strafe=ht(t.strafe??0,-1,1),n.crouching=!!t.crouching,n.pilotThrottle=ht(t.pilotThrottle??0,-1,1),n.pilotPitch=ht(t.pilotPitch??0,-1,1),n.pilotRoll=ht(t.pilotRoll??0,-1,1),n.pilotBoost=!!t.pilotBoost,n.pilotBrake=!!t.pilotBrake,!0):!1}getBestInteraction(e){let t=this.players.get(e);if(!t||t.overboard)return null;if(t.arrestedTimer>0)return{type:"hint",label:`\u4F60\u88AB\u4FBF\u8863\u7A7A\u8B66\u62F7\u4F4F\u4E86\uFF01\u5269\u4F59 ${t.arrestedTimer.toFixed(1)} \u79D2`};if(t.piloting)return this.phase==="rollout"?{type:"leave_cockpit",label:"\u{1F6D1} \u8DD1\u9053\u6ED1\u884C\u4E2D\uFF01\u6309\u4F4F [Ctrl / Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF \xB7 [A/D] \u5FAE\u8C03\u65B9\u5411"}:{type:"leave_cockpit",label:"[E] \u79BB\u5EA7 \xB7 [Shift/Ctrl] \u6CB9\u95E8 \xB7 [W/S/A/D] \u59FF\u6001 \xB7 [P] \u81EA\u52A8\u9A7E\u9A76 \xB7 [L] \u8D77\u843D\u67B6 \xB7 [F] \u895F\u7FFC \xB7 [B] \u5E7F\u64AD"};let n=this.config.layout.stations,s=this.config.layout.reach,r=t.held?this.items.get(t.held):null,o=null,a=h=>{o||(o={type:"hint",label:h})},c=(()=>{if(t.held||t.zone!=="cabin")return null;let h=Math.max(s,2.65),u=-Math.sin(t.yaw),d=-Math.cos(t.yaw),f=null,m=1/0;for(let y of this.items.values()){if(y.owner!==null)continue;let p=y.x-t.x,x=y.z-t.z,v=Math.hypot(p,x);if(v>h)continue;let E=v<.05?1:(u*p+d*x)/v;if(v>=.95&&E<.12)continue;let _=v-E*1.45;_<m&&(m=_,f={item:y,d:v,dot:E})}return f})();for(let h of this.hazards)if(h.zone===t.zone&&oi(t,h.x,h.z,2.45)){if(h.tool===null||r?.kind===h.tool)return{type:"fix_hazard",targetId:h.id,label:`\u6309 [E] \u5904\u7406\uFF1A${h.label}`};a(`\u9700\u624B\u6301\u3010${h.toolLabel}\u3011\u5904\u7406 ${h.label}`)}if(c&&(t.pitch<-.32||c.dot>.72&&c.d<1.85))return{type:"grab",item:c.item.id,label:`\u6309 [E] \u62FF\u8D77 ${c.item.name}`};if(oi(t,n.roofHatch.x,n.roofHatch.z,n.roofHatch.reach))return t.zone==="roof"?{type:"toggle_roof",label:"\u6309 [E] \u722C\u56DE\u5BA2\u8231\u5185\u90E8"}:{type:"toggle_roof",label:this.flight.roofHatchOpen?"\u6309 [E] \u722C\u4E0A\u673A\u9876/\u673A\u7FFC\u68C0\u4FEE\uFF08[F] \u5173\u95ED\u8231\u76D6\u9632\u98CE\u6495\uFF09":"\u6309 [E] \u6253\u5F00\u8231\u76D6\u5E76\u722C\u4E0A\u673A\u9876/\u673A\u7FFC"};if(t.zone==="roof")return o||{type:"hint",label:"\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\u5439\u98DE \xB7 \u6CBF\u673A\u8EAB/\u673A\u7FFC\u8D70\u5230\u7EA2\u6807\u6545\u969C\u5904\u7EF4\u4FEE"};if(oi(t,n.pilotSeat.x,n.pilotSeat.z,n.pilotSeat.reach))return{type:"enter_cockpit",label:"\u6309 [E] \u5750\u4E0A\u9A7E\u9A76\u4F4D\u63A7\u5236\u98DE\u673A"};if(oi(t,n.cabinDoor.x,n.cabinDoor.z,n.cabinDoor.reach))return{type:"toggle_door",label:this.flight.doorOpen?"\u6309 [E] \u5173\u95ED\u767B\u673A\u8231\u95E8":"\u6309 [E] \u6253\u5F00\u767B\u673A\u8231\u95E8"};if(oi(t,n.microwave.x,n.microwave.z,n.microwave.reach)){if(this.microwave.state==="ready")return{type:"microwave",label:"\u6309 [E] \u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"};if(this.microwave.state==="cooking"){let h=Math.max(0,this.config.items.microwave.cookSeconds-this.microwave.timer);a(`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\u2026 \u5269\u4F59 ${h.toFixed(1)}s`)}else if(r?.kind==="frozen_meal")return{type:"microwave",label:"\u6309 [E] \u5C06\u51B7\u51BB\u822A\u7A7A\u9910\u653E\u5165\u5FAE\u6CE2\u7089 (7s)"}}for(let h of this.passengers)if(!h.lost&&oi(t,h.x,h.z,2.05)){if(h.need&&r&&r.kind===h.need.kind)return{type:"serve_passenger",targetId:h.id,label:`\u6309 [E] \u7ED9 ${h.seatLabel} ${h.name} \u9001\u4E0A ${h.need.label} (+$${h.need.reward})`};if(r?.kind==="duct_tape"&&!h.taped)return{type:"tape_passenger",targetId:h.id,label:`\u6309 [E] \u7528\u94F6\u8272\u80F6\u5E26\u628A ${h.seatLabel} ${h.name} \u7F20\u6B7B\u5728\u5EA7\u4F4D\u4E0A`};if(!h.buckled||h.wandering)return{type:"buckle_passenger",targetId:h.id,label:`\u6309 [E] \u4E3A ${h.seatLabel} ${h.name} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`};h.stolenCash>0&&a(`${h.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u85CF\u4E86 $${h.stolenCash}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)}if(t.held){for(let h of this.players.values())if(h.id!==t.id&&!h.held&&h.zone===t.zone&&!h.overboard&&oi(t,h.x,h.z,this.config.layout.giveReach))return{type:"give",target:h.id,label:`\u6309 [G] \u628A ${r.name} \u9012\u7ED9 ${h.name}`}}return c?{type:"grab",item:c.item.id,label:`\u6309 [E] \u62FF\u8D77 ${c.item.name}`}:o}performAction(e,t){let n=this.players.get(e);if(!n)return{ok:!1,message:"\u73A9\u5BB6\u4E0D\u5728\u673A\u8231"};let s=t.type;if(s==="start_route")return this.startRoute(t.routeId,t.aiCrewEnabled??this.aiCrewEnabled),{ok:!0,message:"\u822A\u7EBF\u5DF2\u5F00\u542F"};if(s==="continue_debrief")return this.continueFromDebrief(),{ok:!0,message:"\u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5"};if(n.overboard)return{ok:!1,message:"\u4F60\u5DF2\u6389\u51FA\u673A\u5916\uFF0C\u89C2\u6218\u81F3\u672C\u8D9F\u964D\u843D\uFF01"};if(n.arrestedTimer>0)return{ok:!1,message:"\u88AB\u7A7A\u8B66\u62F7\u4F4F\u4E2D\uFF0C\u6682\u65F6\u52A8\u5F39\u4E0D\u5F97\uFF01"};if(s==="toggle_autopilot")return Fh(this,n);if(s==="toggle_gear")return Uh(this,n);if(s==="toggle_flaps")return Oh(this,n);if(s==="pa_announce")return Bh(this,n);if(s==="slap")return Xh(this,n);if(s==="use_tool")return $h(this,n);if(s==="enter_cockpit"){if(Array.from(this.players.values()).some(o=>o.id!==n.id&&o.piloting))return{ok:!1,message:"\u9A7E\u9A76\u4F4D\u5DF2\u6709\u4EBA\u5C31\u5EA7\uFF01"};let r=this.config.layout.stations.pilotSeat;return n.piloting=!0,n.x=r.x,n.z=r.z,n.yaw=0,n.pitch=-.04,{ok:!0,message:"\u5DF2\u5C31\u5EA7\u9A7E\u9A76\u4F4D\uFF01Shift \u52A0\u901F\uFF0CS \u62AC\u8F6E\uFF0CP \u81EA\u52A8\u9A7E\u9A76"}}if(s==="leave_cockpit")return n.piloting=!1,n.x=0,n.z=-5.65,{ok:!0,message:"\u5DF2\u79BB\u5F00\u9A7E\u9A76\u4F4D"};if(s==="toggle_door")return this.flight.doorOpen=!this.flight.doorOpen,this.emitEvent("thud",this.flight.doorOpen?"\u767B\u673A\u8231\u95E8\u5DF2\u6253\u5F00\uFF01":"\u767B\u673A\u8231\u95E8\u5DF2\u9501\u95ED\uFF01"),{ok:!0,message:this.flight.doorOpen?"\u8231\u95E8\u5DF2\u6253\u5F00":"\u8231\u95E8\u5DF2\u9501\u95ED"};if(s==="close_roof_hatch")return this.flight.roofHatchTorn?{ok:!1,message:"\u8231\u76D6\u5DF2\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01"}:(this.flight.roofHatchOpen=!1,this.flight.roofHatchOpenSec=0,this.emitEvent("click","\u5DF2\u968F\u624B\u5173\u95ED\u673A\u9876\u8231\u76D6\uFF01"),{ok:!0,message:"\u673A\u9876\u8231\u76D6\u5DF2\u5173\u95ED"});if(s==="toggle_roof")return n.zone==="cabin"?(this.flight.roofHatchOpen=!0,n.zone="roof",n.x=0,n.z=5.4,n.y=this.config.layout.roofBounds.y,this.emitEvent("whoosh","\u5DF2\u722C\u4E0A\u673A\u9876\uFF01\u6309 [F] \u968F\u624B\u5173\u8231\u76D6\uFF0C\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\uFF01")):(n.zone="cabin",n.x=0,n.z=6,n.y=0,this.flight.roofHatchTorn||(this.flight.roofHatchOpen=!1),this.emitEvent("click","\u5DF2\u5B89\u5168\u722C\u56DE\u5BA2\u8231\u5E76\u987A\u624B\u5173\u597D\u8231\u76D6\uFF01")),{ok:!0,message:n.zone==="roof"?"\u5230\u8FBE\u673A\u9876":"\u8FD4\u56DE\u5BA2\u8231"};if(s==="microwave")return qh(this,n);if(s==="serve_passenger")return Gh(this,n,t.targetId);if(s==="buckle_passenger")return Vh(this,n,t.targetId);if(s==="tape_passenger")return Wh(this,n,t.targetId);if(s==="fix_hazard")return Kh(this,n,t.targetId);if(s==="grab"){if(n.held)return{ok:!1,message:"\u53CC\u624B\u5DF2\u7ECF\u62FF\u7740\u4E1C\u897F\u4E86"};let r=this.items.get(t.item);if(!r||r.owner!==null)return{ok:!1,message:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70"};if(r.infinite){let o=`${r.id}_${this.tick}_${e}`;this.items.set(o,{...r,id:o,infinite:!1,owner:e}),n.held=o}else r.owner=e,n.held=r.id;return this.emitEvent("pickup"),this.revision++,{ok:!0,message:`\u62FF\u8D77\u4E86 ${r.name}`}}if(s==="drop"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};let r=this.items.get(n.held);if(r){let o=n.x-Math.sin(n.yaw)*.68,a=n.z-Math.cos(n.yaw)*.68,l=null;if(n.zone==="cabin"){for(let h of this.config.layout.counters)if(Math.abs(o-h.x)<=h.width/2+.2&&Math.abs(a-h.z)<=h.depth/2+.2){l=h;break}}r.owner=null,l?(r.x=ht(o,l.x-l.width/2+.1,l.x+l.width/2-.1),r.y=l.height+.08,r.z=ht(a,l.z-l.depth/2+.1,l.z+l.depth/2-.1)):n.zone==="cabin"&&Os(o,a,this.config.layout)?(r.x=o,r.y=.16,r.z=a):n.zone==="cabin"?(r.x=n.x,r.y=.16,r.z=n.z):(r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ);let c=Array.from(this.items.values()).filter(h=>h.category==="service"&&!h.infinite&&h.owner===null);c.length>18&&this.items.delete(c[0].id),this.emitEvent("click",`\u5DF2\u653E\u4E0B ${r.name}`,{x:r.x,y:r.y,z:r.z})}return n.held=null,this.revision++,{ok:!0,message:"\u7269\u54C1\u5DF2\u653E\u4E0B"}}if(s==="throw"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u53EF\u6295\u63B7\u7269\u54C1"};let r=this.items.get(n.held),o=ht(t.charge??.6,.25,1)*9.5;return n.held=null,r&&(r.owner=-1,this.projectiles.push({id:`proj_${this.tick}_${e}`,kind:r.kind,itemId:r.id,ownerId:e,zone:n.zone,x:n.x-Math.sin(n.yaw)*.45,y:n.y+1.38,z:n.z-Math.cos(n.yaw)*.45,vx:-Math.sin(n.yaw)*Math.cos(n.pitch)*o,vy:Math.sin(n.pitch)*o+2.4,vz:-Math.cos(n.yaw)*Math.cos(n.pitch)*o,age:0}),this.emitEvent("whoosh",`\u629B\u51FA\u4E86 ${r.name}\uFF01`)),{ok:!0,message:"\u5DF2\u6295\u63B7"}}if(s==="give"){let r=this.players.get(t.target);if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};if(!r||r.id===e||r.held||r.overboard)return{ok:!1,message:"\u961F\u53CB\u6682\u65F6\u65E0\u6CD5\u63A5\u6536"};let o=this.items.get(n.held);return r.held=n.held,n.held=null,o.owner=r.id,this.transfers++,this.revision++,this.emitEvent("success",`\u5DF2\u5C06 ${o.name} \u9012\u7ED9 ${r.name}`),{ok:!0,message:`\u5DF2\u9012\u7ED9 ${r.name}`}}return{ok:!1,message:"\u672A\u77E5\u64CD\u4F5C"}}step(){this.tick++;let e=this.config.layout.step;for(let n of this.players.values())n.slapCooldown>0&&(n.slapCooldown=Math.max(0,n.slapCooldown-e)),n.slapStunTimer>0&&(n.slapStunTimer=Math.max(0,n.slapStunTimer-e)),n.toolCooldown>0&&(n.toolCooldown=Math.max(0,n.toolCooldown-e)),n.arrestedTimer>0&&(n.arrestedTimer=Math.max(0,n.arrestedTimer-e));this.aiCrewEnabled&&this.players.has(99)&&this.phase!=="briefing"&&this.phase!=="debrief"&&Zh(this,this.players.get(99),e);let t=Array.from(this.players.values());for(let n of t)Lh(n,e,this.config.layout,this.flight,t,this.tick).fellOff&&!n.overboard&&(n.overboard=!0,n.held&&this.performAction(n.id,{type:"drop"}),this.emitEvent("alarm",`\u60E8\u4E86\uFF01${n.name} \u88AB\u9AD8\u7A7A\u72C2\u98CE\u5439\u4E0B\u673A\u7FFC\uFF01\u8FDB\u5165\u5916\u90E8\u89C2\u6218\u89C6\u89D2\u76F4\u81F3\u843D\u5730\uFF01`)),n.ack=n.seq;Dh(this,e),!(this.phase==="briefing"||this.phase==="debrief")&&(kh(this,e),this.phase!=="debrief"&&(Hh(this,e),Yh(this,e)))}snapshot(){let e=this.events.splice(0,this.events.length);return{type:"state",epoch:this.epoch,tick:this.tick,phase:this.phase,day:this.day,cycleFlight:this.cycleFlight,bankCash:this.bankCash,quota:this.quota,currentAirport:this.currentAirport,routeChoices:this.routeChoices,route:this.route,microwave:{...this.microwave},flight:{...this.flight},players:Array.from(this.players.values()).map(t=>({id:t.id,name:t.name,isBot:t.isBot,x:Number(t.x.toFixed(4)),y:Number(t.y.toFixed(4)),z:Number(t.z.toFixed(4)),yaw:Number(t.yaw.toFixed(4)),pitch:Number(t.pitch.toFixed(4)),crouching:t.crouching,ack:t.ack,connected:t.connected,held:t.held,colour:t.colour,zone:t.zone,piloting:t.piloting,overboard:t.overboard,arrestedTimer:Number(t.arrestedTimer.toFixed(2)),slapStunTimer:Number(t.slapStunTimer.toFixed(2)),moving:!!(t.forward||t.strafe)})),items:Array.from(this.items.values()).map(t=>({...t})),passengers:this.passengers.map(t=>({...t,need:t.need?{...t.need}:null})),hazards:this.hazards.map(t=>({...t})),projectiles:this.projectiles.map(t=>({...t})),transfers:this.transfers,revision:this.revision,events:e}}};var Xi=class{constructor(){this._stateListeners=[],this._resultListeners=[],this._statusListeners=[]}onState(e){this._stateListeners.push(e)}onResult(e){this._resultListeners.push(e)}onStatus(e){this._statusListeners.push(e)}_emitState(e){for(let t of this._stateListeners)t(e)}_emitResult(e){for(let t of this._resultListeners)t(e)}_emitStatus(e){for(let t of this._statusListeners)t(e)}};var Jr=class extends Xi{constructor(e,t="\u673A\u957F \xB7 \u4F60"){super(),this.config=e,this.selfId=1,this.world=new Zr(e),this.world.attachPlayer(this.selfId,t,!1),this._timer=null}async connect(){this._emitStatus({connected:!0,mode:"local",label:"\u672C\u5730\u5355\u673A \xB7 20Hz \u6743\u5A01\u4EFF\u771F",latencyMs:0}),this._emitState(this.world.snapshot());let e=Math.round(this.config.layout.step*1e3);return this._timer=setInterval(()=>{this.world.step(),this._emitState(this.world.snapshot())},e),{selfId:this.selfId,layout:this.config.layout}}sendInput(e){this.world.applyInput(this.selfId,e)}sendAction(e){let t=this.world.performAction(this.selfId,e);return this._emitResult(t),this._emitState(this.world.snapshot()),t}getInteractionHint(){return this.world.getBestInteraction(this.selfId)}disconnect(){this._timer&&clearInterval(this._timer),this._timer=null}};var Wf=new Set(["boarding","takeoff","cruise","approach","rollout","debrief"]),Xf=new Set(["runway","crash","water","overrun","missed_approach","timeout"]),$f=["throttle","speedKmh","altitudeM","verticalSpeedMps","pitchDeg","rollDeg","headingOffsetKm","lateralOffsetM","distanceRemainingKm","thresholdDistanceM","totalDistanceKm","runwayLengthM","runwayPosM","brakeZoneStartM","brakeZoneEndM","hull","elapsedSec","servedCount","targetServeCount","goArounds"],qf=["doorOpen","braking","autopilot","gearDown","flapsDown","bellyLanding","paused","serviceEnabled"],Dl=new Set(["grab","drop","give","enter_cockpit","leave_cockpit","toggle_door","toggle_autopilot","toggle_gear","restart_flight","microwave","serve_passenger"]);function $i(i){let e=i?.flight;if(i?.protocol!==2||!/^[a-f0-9]{32}$/.test(i?.runId||"")||typeof i?.epoch!="string"||!Wf.has(i.phase)||!Number.isSafeInteger(i.tick)||i.tick<0||!Number.isSafeInteger(i.revision)||i.revision<0||!Array.isArray(i.players)||i.players.length>6||!Array.isArray(i.items)||!i.route||typeof i.route.id!="string"||!e||$f.some(n=>typeof e[n]!="number"||!Number.isFinite(e[n]))||qf.some(n=>typeof e[n]!="boolean")||!i.capabilities||!Array.isArray(i.capabilities.actions)||i.capabilities.actions.some(n=>!Dl.has(n))||!Array.isArray(i.passengers)||!Array.isArray(i.events)||!i.microwave||!["idle","cooking","ready"].includes(i.microwave.state)||!Number.isFinite(i.microwave.timer))throw new Error("V2 \u673A\u8231\u72B6\u6001\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762");let t=new Set;for(let n of i.players){if(!Number.isSafeInteger(n.id)||n.id<=0||t.has(n.id)||typeof n.piloting!="boolean"||![n.x,n.z,n.yaw,n.pitch].every(Number.isFinite))throw new Error("V2 \u6210\u5458\u72B6\u6001\u4E0D\u517C\u5BB9");t.add(n.id)}if(!(e.pilotId===null||t.has(e.pilotId))||i.players.some(n=>n.piloting!==(n.id===e.pilotId)))throw new Error("V2 \u9A7E\u9A76\u5E2D\u72B6\u6001\u4E0D\u517C\u5BB9");if(i.phase==="debrief"&&(!e.report||!Xf.has(e.report.outcome)||!["S","A","B","F"].includes(e.report.grade)))throw new Error("V2 \u7ED3\u7B97\u4E0D\u5B8C\u6574");return{...i,routeChoices:[],currentAirport:i.route.name,day:1,cycleFlight:1,bankCash:0,quota:0,hazards:[],projectiles:[],players:i.players.map(n=>({y:0,zone:"cabin",crouching:!1,isBot:!1,overboard:!1,arrestedTimer:0,slapStunTimer:0,...n})),items:i.items.map(n=>({category:"tool",color:"#facc15",...n})),flight:{roofHatchOpen:!1,roofHatchTorn:!1,roofHatchOpenSec:0,boost:!1,turbulence:0,skyHazard:null,powerOn:!0,seatbeltSign:!0,...e}}}var Yf="flight-coop-v1.0",tn=()=>{throw new Error("\u914D\u9910\u5B9E\u9A8C\u534F\u8BAE\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4")},Qr=i=>typeof i=="number"&&Number.isFinite(i);function Jh(i){(i?.protocol!==3||i.capabilities?.revision!==Yf||i.capabilities.meals!==!0||i.flight?.serviceEnabled!==!0||i.flight.targetServeCount!==2||!Array.isArray(i.items)||i.items.length!==6||!Array.isArray(i.passengers)||i.passengers.length!==2||!i.service||!["preflight","open","paused","closed"].includes(i.service.window)||i.service.ordersTotal!==2||!Number.isInteger(i.service.completed)||i.service.completed<0||i.service.completed>2)&&tn();let e=$i({...i,protocol:2}),t=new Map(e.players.map(c=>[c.id,c])),n=new Set,s=[];for(let c of e.items)(typeof c.id!="string"||n.has(c.id)||!["world","held","microwave","served"].includes(c.location)||typeof c.heated!="boolean"||![c.x,c.y,c.z].every(Qr)||!(c.owner===null||t.has(c.owner))||(c.location==="held"?c.owner===null||t.get(c.owner)?.held!==c.id:c.owner!==null))&&tn(),n.add(c.id),["meal_1","meal_2"].includes(c.id)?(c.kind!==(c.heated?"hot_meal":"meal")&&tn(),s.push(c)):(["microwave","served"].includes(c.location)||c.heated)&&tn();(s.length!==2||e.players.some(c=>c.held!==null&&!e.items.some(h=>h.id===c.held&&h.owner===c.id)))&&tn();let r=i.microwave;(r.durationSec!==10||!Qr(r.timer)||r.timer<0||r.timer>10||!Qr(r.remainingSec)||r.remainingSec<0||r.remainingSec>10)&&tn();let o=s.filter(c=>c.location==="microwave");r.state==="idle"?(r.itemId!==null||r.timer!==0||r.remainingSec!==0||o.length)&&tn():((o.length!==1||o[0].id!==r.itemId)&&tn(),r.state==="cooking"&&(o[0].heated||Math.abs(r.remainingSec-(10-r.timer))>1e-6)&&tn(),r.state==="ready"&&(!o[0].heated||r.timer!==10||r.remainingSec!==0)&&tn());let a=new Set;for(let c of i.passengers)(!["pax_1","pax_2"].includes(c.id)||a.has(c.id)||typeof c.served!="boolean"||![c.x,c.y,c.z,c.reach].every(Qr)||c.reach!==1.85||(c.served?c.need!==null:c.need?.kind!=="hot_meal"))&&tn(),a.add(c.id);let l=i.passengers.filter(c=>c.served).length;return(l!==i.service.completed||l!==i.flight.servedCount||l!==s.filter(c=>c.location==="served").length)&&tn(),i.phase==="debrief"&&(i.flight.report?.servedCount!==l||i.flight.report?.targetServeCount!==2||i.flight.report?.serviceEnabled!==!0)&&tn(),{...e,protocol:3,items:e.items.map(c=>({...c,kind:c.kind==="meal"?"frozen_meal":c.kind})),passengers:i.passengers.map(c=>({...c,bounceY:0,seatX:c.x,wandering:!1,lost:!1,buckled:!0,taped:!1,slapStunTimer:0,stolenCash:0,expression:c.served?"happy":"neutral",bubbleText:c.served?`\u2705 ${c.seatLabel} \u5DF2\u9001\u8FBE`:`\u{1F371} ${c.seatLabel} \u7B49\u70ED\u9910`}))}}var In={revision:"flight-maintenance-v1.0",protocol:4,roomGame:"flight_maintenance",mode:"cloud-flight",releaseFlag:"HUB_FLIGHT_V4_ENABLED",defaultEnabled:!1,drivingBase:"flight-v2.0",layout:{width:5,length:15,radius:.23,speed:2.25},routeId:"flatville",routeDistanceKm:12,inputFields:["forward","pilotBrake","pilotPitch","pilotRoll","pilotThrottle","pitch","runId","seq","strafe","type","yaw"],actions:{grab:{fields:["actionId","item","runId","type"]},drop:{fields:["actionId","runId","type"]},give:{fields:["actionId","runId","target","type"]},enter_cockpit:{fields:["actionId","runId","type"]},leave_cockpit:{fields:["actionId","runId","type"]},toggle_door:{fields:["actionId","runId","type"]},toggle_autopilot:{fields:["actionId","runId","type"]},toggle_gear:{fields:["actionId","runId","type"]},restart_flight:{fields:["actionId","runId","type"]},repair_hazard:{fields:["actionId","hazardId","runId","type"]}},capabilities:{driving:!0,maintenance:!0,meals:!1,crewModels:!1,revision:"flight-maintenance-v1.0"},inventory:{coffee:"coffee",water:"bottle",meal:"meal",parcel:"parcel",pillow:"pillow",wrench:"wrench"},itemLocations:["world","held"],hazard:{id:"leak_1",kind:"cabin_leak",label:"\u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34",tool:"wrench",toolLabel:"\u6273\u624B",x:.55,y:.6,z:2.75,reach:2,hullDps:.2},triggerCruiseSec:10,hazardLimit:1,maintenanceFields:{state:"waiting|active|repaired|ended",planned:"1",spawned:"0|1",repaired:"0|1",cruiseSec:"effective unpaused cruise seconds [0,10]",triggerSec:"10"},repairPolicy:"Only connected non-pilot, in cruise or approach, unpaused, active leak_1, holding owned wrench, horizontal range <=2m, facing dot >=.25 and clear line of sight. Instant server transaction; tool retained; duplicate is ALREADY_REPAIRED.",newErrors:["MAINTENANCE_NOT_OPEN","MAINTENANCE_PAUSED","HAZARD_NOT_FOUND","WRONG_TOOL","ALREADY_REPAIRED"],lifecycle:"One fault per run. Timer and damage stop when paused or debrief. Reconnect grace 10s preserves item; expiry drops to safe recoverable world point. Restart host-only in debrief resets tool, hazard, timers, ownership and runId.",reportFields:["maintenanceEnabled","hazardsFixed","hazardsTotal","plannedHazards"],grading:"Original driving grade/outcome retained; maintenance counts reported independently; no money or meal service in this experiment.",disabled:["slap","throw","use_tool","jump","toggle_seatbelt","select_route","buy_auto_mop","microwave","serve_passenger","overboard","weather","economy"]};var Zf=In.revision,jr=new Set(Object.keys(In.actions)),_n=()=>{throw new Error("\u7EF4\u4FEE\u5B9E\u9A8C\u534F\u8BAE\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4")},jt=(i,e,t)=>typeof i=="number"&&Number.isFinite(i)&&i>=e&&i<=t,Qh=i=>Number.isInteger(i)&&i>=0&&i<=1;function jh(i){(!i||Object.keys(In.layout).some(e=>i[e]!==In.layout[e])||!Array.isArray(i.colliders)||i.colliders.length>64||!i.stations)&&_n();for(let e of i.colliders)(!jt(e.x,-2.5,2.5)||!jt(e.z,-7.5,7.5)||!jt(e.width,.01,5)||!jt(e.depth,.01,15))&&_n();for(let e of["pilotSeat","cabinDoor","microwave"]){let t=i.stations[e];(!t||!jt(t.x,-2.5,2.5)||!jt(t.y,0,2.65)||!jt(t.z,-7.5,7.5)||!jt(t.reach,.1,3))&&_n()}return i}function eu(i){let e=i?.capabilities,t=i?.maintenance,n=i?.flight;(i?.protocol!==4||e?.revision!==Zf||e.driving!==!0||e.maintenance!==!0||e.meals!==!1||e.crewModels!==!1||!Array.isArray(e.actions)||e.actions.length!==jr.size||new Set(e.actions).size!==e.actions.length||e.actions.some(l=>!jr.has(l))||Object.keys(e).some(l=>!["driving","maintenance","meals","crewModels","revision","actions"].includes(l))||i.route?.id!==In.routeId||i.route?.skyTheme!=="sunny"||i.route?.distanceKm!==12||!t||t.planned!==1||!Qh(t.spawned)||!Qh(t.repaired)||t.repaired>t.spawned||t.triggerSec!==10||!jt(t.cruiseSec,0,10)||t.spawned===1&&t.cruiseSec!==10||t.spawned===0&&t.cruiseSec>=10||!n||n.maintenanceEnabled!==!0||n.hazardsFixed!==t.repaired||n.hazardsTotal!==t.spawned||n.plannedHazards!==1||n.serviceEnabled!==!1||n.servedCount!==0||n.targetServeCount!==0||i.microwave?.state!=="idle"||i.microwave?.timer!==0||!Array.isArray(i.passengers)||i.passengers.length!==0||!Array.isArray(i.events)||i.events.length!==0||!Array.isArray(i.hazards)||i.hazards.length!==t.spawned-t.repaired||!Array.isArray(i.items)||i.items.length!==6||!Array.isArray(i.players))&&_n();let s=t.repaired?"repaired":i.phase==="debrief"?"ended":t.spawned?"active":"waiting";t.state!==s&&_n();for(let l of i.hazards)(!l||Object.keys(In.hazard).some(c=>l[c]!==In.hazard[c]))&&_n();let r=$i({...i,protocol:2,capabilities:{...e,actions:e.actions.filter(l=>l!=="repair_hazard")}}),o=new Map(i.players.map(l=>[l.id,l])),a=new Map;for(let l of i.items)(!l||!Object.hasOwn(In.inventory,l.id)||a.has(l.id)||l.kind!==In.inventory[l.id]||typeof l.name!="string"||!l.name.length||l.name.length>80||!jt(l.x,-2.3,2.3)||!jt(l.z,-7.3,7.3)||!jt(l.y,0,2.65)||!["world","held"].includes(l.location)||!(l.owner===null||Number.isSafeInteger(l.owner)&&o.has(l.owner))||l.owner!==null!=(l.location==="held"))&&_n(),a.set(l.id,l);for(let l of i.players)(typeof l.name!="string"||l.name.length>150||typeof l.connected!="boolean"||l.y!==0||!jt(l.x,-2.3,2.3)||!jt(l.z,-7.3,7.3)||!Number.isSafeInteger(l.ack)||l.ack<0||l.ack>=2**31||!(l.held===null||a.has(l.held))||l.held!==null&&a.get(l.held).owner!==l.id)&&_n();for(let l of a.values()){let c=i.players.filter(h=>h.held===l.id);(c.length!==(l.owner===null?0:1)||l.owner!==null&&c[0]?.id!==l.owner)&&_n()}if(i.phase==="debrief"){let l=n.report;(n.paused||l?.maintenanceEnabled!==!0||l.hazardsFixed!==t.repaired||l.hazardsTotal!==t.spawned||l.plannedHazards!==1)&&_n()}else n.report!==null&&_n();return{...r,protocol:4,capabilities:e,maintenance:{...t},hazards:i.hazards.map(l=>({...l}))}}var Jf={replaced:"\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u7A97\u53E3\u8FDB\u5165\u673A\u8231\uFF0C\u8BF7\u6BCF\u4EBA\u4F7F\u7528\u72EC\u7ACB\u8D26\u53F7",access_denied:"\u767B\u5F55\u6216\u623F\u95F4\u6743\u9650\u5DF2\u5931\u6548\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4",unavailable:"\u8BA4\u8BC1\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"},Qf=.05,eo=class extends Xi{constructor(e,t,n={}){if(super(),this.cabinConfig=e,this.gameConfig=t,this.connectTimeoutMs=n.connectTimeoutMs??8e3,this.ticketTimeoutMs=n.ticketTimeoutMs??2e4,this.selfId=e.self,this.protocol=e.protocol??(e.mode==="cloud-flight"?2:1),[3,4].includes(this.protocol)&&e.mode!=="cloud-flight")throw new Error("\u5B9E\u9A8C\u623F\u914D\u7F6E\u4E0D\u517C\u5BB9");if(![1,2,3,4].includes(this.protocol)||e.mode&&e.mode!==(this.protocol!==1?"cloud-flight":"cloud-training"))throw new Error("\u623F\u95F4\u4E0E\u5BA2\u6237\u7AEF\u7248\u672C\u4E0D\u517C\u5BB9");this.nextActionId=1,this.pendingActions=new Map,this.ws=null,this.ended=!1,this.welcomed=!1,this.lastSnapshot=null,this.pending=[],this.predicted=null,this.rendered=new Map}_status(e,t=!1,n={}){this._emitStatus({mode:"cloud",connected:t,label:e,latencyMs:null,...n})}async connect(){if(this.ws||this.ticketController)throw new Error("\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u65B0\u8FDE\u63A5");this._status("\u6B63\u5728\u7533\u8BF7\u767B\u673A\u7968\u636E\u2026",!1,{startupStage:"ticket"}),this.ticketController=new AbortController;let e=setTimeout(()=>this.ticketController.abort(),this.ticketTimeoutMs),t;try{let n=document.querySelector("#session-form input[name=csrfmiddlewaretoken]")?.value;if(!n)throw new Error("\u7F3A\u5C11\u767B\u5F55\u9A8C\u8BC1\u4FE1\u606F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4");let s=await fetch(this.cabinConfig.ticketUrl,{method:"POST",credentials:"same-origin",redirect:"error",headers:{"X-CSRFToken":n},signal:this.ticketController.signal});if(!s.ok)throw new Error(`\u767B\u673A\u9A8C\u8BC1\u5931\u8D25 (${s.status})\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4\u91CD\u8BD5`);if(t=await s.json(),t.protocol!==this.protocol||typeof t.ticket!="string")throw new Error("\u8054\u673A\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762")}catch(n){this.ended=!0;let s=n.name==="AbortError"?"\u767B\u673A\u9A8C\u8BC1\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5":n.message;throw this._status(s),new Error(s)}finally{clearTimeout(e)}if(this.ended)throw new Error("\u8FDE\u63A5\u5DF2\u53D6\u6D88");return new Promise((n,s)=>{let r=!1,o=l=>{r||(r=!0,this.ended=!0,this._clearTimers(),this._status(l),this.ws?.close(),s(new Error(l)))};this.cancelConnect=()=>o("\u8FDE\u63A5\u5DF2\u53D6\u6D88"),this.connectTimer=setTimeout(()=>o("\u673A\u8231\u63E1\u624B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),this.connectTimeoutMs);let a=location.protocol==="https:"?"wss:":"ws:";this._status("\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",!1,{startupStage:"socket"}),this.ws=new WebSocket(`${a}//${location.host}${this.cabinConfig.socketPath}`),this.ws.onopen=()=>{this.ended||(this._status("\u6B63\u5728\u8FDE\u63A5\u540C\u8231\u673A\u7EC4\u2026",!1,{startupStage:"handshake"}),this.ws.send(JSON.stringify({type:"hello",protocol:this.protocol,ticket:t.ticket})))},this.ws.onmessage=({data:l})=>{let c;try{c=JSON.parse(l)}catch{return}if(!(!c||typeof c!="object"||this.ended)){if(c.type==="session_end"){this.endReason=c.reason||"ended";let h=Jf[this.endReason]||"\u672C\u6B21\u8FDE\u63A5\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4";if(!r){o(h);return}this.ended=!0,this._clearTimers(),this.pending=[],this._status(h,!1,{terminal:!0,reason:this.endReason}),this.ws.close();return}if(c.type==="welcome"&&!r){if(c.protocol!==this.protocol||c.self!==this.selfId||!c.layout||!Array.isArray(c.state?.players)||!Array.isArray(c.state?.items)){o("\u673A\u8231\u6570\u636E\u6216\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");return}if(this.protocol===4)try{jh(c.layout)}catch(h){o(h.message);return}this.layout=c.layout;try{this._acceptState(c.state)}catch(h){o(h.message);return}this.welcomed=!0,r=!0,clearTimeout(this.connectTimer),this._status(this._roomLabel(),!0),this._startPing(),n({selfId:this.selfId,layout:this.layout,protocol:this.protocol});return}if(this.welcomed)if(c.type==="state"&&Array.isArray(c.players)&&Array.isArray(c.items))try{this._acceptState(c)}catch(h){this._status(h.message),this.disconnect()}else if(c.type==="result")if(this.protocol===1||c.actionId===null)this._emitResult(c);else{let h=this.pendingActions.get(c.actionId);h&&h.runId===c.runId&&h.type===c.actionType&&(this.pendingActions.delete(c.actionId),this._emitResult(c))}else c.type==="pong"&&c.time===this.pingSentAt&&this._status(this._roomLabel(),!0,{latencyMs:Math.max(0,Math.round(performance.now()-c.time))})}},this.ws.onerror=()=>{r||o("\u673A\u8231\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},this.ws.onclose=()=>{if(this._clearTimers(),!r){o("\u8FDE\u63A5\u5728\u767B\u673A\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5");return}this.ended=!0,this.pending=[],this.endReason||this._status("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u70B9\u51FB\u91CD\u65B0\u8FDE\u63A5")}})}_clearTimers(){clearTimeout(this.connectTimer),clearInterval(this.pingTimer)}_roomLabel(){return`${this.protocol===4?"\u7EF4\u4FEE\u5B9E\u9A8C":this.protocol===3?"\u914D\u9910\u5B9E\u9A8C":this.protocol===2?"\u77ED\u9014\u822A\u73ED":"\u4E91\u7AEF\u8BAD\u7EC3"} \xB7 \u623F\u95F4 ${this.cabinConfig.code}`}_startPing(){let e=()=>{if(!this.ended){if(performance.now()-this.lastStateAt>8e3){this.endReason="stale",this._status("\u540C\u6B65\u8D85\u65F6\uFF0C\u5DF2\u6682\u505C\u64CD\u4F5C\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5"),this.disconnect();return}this.pingSentAt=performance.now(),this._send({type:"ping",time:this.pingSentAt})}};e(),this.pingTimer=setInterval(e,3e3)}_send(e){return this.ended||!this.welcomed||this.ws?.readyState!==WebSocket.OPEN||this.ws.bufferedAmount>=32768?!1:(this.ws.send(JSON.stringify(e)),!0)}canSendInput(){return!this.ended&&this.welcomed&&performance.now()-this.lastStateAt<1200}sendInput(e){if(!this.canSendInput())return!1;let t={type:"input",seq:e.seq,forward:e.forward??0,strafe:e.strafe??0,yaw:e.yaw??0,pitch:e.pitch??0};return this.protocol!==1&&Object.assign(t,{runId:this.lastSnapshot.runId,pilotThrottle:e.pilotThrottle??0,pilotPitch:e.pilotPitch??0,pilotRoll:e.pilotRoll??0,pilotBrake:e.pilotBrake??!1}),this._send(t)?(this.pending.push(t),this.pending.length>100&&this.pending.shift(),this._predict(this.predicted,t),!0):!1}sendAction(e){if(!this.canSendInput())return!1;if(this.protocol!==1){if(!(this.protocol===4?jr:Dl).has(e.type)||!this.lastSnapshot.capabilities.actions.includes(e.type)||this.pendingActions.size>=64||this.nextActionId>=2**31)return!1;let t={type:e.type,actionId:this.nextActionId,runId:this.lastSnapshot.runId};if(e.type==="grab"){if(typeof e.item!="string")return!1;t.item=e.item}if(e.type==="give"){if(!Number.isInteger(e.target))return!1;t.target=e.target}if(e.type==="serve_passenger"){if(typeof e.targetId!="string")return!1;t.targetId=e.targetId}if(e.type==="repair_hazard"){if(typeof e.hazardId!="string"||e.hazardId.length<1||e.hazardId.length>64)return!1;t.hazardId=e.hazardId}return this._send(t)?(this.pendingActions.set(t.actionId,t),this.nextActionId++,!0):!1}return e.type==="grab"&&typeof e.item=="string"?this._send({type:"grab",item:e.item}):e.type==="drop"?this._send({type:"drop"}):e.type==="give"&&Number.isInteger(e.target)?this._send({type:"give",target:e.target}):!1}_acceptState(e){this.protocol!==1&&this.lastSnapshot&&e.runId!==this.lastSnapshot.runId&&(this.pending=[],this.rendered.clear(),this.pendingActions.clear()),this.lastStateAt=performance.now(),this.lastSnapshot=this._normalizeState(e);let t=this.lastSnapshot.players.find(n=>n.id===this.selfId);if(t){this.predicted={x:t.x,z:t.z},this.pending=this.pending.filter(n=>n.seq>t.ack);for(let n of this.pending)this._predict(this.predicted,n)}this._emitState(this.lastSnapshot)}_predict(e,t){if(!e||!this.layout||this.protocol!==1&&this.lastSnapshot?.players.find(c=>c.id===this.selfId)?.piloting)return;let n=this.layout,s=n.radius,r=(c,h)=>{if(Math.abs(c)>n.width/2-s-.06||Math.abs(h)>n.length/2-s-.16)return!1;for(let u of n.colliders){let d=Math.max(u.x-u.width/2,Math.min(c,u.x+u.width/2)),f=Math.max(u.z-u.depth/2,Math.min(h,u.z+u.depth/2));if((c-d)**2+(h-f)**2<s**2)return!1}return!this.lastSnapshot.players.some(u=>u.id!==this.selfId&&(c-u.x)**2+(h-u.z)**2<(s*2)**2)},o=n.speed*Qf/Math.max(1,Math.hypot(t.forward,t.strafe)),a=(-Math.sin(t.yaw)*t.forward+Math.cos(t.yaw)*t.strafe)*o,l=(-Math.cos(t.yaw)*t.forward-Math.sin(t.yaw)*t.strafe)*o;r(e.x+a,e.z)&&(e.x+=a),r(e.x,e.z+l)&&(e.z+=l)}getRenderState(e,t){if(!this.lastSnapshot)return null;let n=this.lastSnapshot.players.map(s=>{let r=s.id===this.selfId&&this.predicted||s,o=this.rendered.get(s.id);(!o||Math.hypot(o.x-r.x,o.z-r.z)>1.5)&&(o={x:r.x,z:r.z});let a=Math.min(1,e*18);return o.x+=(r.x-o.x)*a,o.z+=(r.z-o.z)*a,this.rendered.set(s.id,o),{...s,...o,...s.id===this.selfId&&t?{yaw:t.yaw,pitch:t.pitch}:{}}});for(let s of this.rendered.keys())n.some(r=>r.id===s)||this.rendered.delete(s);return{...this.lastSnapshot,players:n}}getInteractionHint(e=null){if(!this.canSendInput()||!this.lastSnapshot)return null;let t=this.lastSnapshot.players.find(o=>o.id===this.selfId);if(!t)return null;let n=e?.yaw??t.yaw,s=(o,a)=>{let l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c);return h<=a&&(h<.2||(-Math.sin(n)*l-Math.cos(n)*c)/h>=.25)};if(t.held){let o=this.lastSnapshot.players.filter(a=>a.id!==t.id&&a.connected&&!a.held&&s(a,1.7)).sort((a,l)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(l.x-t.x,l.z-t.z))[0];return o?{type:"give",target:o.id,label:`\u6309 [G] \u9012\u7ED9 ${o.name}`}:null}let r=this.lastSnapshot.items.filter(o=>o.owner===null&&s(o,1.85)).sort((o,a)=>Math.hypot(o.x-t.x,o.z-t.z)-Math.hypot(a.x-t.x,a.z-t.z))[0];return r?{type:"grab",item:r.id,label:`\u6309 [E] \u62FF\u8D77 ${r.name}`}:null}_normalizeState(e){if(this.protocol===4)return eu(e);if(this.protocol===3)return Jh(e);if(this.protocol===2)return $i(e);if(!e||e.flight)return e;let t=this.gameConfig?.routes?.airports?.[0]||{id:"flatville",name:"\u4E91\u7AEF\u8054\u673A\u6D4B\u8BD5\u673A\u8231",shortName:"Cloud Cabin",skyTheme:"sunny",distanceKm:24,runwayLengthM:920,mountainHeightM:0},n=(e.items||[]).map(r=>({kind:r.kind||r.id||"pillow",category:r.category||"tool",color:r.color||"#facc15",...r})),s=(e.players||[]).map(r=>({y:0,zone:"cabin",piloting:!1,overboard:!1,crouching:!1,isBot:!1,arrestedTimer:0,slapStunTimer:0,...r}));return{type:"state",epoch:e.epoch||"",tick:e.tick||0,phase:"boarding",day:1,cycleFlight:1,bankCash:0,quota:this.gameConfig?.routes?.quotas?.[0]||1500,currentAirport:t.name,routeChoices:[],route:t,microwave:{state:"idle",timer:0},flight:{doorOpen:!1,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,distanceRemainingKm:t.distanceKm,totalDistanceKm:t.distanceKm,runwayLengthM:t.runwayLengthM,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:760,bellyLanding:!1,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!1,seatbeltSign:!0,powerOn:!0,turbulence:0,skyHazard:null,warning:null,elapsedSec:(e.tick||0)*.05,report:null},players:s,items:n,passengers:[],hazards:[],projectiles:[],transfers:e.transfers||0,revision:e.revision||0,events:[]}}disconnect(){this.ended=!0,this.pending=[],this.pendingActions.clear(),this._clearTimers(),this.ticketController?.abort(),this.cancelConnect?.(),this.ws&&this.ws.readyState<WebSocket.CLOSING&&this.ws.close()}};var ku=0,_c=1,zu=2;var Ui=1,Hu=2,Ts=3,xi=0,Qt=1,Xt=2,Oi=0,As=1,yc=2,vc=3,Mc=4,Gu=5;var Bi=100,Vu=101,Wu=102,Xu=103,$u=104,qu=200,Yu=201,Ku=202,Zu=203,bc=204,Sc=205,Ju=206,Qu=207,ju=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Fo=0,Uo=1,Oo=2,ds=3,Bo=4,ko=5,zo=6,Ho=7,Ec=0,od=1,ad=2,zn=0,wc=1,Tc=2,Ac=3,Rc=4,Cc=5,Ic=6,Pc=7;var Lc=300,ni=301,_i=302,Pr=303,Lr=304,Jn=1e3,Dn=1001,Go=1002,Tt=1003,ga=1004;var Dc=1005;var Kt=1006,ld=1007;var ki=1008;var en=1009,Nc=1010,Fc=1011,Rs=1012,xa=1013,wn=1014,cn=1015,Tn=1016,_a=1017,ya=1018,zi=1020,Uc=35902,Oc=35899,Bc=1021,kc=1022,An=1023,Fn=1026,Hn=1027,va=1028,Ma=1029,yi=1030,ba=1031;var Sa=1033,Dr=33776,Nr=33777,Fr=33778,Ur=33779,Ea=35840,wa=35841,Ta=35842,Aa=35843,Ra=36196,Ca=37492,Ia=37496,Pa=37488,La=37489,Or=37490,Da=37491,Na=37808,Fa=37809,Ua=37810,Oa=37811,Ba=37812,ka=37813,za=37814,Ha=37815,Ga=37816,Va=37817,Wa=37818,Xa=37819,$a=37820,qa=37821,Ya=36492,Ka=36494,Za=36495,Ja=36283,Qa=36284,Br=36285,ja=36286;var Qs=2300,Vo=2301,Do=2302,oc=2303,ac=2400,lc=2401,cc=2402;var cd=3200;var el=0,hd=1,ii="",Ct="srgb",js="srgb-linear",er="linear",mt="srgb";var No=7680;var ud=519,dd=512,fd=513,pd=514,zc=515,md=516,gd=517,Hc=518,Gc=519,Vc=35044;var Wc="300 es",un=2e3,fs=2001;function jf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=tr("canvas");return i.style.display="block",i}var tu={},ps=null;function nr(...i){let e="THREE."+i.shift();ps?ps("log",e,...i):console.log(e,...i)}function _d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=_d(i);let e="THREE."+i.shift();if(ps)ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=_d(i);let e="THREE."+i.shift();if(ps)ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nn(...i){let e=i.join(" ");e in tu||(tu[e]=!0,We(...i))}function yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[Fo]:Fo,[Oo]:zo,[Bo]:Bo,[ds]:ko,[Uo]:Uo,[zo]:Oo,[Ho]:Ho,[ko]:ds},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Ys=Math.PI/180,ms=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e){return(i%e+e)%e}function np(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ip(i,e,t){return i!==e?(t-i)/(e-i):0}function Ks(i,e,t){return(1-t)*i+t*e}function sp(i,e,t,n){return Ks(i,e,1-Math.exp(-t*n))}function rp(i,e=1){return e-Math.abs(Xc(i,e*2)-e)}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cp(i,e){return i+Math.random()*(e-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(nu=i);let e=nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(i){return i*Ys}function fp(i){return i*ms}function pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function kr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $c(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function qc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vi={DEG2RAD:Ys,RAD2DEG:ms,generateUUID:si,clamp:rt,euclideanModulo:Xc,mapLinear:np,inverseLerp:ip,lerp:Ks,damp:sp,pingpong:rp,smoothstep:op,smootherstep:ap,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:kr,setQuaternionFromProperEuler:gp,normalize:qc,denormalize:$c},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*y;p<0&&(d=-d,f=-f,m=-m,y=-y,p=-p);let x=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new U,iu=new On,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],p=s[3],x=s[6],v=s[1],E=s[4],_=s[7],b=s[2],M=s[5],g=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*p+a*E+l*M,r[6]=o*x+a*_+l*g,r[1]=c*y+h*v+u*b,r[4]=c*p+h*E+u*M,r[7]=c*x+h*_+u*g,r[2]=d*y+f*v+m*b,r[5]=d*p+f*E+m*M,r[8]=d*x+f*_+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Ke,su=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:e,whitePoint:n,transfer:er,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var lt=xp();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=tr("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var yp=0,Ol=new U,Zt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Kt,o=ki,a=An,l=en,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=si(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Lc;Zt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,b=(x+1)/2,M=(h+d)/4,g=(u+y)/4,S=(m+p)/4;return E>_&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=g/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,y,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=y,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,Mp)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ai.crossVectors(n,nn),ai.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ai.crossVectors(n,nn)),ai.normalize(),to.crossVectors(nn,ai),s[0]=ai.x,s[4]=to.x,s[8]=nn.x,s[1]=ai.y,s[5]=to.y,s[9]=nn.y,s[2]=ai.z,s[6]=to.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],x=n[14],v=n[3],E=n[7],_=n[11],b=n[15],M=s[0],g=s[4],S=s[8],C=s[12],A=s[1],L=s[5],O=s[9],I=s[13],B=s[2],H=s[6],X=s[10],z=s[14],ee=s[3],Y=s[7],k=s[11],ie=s[15];return r[0]=o*M+a*A+l*B+c*ee,r[4]=o*g+a*L+l*H+c*Y,r[8]=o*S+a*O+l*X+c*k,r[12]=o*C+a*I+l*z+c*ie,r[1]=h*M+u*A+d*B+f*ee,r[5]=h*g+u*L+d*H+f*Y,r[9]=h*S+u*O+d*X+f*k,r[13]=h*C+u*I+d*z+f*ie,r[2]=m*M+y*A+p*B+x*ee,r[6]=m*g+y*L+p*H+x*Y,r[10]=m*S+y*O+p*X+x*k,r[14]=m*C+y*I+p*z+x*ie,r[3]=v*M+E*A+_*B+b*ee,r[7]=v*g+E*L+_*H+b*Y,r[11]=v*S+E*O+_*X+b*k,r[15]=v*C+E*I+_*z+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],x=e[15],v=l*f-c*d,E=a*f-c*u,_=a*d-l*u,b=o*f-c*h,M=o*d-l*h,g=o*u-a*h;return t*(y*v-p*E+x*_)-n*(m*v-p*b+x*M)+s*(m*E-y*b+x*g)-r*(m*_-y*M+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],x=e[15],v=t*a-n*o,E=t*l-s*o,_=t*c-r*o,b=n*l-s*a,M=n*c-r*a,g=s*c-r*l,S=h*y-u*m,C=h*p-d*m,A=h*x-f*m,L=u*p-d*y,O=u*x-f*y,I=d*x-f*p,B=v*I-E*O+_*L+b*A-M*C+g*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(a*I-l*O+c*L)*H,e[1]=(s*O-n*I-r*L)*H,e[2]=(y*g-p*M+x*b)*H,e[3]=(d*M-u*g-f*b)*H,e[4]=(l*A-o*I-c*C)*H,e[5]=(t*I-s*A+r*C)*H,e[6]=(p*_-m*g-x*E)*H,e[7]=(h*g-d*_+f*E)*H,e[8]=(o*O-a*A+c*S)*H,e[9]=(n*A-t*O-r*S)*H,e[10]=(m*M-y*_+x*v)*H,e[11]=(u*_-h*M-f*v)*H,e[12]=(a*C-o*L-l*S)*H,e[13]=(t*L-n*C+s*S)*H,e[14]=(y*E-m*b-p*v)*H,e[15]=(h*b-u*E+d*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,p=o*u,x=a*u,v=l*c,E=l*h,_=l*u,b=n.x,M=n.y,g=n.z;return s[0]=(1-(y+x))*b,s[1]=(f+_)*b,s[2]=(m-E)*b,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+x))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+E)*g,s[9]=(p-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yi.set(s[0],s[1],s[2]).length(),a=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yn.copy(this);let c=1/o,h=1/a,u=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===un)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===fs)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===un)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===fs)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new U,yn=new gt,vp=new U(0,0,0),Mp=new U(1,1,1),ai=new U,to=new U,nn=new U,ou=new gt,au=new On,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bp=0,lu=new U,Ki=new On,Xn=new gt,no=new U,Bs=new U,Sp=new U,Ep=new On,cu=new U(1,0,0),hu=new U(0,1,0),uu=new U(0,0,1),du={type:"added"},wp={type:"removed"},Zi={type:"childadded",child:null},Bl={type:"childremoved",child:null},kl=!0,zl=!0,Ot=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Qn,n=new On,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ke}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Bs,no,this.up):Xn.lookAt(no,Bs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Ot.DEFAULT_UP=new U(0,1,0);var Qe=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),x=this._getHandJoint(c,y);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Xc(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hl(o,r,e+1/3),this.g=Hl(o,r,e),this.b=Hl(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return lt.workingToColorSpace(Vt.copy(this),e),Math.round(rt(Vt.r*255,0,255))*65536+Math.round(rt(Vt.g*255,0,255))*256+Math.round(rt(Vt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ct){lt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(Ti),vn.s===0&&(vn.h=Ti.h),Ti.s===0&&(Ti.h=vn.h);let n=Ks(vn.h,Ti.h,t),s=Ks(vn.s,Ti.s,t),r=Ks(vn.l,Ti.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new tt;tt.NAMES=Md;var rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var or=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mn=new U,$n=new U,Gl=new U,qn=new U,Ji=new U,Qi=new U,fu=new U,Vl=new U,Wl=new U,Xl=new U,$l=new Mt,ql=new Mt,Yl=new Mt,_s=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),$n.subVectors(n,t),Gl.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot($n),l=Mn.dot(Gl),c=$n.dot($n),h=$n.dot(Gl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $l.setScalar(0),ql.setScalar(0),Yl.setScalar(0),$l.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($l,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),$n.subVectors(e,t),Mn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Mn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),Qi.subVectors(r,n),Vl.subVectors(e,n);let l=Ji.dot(Vl),c=Qi.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,s);let h=Ji.dot(Wl),u=Qi.dot(Wl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ji,o);Xl.subVectors(e,r);let f=Ji.dot(Xl),m=Qi.dot(Xl);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qi,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return fu.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(fu,a);let x=1/(p+y+d);return o=y*x,a=d*x,t.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ks),so.subVectors(this.max,ks),ji.subVectors(e.a,ks),es.subVectors(e.b,ks),ts.subVectors(e.c,ks),!Kl(Ap,ji,es,ts,so)))return!1;li.subVectors(es,ji),ci.subVectors(ts,es),Ai.subVectors(ji,ts);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ai.z,Ai.y,li.z,0,-li.x,ci.z,0,-ci.x,Ai.z,0,-Ai.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ai.y,Ai.x,0];return Kl(t,ji,es,ts,so)?(ro.crossVectors(li,ci),t=[ro.x,ro.y,ro.z],Kl(t,ji,es,ts,so)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,io=new Bn,ji=new U,es=new U,ts=new U,li=new U,ci=new U,Ai=new U,ks=new U,so=new U,ro=new U,Ri=new U,Ap=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pt=new U,oo=new he,Rp=0,dn=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$c(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qc(e,this.array)}};var ar=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=new Bn,zs=new U,Zl=new U,ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Zl)),this.expandByPoint(zs.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,hn=new gt,Jl=new Ot,ns=new U,sn=new Bn,Hs=new Bn,Pn=new U,ao=new U,lo=new U,Bt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jf(e)?lr:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,sn.min),lo.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(ao.addVectors(sn.min,Hs.min),lo.addVectors(sn.max,Hs.max),sn.expandByPoint(ao),sn.expandByPoint(lo)):(sn.expandByPoint(Hs.min),sn.expandByPoint(Hs.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pn.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Pn.add(ns)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let h=new U,u=new U,d=new U,f=new he,m=new he,y=new he,p=new U,x=new U;function v(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(O),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(O),a[C].add(p),a[A].add(p),a[L].add(p),l[C].add(x),l[A].add(x),l[L].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,A=E.length;C<A;++C){let L=E[C],O=L.start,I=L.count;for(let B=O,H=Math.min(e.count,O+I);B<H;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new U,b=new U,M=new U,g=new U;function S(C){M.fromBufferAttribute(s,C),g.copy(M);let A=a[C];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),b.crossVectors(g,A);let O=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yt=new U,cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$c(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qc(e,this.data.array)}},Ql=new U,Pp=new U,Lp=new Ke,Sn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dp=0,jn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=si(),this.name="",this.type="Material",this.blending=As,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,Gs=new U,ss=new U,rs=new U,os=new he,Vs=new he,bd=new gt,co=new U,Ws=new U,ho=new U,mu=new he,jl=new he,gu=new he,ys=class extends Ot{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qo(t,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new cr(n,3,0,!1)),is.setAttribute("uv",new cr(n,2,3,!1))}this.geometry=is,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;uo(co.set(-.5,-.5,0),rs,o,ss,s,r),uo(Ws.set(.5,-.5,0),rs,o,ss,s,r),uo(ho.set(.5,.5,0),rs,o,ss,s,r),mu.set(0,0),jl.set(1,0),gu.set(1,1);let a=e.ray.intersectTriangle(co,Ws,ho,!1,Gs);if(a===null&&(uo(Ws.set(-.5,.5,0),rs,o,ss,s,r),jl.set(0,1),a=e.ray.intersectTriangle(co,ho,Ws,!1,Gs),a===null))return;let l=e.ray.origin.distanceTo(Gs);l<e.near||l>e.far||t.push({distance:l,point:Gs.clone(),uv:_s.getInterpolation(Gs,co,Ws,ho,mu,jl,gu,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uo(i,e,t,n,s,r){os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Vs.x=r*os.x-s*os.y,Vs.y=s*os.x+r*os.y):Vs.copy(os),i.copy(e),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(bd)}var Kn=new U,ec=new U,fo=new U,po=new U,Yo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ec.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(ec);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fo),a=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ec).addScaledVector(fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,x=n.x-o.x,v=n.y-o.y,E=n.z-o.z,_=Math.abs(l),b=Math.abs(c),M=Math.abs(h),g,S,C,A,L,O,I,B,H,X,z,ee;if(_>=b&&_>=M?(C=l,O=u,H=m,ee=x,l>=0?(g=c,S=h,A=d,L=f,I=y,B=p,X=v,z=E):(g=h,S=c,A=f,L=d,I=p,B=y,X=E,z=v)):b>=M?(C=c,O=d,H=y,ee=v,c>=0?(g=h,S=l,A=f,L=u,I=p,B=m,X=E,z=x):(g=l,S=h,A=u,L=f,I=m,B=p,X=x,z=E)):(C=h,O=f,H=p,ee=E,h>=0?(g=l,S=c,A=u,L=d,I=m,B=y,X=x,z=v):(g=c,S=l,A=d,L=u,I=y,B=m,X=v,z=x)),C===0)return null;let Y=g/C,k=S/C,ie=1/C,se=A-Y*O,Be=L-k*O,K=I-Y*H,pe=B-k*H,Se=X-Y*ee,Fe=z-k*ee,de=Se*pe-Fe*K,Re=se*Fe-Be*Se,ft=K*Be-pe*se;if(s){if(de<0||Re<0||ft<0)return null}else if((de<0||Re<0||ft<0)&&(de>0||Re>0||ft>0))return null;let Ie=de+Re+ft;if(Ie===0)return null;let Ce=ie*(de*O+Re*H+ft*ee);return(Ie>0?Ce<0:Ce>0)?null:this.at(Ce/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xu=new gt,Ci=new Yo,mo=new ui,_u=new U,go=new U,xo=new U,_o=new U,yu=new U,vu=new U,Mu=new U,yo=new he,vo=new he,Mo=new he,tc=new Mt,bo=new Mt,bu=new U,So=new U,F=class extends Ot{constructor(e=new Bt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){bo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(tc.fromBufferAttribute(o[c],t),a?bo.addScaledVector(tc,u):bo.addScaledVector(tc.sub(n),u))}n.add(bo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(mo.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(mo,_u)===null||Ci.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(xu.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],x=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,b=E;_<b;_+=3){let M=a.getX(_),g=a.getX(_+1),S=a.getX(_+2);s=Eo(this,x,e,n,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let v=a.getX(p),E=a.getX(p+1),_=a.getX(p+2);s=Eo(this,o,e,n,c,h,u,v,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],x=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,b=E;_<b;_+=3){let M=_,g=_+1,S=_+2;s=Eo(this,x,e,n,c,h,u,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let v=p,E=p+1,_=p+2;s=Eo(this,o,e,n,c,h,u,v,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Np(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:i}}function Eo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,go),i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",c,_o);let h=Np(i,e,t,n,go,xo,_o,bu);if(h){let u=new U;_s.getBarycoord(bu,go,xo,_o,u),s&&(i.getVertexAttribute("uv",a,yo),i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,Mo),h.uv=new he().addScaledVector(yo,u.x).addScaledVector(vo,u.y).addScaledVector(Mo,u.z)),r&&(i.getVertexAttribute("uv1",a,yo),i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,Mo),h.uv1=new he().addScaledVector(yo,u.x).addScaledVector(vo,u.y).addScaledVector(Mo,u.z)),o&&(i.getVertexAttribute("normal",a,yu),i.getVertexAttribute("normal",l,vu),i.getVertexAttribute("normal",c,Mu),h.normal=new U().addScaledVector(yu,u.x).addScaledVector(vu,u.y).addScaledVector(Mu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};_s.getNormal(go,xo,_o,d.normal),h.face=d,h.barycoord=u}return h}var hr=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tt,h=Tt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new gt,Su=new gt,wo=[],Eu=new Bn,Fp=new gt,Xs=new F,$s=new ui,vs=class extends F{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Eu.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),$s.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),Su.multiplyMatrices(n,as),Xs.matrixWorld=Su,Xs.raycast(e,wo);for(let o=0,a=wo.length;o<a;o++){let l=wo[o];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,va,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new ui,Up=new he(.5,.5),To=new U,di=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],x=r[11],v=r[12],E=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,x-m,b-v).normalize(),s[1].setComponents(c+o,f+h,x+m,b+v).normalize(),s[2].setComponents(c+a,f+u,x+y,b+E).normalize(),s[3].setComponents(c-a,f-u,x-y,b-E).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,f-d,x-p,b-_).normalize();else if(s[4].setComponents(c-l,f-d,x-p,b-_).normalize(),t===un)s[5].setComponents(c+l,f+d,x+p,b+_).normalize();else if(t===fs)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Up.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new gt,Ko=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dr=class extends Zt{constructor(e=[],t=ni,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fn=class extends Zt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends Zt{constructor(e,t,n=wn,s,r,o,a=Tt,l=Tt,c,h=Fn,u=1){if(h!==Fn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends ei{constructor(e,t=wn,n=ni,s,r,o=Tt,a=Tt,l,c=Fn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Me=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(y,p,x,v,E,_,b,M,g,S,C){let A=_/g,L=b/S,O=_/2,I=b/2,B=M/2,H=g+1,X=S+1,z=0,ee=0,Y=new U;for(let k=0;k<X;k++){let ie=k*L-I;for(let se=0;se<H;se++){let Be=se*A-O;Y[y]=Be*v,Y[p]=ie*E,Y[x]=B,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[p]=0,Y[x]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(se/g),u.push(1-k/S),z+=1}}for(let k=0;k<S;k++)for(let ie=0;ie<g;ie++){let se=d+ie+H*k,Be=d+ie+H*(k+1),K=d+(ie+1)+H*(k+1),pe=d+(ie+1)+H*k;l.push(se,Be,pe),l.push(Be,K,pe),ee+=6}a.addGroup(f,ee,C),f+=ee,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Jt=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,y=s+1,p=new U,x=new U;for(let v=0;v<=m;v++){let E=0,_=0,b=0,M=0;if(v<=n){let C=v/n,A=C*Math.PI/2;_=-h-e*Math.cos(A),b=e*Math.sin(A),M=-e*Math.cos(A),E=C*u}else if(v<=n+r){let C=(v-n)/r;_=-h+C*t,b=e,M=0,E=u+C*d}else{let C=(v-n-r)/n,A=C*Math.PI/2;_=h+e*Math.sin(A),b=e*Math.cos(A),M=e*Math.sin(A),E=u+d+C*u}let g=Math.max(0,Math.min(1,E/f)),S=0;v===0?S=-.5/s:v===m&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,O=Math.sin(L),I=Math.cos(L);x.x=-b*I,x.y=_,x.z=b*O,a.push(x.x,x.y,x.z),p.set(-b*I,M,b*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+S,g)}if(v>0){let C=(v-1)*y;for(let A=0;A<s;A++){let L=C+A,O=C+A+1,I=v*y+A,B=v*y+A+1;o.push(L,O,I),o.push(O,B,I)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ti=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ke=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=n/2,x=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function v(){let _=new U,b=new U,M=0,g=(t-e)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,L=A*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,B=I*l+a,H=Math.sin(B),X=Math.cos(B);b.x=L*H,b.y=-A*n+p,b.z=L*X,u.push(b.x,b.y,b.z),_.set(H,g,X).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-A),C.push(m++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=y[C][S],L=y[C+1][S],O=y[C+1][S+1],I=y[C][S+1];(e>0||C!==0)&&(h.push(A,L,I),M+=3),(t>0||C!==r-1)&&(h.push(L,O,I),M+=3)}c.addGroup(x,M,0),x+=M}function E(_){let b=m,M=new he,g=new U,S=0,C=_===!0?e:t,A=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let O=0;O<=s;O++){let B=O/s*l+a,H=Math.cos(B),X=Math.sin(B);g.x=C*X,g.y=p*A,g.z=C*H,u.push(g.x,g.y,g.z),d.push(0,A,0),M.x=H*.5+.5,M.y=X*.5*A+.5,f.push(M.x,M.y),m++}for(let O=0;O<s;O++){let I=b+O,B=L+O;_===!0?h.push(B,B+1,I):h.push(B+1,B,I),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ut=class i extends ke{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new U,_=new U,b=new U;for(let M=0;M<t.length;M+=3)f(t[M+0],E),f(t[M+1],_),f(t[M+2],b),l(E,_,b,v)}function l(v,E,_,b){let M=b+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let C=v.clone().lerp(_,S/M),A=E.clone().lerp(_,S/M),L=M-S;for(let O=0;O<=L;O++)O===0&&S===M?g[S][O]=C:g[S][O]=C.clone().lerp(A,O/L)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let A=Math.floor(C/2);C%2===0?(d(g[S][A+1]),d(g[S+1][A]),d(g[S][A])):(d(g[S][A+1]),d(g[S+1][A+1]),d(g[S+1][A]))}}function c(v){let E=new U;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(v),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let v=new U;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let _=p(v)/2/Math.PI+.5,b=x(v)/Math.PI+.5;o.push(_,1-b)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],_=o[v+2],b=o[v+4],M=Math.max(E,_,b),g=Math.min(E,_,b);M>.9&&g<.1&&(E<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let _=v*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function m(){let v=new U,E=new U,_=new U,b=new U,M=new he,g=new he,S=new he;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),M.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(v).add(E).add(_).divideScalar(3);let L=p(b);y(M,A+0,v,L),y(g,A+2,E,L),y(S,A+4,_,L)}}function y(v,E,_,b){b<0&&v.x===1&&(o[E]=v.x-1),_.x===0&&_.z===0&&(o[E]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},En=class i extends mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new gt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ms=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends Ms{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tu=new U,Au=new U,nc=new Yc,ic=new Yc,sc=new Yc,Jo=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Au.subVectors(s[0],s[1]).add(s[0]),c=Au);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),nc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,p),ic.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,p),sc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ic.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(nc.calc(l),ic.calc(l),sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ru(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Op(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function kp(i,e){return i*i*e}function Zs(i,e,t,n){return Op(i,e)+Bp(i,t)+kp(i,n)}function zp(i,e){let t=1-i;return t*t*t*e}function Hp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Vp(i,e){return i*i*i*e}function Js(i,e,t,n,s){return zp(i,e)+Hp(i,t)+Gp(i,n)+Vp(i,s)}var gr=class extends on{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,s.x,r.x,o.x,a.x),Js(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends on{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,s.x,r.x,o.x,a.x),Js(e,s.y,r.y,o.y,a.y),Js(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xr=class extends on{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends on{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends on{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends on{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(e,s.x,r.x,o.x),Zs(e,s.y,r.y,o.y),Zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,h.x,u.x),Ru(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Jo,CubicBezierCurve:gr,CubicBezierCurve3:Qo,EllipseCurve:Ms,LineCurve:xr,LineCurve3:jo,QuadraticBezierCurve:_r,QuadraticBezierCurve3:ea,SplineCurve:yr}),ta=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Di=class extends ta{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xr(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _r(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new gr(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ms(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bs=class extends Di{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Di().fromJSON(s))}return this}};function Wp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Kp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vr(r,o,t,a,l,c,0),o}function Sd(i,e,t,n,s){let r;if(s===om(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cu(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(br(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ss(t,t.next)||wt(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&em(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$p(i,n,s,r):Xp(i)){e.push(l.i,i.i,c.i),br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qp(Ni(i),e),vr(i,e,t,n,s,r,2)):o===2&&Yp(i,e,t,n,s,r):vr(Ni(i),e,t,n,s,r,1);break}}}function Xp(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&qs(s,a,r,l,o,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $p(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),y=Math.max(a,l,c),p=Math.max(h,u,d),x=uc(f,m,e,t,n),v=uc(y,p,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=x&&_&&_.z<=v;){if(E.x>=f&&E.x<=y&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&qs(a,h,l,u,c,d,E.x,E.y)&&wt(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&qs(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=y&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&qs(a,h,l,u,c,d,E.x,E.y)&&wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&qs(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function qp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ss(n,s)&&wd(n,t,t.next,s)&&Mr(n,s)&&Mr(s,n)&&(e.push(n.i,t.i,s.i),br(t),br(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function Yp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&im(o,a)){let l=Td(o,a);o=Ni(o,o.next),l=Ni(l,l.next),vr(o,e,t,n,s,r,0),vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Sd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort(Zp);for(let r=0;r<s.length;r++)t=Jp(s[r],t);return t}function Zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Jp(i,e){let t=Qp(i,e);if(!t)return e;let n=Td(t,i);return Ni(n,n.next),Ni(t,t.next)}function Qp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,t))return t;do{if(Ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ed(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Mr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&jp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function jp(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function em(i,e,t,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ed(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function qs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ed(i,e,t,n,s,r,o,a)}function im(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sm(i,e)&&(Mr(i,e)&&Mr(e,i)&&rm(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Ss(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ss(i,e){return i.x===e.x&&i.y===e.y}function wd(i,e,t,n){let s=Ro(wt(i,e,t)),r=Ro(wt(i,e,n)),o=Ro(wt(t,n,i)),a=Ro(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ao(i,t,e)||r===0&&Ao(i,n,e)||o===0&&Ao(t,i,n)||a===0&&Ao(t,e,n))}function Ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ro(i){return i>0?1:i<0?-1:0}function sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function rm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Td(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cu(i,e,t,n){let s=dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function om(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fc=class{static triangulate(e,t,n=2){return Wp(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Iu(e),Pu(n,e);let o=e.length;t.forEach(Iu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Pu(n,t[l]);let a=fc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Iu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sr=class i extends Bt{constructor(e=new bs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:am,E,_=!1,b,M,g,S;if(x){E=x.getSpacedPoints(h),_=!0,d=!1;let J=x.isCatmullRomCurve3?x.closed:!1;b=x.computeFrenetFrames(h,J),M=new U,g=new U,S=new U}d||(p=0,f=0,m=0,y=0);let C=a.extractPoints(c),A=C.shape,L=C.holes;!Pi.isClockWise(A)&&(A=A.reverse());for(let J=0,ce=L.length;J<ce;J++){let $=L[J];Pi.isClockWise($)&&(L[J]=$.reverse())}function I(J){let $=10000000000000001e-36,ne=J[0];for(let re=1;re<=J.length;re++){let ze=re%J.length,Pe=J[ze],Ze=Pe.x-ne.x,je=Pe.y-ne.y,st=Ze*Ze+je*je,D=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ne.x),Math.abs(ne.y)),yt=$*D*D;if(st<=yt){J.splice(ze,1),re--;continue}ne=Pe}}I(A),L.forEach(I);let B=L.length,H=A;for(let J=0;J<B;J++){let ce=L[J];A=A.concat(ce)}function X(J,ce,$){return ce||Ve("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ce,$)}let z=A.length;function ee(J,ce,$){let ne,re,ze,Pe=J.x-ce.x,Ze=J.y-ce.y,je=$.x-J.x,st=$.y-J.y,D=Pe*Pe+Ze*Ze,yt=Pe*st-Ze*je;if(Math.abs(yt)>Number.EPSILON){let Je=Math.sqrt(D),ct=Math.sqrt(je*je+st*st),me=ce.x-Ze/Je,At=ce.y+Pe/Je,Ge=$.x-st/ct,Ye=$.y+je/ct,R=((Ge-me)*st-(Ye-At)*je)/(Pe*st-Ze*je);ne=me+Pe*R-J.x,re=At+Ze*R-J.y;let w=ne*ne+re*re;if(w<=2)return new he(ne,re);ze=Math.sqrt(w/2)}else{let Je=!1;Pe>Number.EPSILON?je>Number.EPSILON&&(Je=!0):Pe<-Number.EPSILON?je<-Number.EPSILON&&(Je=!0):Math.sign(Ze)===Math.sign(st)&&(Je=!0),Je?(ne=-Ze,re=Pe,ze=Math.sqrt(D)):(ne=Pe,re=Ze,ze=Math.sqrt(D/2))}return new he(ne/ze,re/ze)}let Y=[];for(let J=0,ce=H.length,$=ce-1,ne=J+1;J<ce;J++,$++,ne++)$===ce&&($=0),ne===ce&&(ne=0),Y[J]=ee(H[J],H[$],H[ne]);let k=[],ie,se=Y.concat();for(let J=0,ce=B;J<ce;J++){let $=L[J];ie=[];for(let ne=0,re=$.length,ze=re-1,Pe=ne+1;ne<re;ne++,ze++,Pe++)ze===re&&(ze=0),Pe===re&&(Pe=0),ie[ne]=ee($[ne],$[ze],$[Pe]);k.push(ie),se=se.concat(ie)}let Be;if(p===0)Be=Pi.triangulateShape(H,L);else{let J=[],ce=[];for(let $=0;$<p;$++){let ne=$/p,re=f*Math.cos(ne*Math.PI/2),ze=m*Math.sin(ne*Math.PI/2)+y;for(let Pe=0,Ze=H.length;Pe<Ze;Pe++){let je=X(H[Pe],Y[Pe],ze);Re(je.x,je.y,-re),ne===0&&J.push(je)}for(let Pe=0,Ze=B;Pe<Ze;Pe++){let je=L[Pe];ie=k[Pe];let st=[];for(let D=0,yt=je.length;D<yt;D++){let Je=X(je[D],ie[D],ze);Re(Je.x,Je.y,-re),ne===0&&st.push(Je)}ne===0&&ce.push(st)}}Be=Pi.triangulateShape(J,ce)}let K=Be.length,pe=m+y;for(let J=0;J<z;J++){let ce=d?X(A[J],se[J],pe):A[J];_?(g.copy(b.normals[0]).multiplyScalar(ce.x),M.copy(b.binormals[0]).multiplyScalar(ce.y),S.copy(E[0]).add(g).add(M),Re(S.x,S.y,S.z)):Re(ce.x,ce.y,0)}for(let J=1;J<=h;J++)for(let ce=0;ce<z;ce++){let $=d?X(A[ce],se[ce],pe):A[ce];_?(g.copy(b.normals[J]).multiplyScalar($.x),M.copy(b.binormals[J]).multiplyScalar($.y),S.copy(E[J]).add(g).add(M),Re(S.x,S.y,S.z)):Re($.x,$.y,u/h*J)}for(let J=p-1;J>=0;J--){let ce=J/p,$=f*Math.cos(ce*Math.PI/2),ne=m*Math.sin(ce*Math.PI/2)+y;for(let re=0,ze=H.length;re<ze;re++){let Pe=X(H[re],Y[re],ne);Re(Pe.x,Pe.y,u+$)}for(let re=0,ze=L.length;re<ze;re++){let Pe=L[re];ie=k[re];for(let Ze=0,je=Pe.length;Ze<je;Ze++){let st=X(Pe[Ze],ie[Ze],ne);_?Re(st.x,st.y+E[h-1].y,E[h-1].x+$):Re(st.x,st.y,u+$)}}}Se(),Fe();function Se(){let J=s.length/3;if(d){let ce=0,$=z*ce;for(let ne=0;ne<K;ne++){let re=Be[ne];ft(re[2]+$,re[1]+$,re[0]+$)}ce=h+p*2,$=z*ce;for(let ne=0;ne<K;ne++){let re=Be[ne];ft(re[0]+$,re[1]+$,re[2]+$)}}else{for(let ce=0;ce<K;ce++){let $=Be[ce];ft($[2],$[1],$[0])}for(let ce=0;ce<K;ce++){let $=Be[ce];ft($[0]+z*h,$[1]+z*h,$[2]+z*h)}}n.addGroup(J,s.length/3-J,0)}function Fe(){let J=s.length/3,ce=0;de(H,ce),ce+=H.length;for(let $=0,ne=L.length;$<ne;$++){let re=L[$];de(re,ce),ce+=re.length}n.addGroup(J,s.length/3-J,1)}function de(J,ce){let $=J.length;for(;--$>=0;){let ne=$,re=$-1;re<0&&(re=J.length-1);for(let ze=0,Pe=h+p*2;ze<Pe;ze++){let Ze=z*ze,je=z*(ze+1),st=ce+ne+Ze,D=ce+re+Ze,yt=ce+re+je,Je=ce+ne+je;Ie(st,D,yt,Je)}}}function Re(J,ce,$){l.push(J),l.push(ce),l.push($)}function ft(J,ce,$){Ce(J),Ce(ce),Ce($);let ne=s.length/3,re=v.generateTopUV(n,s,ne-3,ne-2,ne-1);$e(re[0]),$e(re[1]),$e(re[2])}function Ie(J,ce,$,ne){Ce(J),Ce(ce),Ce(ne),Ce(ce),Ce($),Ce(ne);let re=s.length/3,ze=v.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);$e(ze[0]),$e(ze[1]),$e(ze[3]),$e(ze[1]),$e(ze[2]),$e(ze[3])}function Ce(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function $e(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hc[s.type]().fromJSON(s)),new i(n,e.options)}},am={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-m),new he(y,1-x)]:[new he(a,1-l),new he(h,1-u),new he(f,1-m),new he(p,1-x)]}};function lm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fi=class i extends mr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],y=[],p=[];for(let x=0;x<h;x++){let v=x*d-o;for(let E=0;E<c;E++){let _=E*u-r;m.push(_,-v,0),y.push(0,0,1),p.push(E/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let E=v+c*x,_=v+c*(x+1),b=v+1+c*(x+1),M=v+1+c*x;f.push(E,_,M),f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,m=new he;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let x=0;x<n;x++){let v=x+p,E=v,_=v+n+1,b=v+n+2,M=v+1;a.push(E,_,M),a.push(_,b,M)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bt=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],y=[],p=[];for(let x=0;x<=n;x++){let v=[],E=x/n,_=o+E*a,b=e*Math.cos(_),M=Math.sqrt(e*e-b*b),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=s+C*r;u.x=-M*Math.cos(A),u.y=b,u.z=M*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(C+g,1-E),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let E=h[x][v+1],_=h[x][v],b=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&f.push(E,_,M),(x!==n-1||l<Math.PI)&&f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,m=new U;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let x=0;x<=s;x++){let v=x/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let x=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,_=(s+1)*y+p;l.push(x,v,_),l.push(v,E,_)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ad={clone:Hi,merge:$t},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},na=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=e,a=2*t-n;break;case cc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:o=e,l=2*n-t;break;case cc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,p=y*m,x=-d*p+2*d*y-d*m,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,E=(-1-f)*p+(1.5+f)*y+.5*m,_=f*p-f*y;for(let b=0;b!==a;++b)r[b]=x*o[h+b]+v*o[c+b]+E*o[l+b]+_*o[u+b];return r}},oa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},aa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},la=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],x=f*d+m*2,v=u[x],E=u[x+1],_=e*d+m*2,b=h[_],M=h[_+1],g=fm(n,t,v,b,s);r[m]=Rd(g,y,E,M,p)}return r}};function Rd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:ls(e.settings.inTangents,Array),outTangents:ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new la(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Vo;var mi=class extends ln{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Qs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="color";var ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="number";var ua=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},Er=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Qs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new fa,pa=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wr=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rc=new gt,Fu=new U,Uu=new U,Tr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new U,Po=new On,Ln=new U,Ar=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Po,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Io,Po,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hi=new U,Ou=new he,Bu=new he,Wt=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pc=class extends Tr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cr=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Tr{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=-90,hs=1,ws=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new Wt(cs,hs,e,t);r.layers=this.layers,this.add(r);let o=new Wt(cs,hs,e,t);o.layers=this.layers,this.add(o);let a=new Wt(cs,hs,e,t);a.layers=this.layers,this.add(a);let l=new Wt(cs,hs,e,t);l.layers=this.layers,this.add(l);let c=new Wt(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ma=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",pm=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",mm="[^"+Zc.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Jc),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),vm=new RegExp("^"+gm+xm+_m+ym+"$"),Mm=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],gc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=gc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Qc(i,e,t,n){let s=bm(n);switch(t){case Bc:return i*e;case va:return i*e/s.components*s.byteLength;case Ma:return i*e/s.components*s.byteLength;case yi:return i*e*2/s.components*s.byteLength;case ba:return i*e*2/s.components*s.byteLength;case kc:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Sa:return i*e*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ta:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ca:case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Or:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Ka:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(i){switch(i){case en:case Nc:return{byteLength:1,components:1};case Rs:case Fc:case Tn:return{byteLength:2,components:1};case _a:case ya:return{byteLength:2,components:4};case wn:case xa:case cn:return{byteLength:4,components:1};case Uc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Em(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],p=d[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ANISOTROPY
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Im,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Fm,beginnormal_vertex:Um,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:$m,color_vertex:qm,common:Ym,defaultnormal_vertex:Km,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:og,fog_vertex:ag,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:vg,lights_physical_fragment:Mg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:Eg,lights_fragment_end:wg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Ig,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:zg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:$g,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Qg,packing:jg,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:_0,transmission_pars_fragment:y0,uv_pars_fragment:v0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:E0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:I0,depth_frag:P0,distance_vert:L0,distance_frag:D0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:U0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:z0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:$0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:K0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:Q0,points_frag:j0,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Gr=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Oi});r.uniforms.tEquirect.value=t;let o=new F(s,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=Kt),new ws(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ws(1,10,null),this._boxMesh=new F(new Me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ni||e.mapping===_i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(i,e,t){return new Gr(i,{minFilter:ki,generateMipmaps:e,type:Tn,colorSpace:js,depthBuffer:t})}function Is(i,e,t){return new kn({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Qt,blending:Oi,depthTest:!1,depthWrite:!1})}function Id(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sx=256,Ld=256,rx=512,th=class{constructor(e){this._cubeMapGenerator=new sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(kr(6/r),16),sx),a=Math.min(2*o,Ld),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rl(o,!1,!1),n.texture.minFilter=Kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ox());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ni||e.mapping===_i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(kr(s),Ld),rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ox(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Vn={basic:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:$t([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:$t([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:$t([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:$t([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:$t([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:$t([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:$t([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:$t([Te.lights,Te.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vn.physical={uniforms:$t([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var nl={r:0,b:0,g:0},ax=new gt,Qd=new Ke;Qd.set(-1,0,0,0,1,0,0,0,1);function lx(i,e,t,n,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function y(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ni||g===_i||g===Pr||g===Lr)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(b):M=e.get(M)}return M}function p(b){let M=b.background,g=f.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g));let S=b.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new th(i)),g.renderTarget=m.fromTexture(M,S,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(b){let M=!1,g=y(b);g===null?E(o,a):g&&g.isColor&&(E(g,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,M){let g=y(M);g&&g.isCubeTexture?(c===void 0&&(c=new F(new Me(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Hi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new F(new an(2,2),new kn({name:"BackgroundMaterial",uniforms:Hi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function E(b,M){b.getRGB(nl,Kc(i)),t.buffers.color.setClear(nl.r,nl.g,nl.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,E(o,a)},render:x,addToRenderList:v,dispose:_}}function cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,O,I,B,H){let X=!1,z=u(L,B,I,O);r!==z&&(r=z,c(r.object)),X=f(L,B,I,H),X&&m(L,B,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(L,O,I,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,O,I,B){let H=B.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let z=L.isInstancedMesh===!0?L.id:0,ee=X[z];ee===void 0&&(ee={},X[z]=ee);let Y=ee[I.id];Y===void 0&&(Y={},ee[I.id]=Y);let k=Y[H];return k===void 0&&(k=d(l()),Y[H]=k),k}function d(L){let O=[],I=[],B=[];for(let H=0;H<t;H++)O[H]=0,I[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,O,I,B){let H=r.attributes,X=O.attributes,z=0,ee=I.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ie=H[Y],se=X[Y];if(se===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),ie===void 0||ie.attribute!==se||se&&ie.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(L,O,I,B){let H={},X=O.attributes,z=0,ee=I.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ie=X[Y];ie===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let se={};se.attribute=ie,ie&&ie.data&&(se.data=ie.data),H[Y]=se,z++}r.attributes=H,r.attributesNum=z,r.index=B}function y(){let L=r.newAttributes;for(let O=0,I=L.length;O<I;O++)L[O]=0}function p(L){x(L,0)}function x(L,O){let I=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;I[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),H[L]!==O&&(i.vertexAttribDivisor(L,O),H[L]=O)}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let I=0,B=O.length;I<B;I++)O[I]!==L[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function E(L,O,I,B,H,X,z){z===!0?i.vertexAttribIPointer(L,O,I,H,X):i.vertexAttribPointer(L,O,I,B,H,X)}function _(L,O,I,B){y();let H=B.attributes,X=I.getAttributes(),z=O.defaultAttributeValues;for(let ee in X){let Y=X[ee];if(Y.location>=0){let k=H[ee];if(k===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let ie=k.normalized,se=k.itemSize,Be=e.get(k);if(Be===void 0)continue;let K=Be.buffer,pe=Be.type,Se=Be.bytesPerElement,Fe=pe===i.INT||pe===i.UNSIGNED_INT||k.gpuType===xa;if(k.isInterleavedBufferAttribute){let de=k.data,Re=de.isInterleavedBuffer===!0?de.stride:de.itemSize,ft=k.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ie=0;Ie<Y.locationSize;Ie++)x(Y.location+Ie,de.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<Y.locationSize;Ie++)p(Y.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ie=0;Ie<Y.locationSize;Ie++)E(Y.location+Ie,se/Y.locationSize,pe,ie,Re*Se,(ft+se/Y.locationSize*Ie)*Se,Fe)}else{if(k.isInstancedBufferAttribute){for(let de=0;de<Y.locationSize;de++)x(Y.location+de,k.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let de=0;de<Y.locationSize;de++)p(Y.location+de);i.bindBuffer(i.ARRAY_BUFFER,K);for(let de=0;de<Y.locationSize;de++)E(Y.location+de,se/Y.locationSize,pe,ie,se*Se,se/Y.locationSize*de*Se,Fe)}}else if(z!==void 0){let ie=z[ee];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}v()}function b(){C();for(let L in n){let O=n[L];for(let I in O){let B=O[I];for(let H in B){let X=B[H];for(let z in X)h(X[z].object),delete X[z];delete B[H]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let I in O){let B=O[I];for(let H in B){let X=B[H];for(let z in X)h(X[z].object),delete X[z];delete B[H]}}delete n[L.id]}function g(L){for(let O in n){let I=n[O];for(let B in I){let H=I[B];if(H[L.id]===void 0)continue;let X=H[L.id];for(let z in X)h(X[z].object),delete X[z];delete H[L.id]}}}function S(L){for(let O in n){let I=n[O],B=L.isInstancedMesh===!0?L.id:0,H=I[B];if(H!==void 0){for(let X in H){let z=H[X];for(let ee in z)h(z[ee].object),delete z[ee];delete H[X]}delete I[B],Object.keys(I).length===0&&delete n[O]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function hx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ux(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==en&&g!==cn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:M}}function dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Sn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,_=x.clippingState||null;l.value=_,_=h(m,d,E,f);for(let b=0;b!==E;++b)_[b]=t[b];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let x=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let E=0,_=f;E!==y;++E,_+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Dd=256,fx=3,px=20,jd=256,ef=16,mx=3,gx=new U,xx=new tt,ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(xx));let p=new ws(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,kr(e))}_fromTexture(e,t){e.mapping===ni||e.mapping===_i?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rl(e,!1,!1),n=Math.log2(e)-fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function _x(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function yx(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function vx(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function Mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Pr||f===Lr)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Gr(m.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Pr||f===Lr,y=f===ni||f===_i;if(m||y){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ol(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ol(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Pr?d.mapping=ni:f===Lr&&(d.mapping=_i),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,E=p.count>=65535?lr:ar,_=new E(Math.ceil(v/3)*6,1),b=_.array;if(y!==null){let g=y.array;x=y.version;for(let S=0,C=0;S<v;S+=3){let A=g[S+0],L=g[S+1],O=g[S+2];b[C++]=A,b[C++]=L,b[C++]=L,b[C++]=O,b[C++]=O,b[C++]=A}}else{x=p.version;for(let g=0,S=0;g<v;g+=3){let C=g+0,A=g+1,L=g+2;b[S++]=C,b[S++]=A,b[S++]=A,b[S++]=L,b[S++]=L,b[S++]=C}}_.version=x;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function d(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ex(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let _=a.attributes.position.count*E,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*b*4*u),g=new ir(M,_,b,u);g.type=cn,g.needsUpdate=!0;let S=E*4;for(let A=0;A<u;A++){let L=p[A],O=x[A],I=v[A],B=_*b*4*A;for(let H=0;H<L.count;H++){let X=H*S;f===!0&&(s.fromBufferAttribute(L,H),M[B+X+0]=s.x,M[B+X+1]=s.y,M[B+X+2]=s.z,M[B+X+3]=0),m===!0&&(s.fromBufferAttribute(O,H),M[B+X+4]=s.x,M[B+X+5]=s.y,M[B+X+6]=s.z,M[B+X+7]=0),y===!0&&(s.fromBufferAttribute(I,H),M[B+X+8]=s.x,M[B+X+9]=s.y,M[B+X+10]=s.z,M[B+X+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new he(_,b)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Rx={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Bt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new F(h,u),f=new Cr(-1,1,1,-1,0,1),m=null,y=null,p=!1,x,v=null,E=[],_=!1,b=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),l!==null&&l.setSize(M,g);for(let S=0;S<E.length;S++){let C=E[S];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){E=M,_=E.length>0&&E[0].isRenderPass===!0;let g=o.width,S=o.height;E.length>0&&a===null&&(a=new rn(g,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(g,S,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ei(g,S),r===!0&&(c.format=Hn,c.type=zi)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){let L=E[A];L.setSize&&L.setSize(g,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,g){if(p||M.toneMapping===zn&&E.length===0)return!1;if(v=g,g!==null){let S=g.width,C=g.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return _===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=zn,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=x,p=!0;let g=performance.now(),S=(g-b)/1e3;b=g;let C=o,A=a;for(let L=0;L<E.length;L++){let O=E[L];O.enabled!==!1&&(O.render(M,A,C,S),O.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,u.defines={},lt.getTransfer(m)===mt&&(u.defines.SRGB_TRANSFER="");let L=Rx[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tf=new Zt,nf=new ei(1,1),sf=new fr(1),rf=new ir,of=new $o,af=new dr,Nd=[],Fd=[],Ud=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),Nt(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Nt(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),Nt(t,n)}}function Ox(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(nf):r=tf,t.setTexture2D(e||r,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||of,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(sf):r=af,t.setTextureCube(e||r,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rf,s)}function Kx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Fx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function Jx(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function e_(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t_(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function r_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function a_(i,e){i.uniform1uiv(this.addr,e)}function l_(i,e){i.uniform2uiv(this.addr,e)}function c_(i,e){i.uniform3uiv(this.addr,e)}function h_(i,e){i.uniform4uiv(this.addr,e)}function u_(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cl(nf):o=tf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||of,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cl(sf):o=af;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rf,r[o])}function m_(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return jx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}},ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function kd(i,e){i.seq.push(e),i.map[e.id]=e}function g_(i,e,t){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kd(t,c===void 0?new nh(a,i,e):new ih(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sh(a),kd(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);g_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,__=0;function y_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hd=new Ke;function v_(i){lt._getMatrix(Hd,lt.workingColorSpace,i);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y_(i.getShaderSource(e),a)}else return r}function M_(i,e){let t=v_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[wc]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function S_(i,e){let t=b_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new U;function E_(){lt.getLuminanceCoefficients(il);let i=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function Vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(R_,C_)}function C_(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rh(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(I_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var L_={[Ui]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function D_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N_={[_i]:"ENVMAP_MODE_REFRACTION"};function F_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F_(t),u=O_(t),d=w_(t),f=T_(r),m=s.createProgram(),y,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(y=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?it.tonemapping_pars_fragment:"",t.toneMapping!==zn?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=rh(o),o=Vd(o,t),o=Wd(o,t),a=rh(a),a=Vd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+y+o,E=x+p+a,_=zd(s,s.VERTEX_SHADER,v),b=zd(s,s.FRAGMENT_SHADER,E);s.attachShader(m,_),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(b)||"",B=L.trim(),H=O.trim(),X=I.trim(),z=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,b);else{let Y=Gd(s,_,"vertex"),k=Gd(s,b,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+Y+`
`+k)}else B!==""?We("WebGLProgram: Program Info Log:",B):(H===""||X==="")&&(ee=!1);ee&&(A.diagnostics={runnable:z,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:X,prefix:p}})}s.deleteShader(_),s.deleteShader(b),g=new Cs(s,m),S=A_(s,m)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,x_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=b,this}var k_=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}};function z_(i){return i===yi||i===Or||i===Br}function H_(i,e,t,n,s,r){let o=new sr,a=new oh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,C,A,L,O){let I=A.fog,B=L.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||H,X),ee=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let k=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=k!==void 0?k.length:0,se=0;B.morphAttributes.position!==void 0&&(se=1),B.morphAttributes.normal!==void 0&&(se=2),B.morphAttributes.color!==void 0&&(se=3);let Be,K,pe,Se;if(ee){let we=Vn[ee];Be=we.vertexShader,K=we.fragmentShader}else{Be=g.vertexShader,K=g.fragmentShader;let we=a.getVertexShaderStage(g),nt=a.getFragmentShaderStage(g);a.update(g,we,nt),pe=we.id,Se=nt.id}let Fe=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Re=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,Ie=!!g.map,Ce=!!g.matcap,$e=!!z,J=$e&&z.isPMREMTexture===!0,ce=!!g.aoMap,$=!!g.lightMap,ne=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,ze=!!g.displacementMap,Pe=!!g.emissiveMap,Ze=!!g.metalnessMap,je=!!g.roughnessMap,st=g.anisotropy>0,D=g.clearcoat>0,yt=g.diffuseRoughness>0,Je=g.dispersion>0,ct=g.retroreflectivity>0,me=g.iridescence>0,At=g.sheen>0,Ge=g.transmission>0,Ye=st&&!!g.anisotropyMap,R=D&&!!g.clearcoatMap,w=D&&!!g.clearcoatNormalMap,G=D&&!!g.clearcoatRoughnessMap,oe=yt&&!!g.diffuseRoughnessMap,te=me&&!!g.iridescenceMap,ge=me&&!!g.iridescenceThicknessMap,_e=At&&!!g.sheenColorMap,Q=At&&!!g.sheenRoughnessMap,j=!!g.specularMap,xe=!!g.specularColorMap,Le=!!g.specularIntensityMap,P=Ge&&!!g.transmissionMap,Z=Ge&&!!g.thicknessMap,ae=!!g.gradientMap,fe=!!g.alphaMap,be=g.alphaTest>0,Ee=!!g.alphaHash,Xe=!!g.extensions,le=zn;g.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(le=i.toneMapping);let et=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Oe={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Be,fragmentShader:K,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ce,envMap:$e,envMapMode:$e&&z.mapping,envMapPMREM:J,envMapMaxLod:J?et.length-1:null,envMapSize:J?et[0].width:null,aoMap:ce,lightMap:$,bumpMap:ne,normalMap:re,displacementMap:ze,emissiveMap:Pe,normalMapObjectSpace:re&&g.normalMapType===hd,normalMapTangentSpace:re&&g.normalMapType===el,packedNormalMap:re&&g.normalMapType===el&&z_(g.normalMap.format),metalnessMap:Ze,roughnessMap:je,anisotropy:st,anisotropyMap:Ye,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:yt,diffuseRoughnessMap:oe,dispersion:Je,retroreflection:ct,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:At,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:j,specularColorMap:xe,specularIntensityMap:Le,transmission:Ge,transmissionMap:P,thicknessMap:Z,gradientMap:ae,opaque:g.transparent===!1&&g.blending===As&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:Ee,combine:g.combine,mapUv:Ie&&f(g.map.channel),aoMapUv:ce&&f(g.aoMap.channel),lightMapUv:$&&f(g.lightMap.channel),bumpMapUv:ne&&f(g.bumpMap.channel),normalMapUv:re&&f(g.normalMap.channel),displacementMapUv:ze&&f(g.displacementMap.channel),emissiveMapUv:Pe&&f(g.emissiveMap.channel),metalnessMapUv:Ze&&f(g.metalnessMap.channel),roughnessMapUv:je&&f(g.roughnessMap.channel),anisotropyMapUv:Ye&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:xe&&f(g.specularColorMap.channel),specularIntensityMapUv:Le&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:fe&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(re||st),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ie||fe),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xt,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=d[g.type],C;if(S){let A=Vn[S];C=Ad.clone(A.uniforms)}else C=g.uniforms;return C}function E(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new B_(i,S,g,s),c.push(C),h.set(S,C)),C}function _(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:M}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,p,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=x),e++,v}function l(d,f,m,y,p,x,v){v.reversedDepth===!0&&(p=-p);let E=a(d,f,m,y,p,x);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,f,m,y,p,x){let v=a(d,f,m,y,p,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||V_),n.length>1&&n.sort(f||qd),s.length>1&&s.sort(f||qd)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function W_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yd,i.set(n,[o])):s>=r.length?(o=new Yd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){let e=new X_,t=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new gt,o=new gt;function a(c){let h=0,u=0,d=0,f=0,m=0,y=0,p=0,x=0,v=0,E=0,_=0,b=0,M=0,g=0,S=0,C=0;c.sort(Y_);for(let L=0,O=c.length;L<O;L++){let I=c[L],B=I.color,H=I.intensity,X=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===yi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(I.isSunLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,k=t.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=k,n.sunShadowMap[m]=z;let ie=Y.getViewportCount();for(let se=0;se<ie;se++)n.sunShadowMatrix[y+se]=Y.getMatrix(se),n.sunShadowCascade[y+se]=Y._cascadeData[se];y+=ie,m++}n.sun[f]=ee,f++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,k=t.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=ee,p++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(B).multiplyScalar(H),ee.distance=X,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,n.spot[v]=ee;let Y=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Y.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=Y.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=z,g++}v++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(B).multiplyScalar(H),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=ee,E++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let Y=I.shadow,k=t.get(I);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,M++}n.point[x]=ee,x++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(H),ee.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[_]=ee,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==_||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=p,A.pointLength=x,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=_,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=S,n.version=q_++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let _=c[v];if(_.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),d++}else if(_.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function Kd(i){let e=new K_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kd(i),e.set(s,[a])):r>=o.length?(a=new Kd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`,j_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ey=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zd=new gt,zr=new U,eh=new U;function ty(i,e,t){let n=new di,s=new he,r=new he,o=new Mt,a=new ia,l=new sa,c={},h=t.maxTextureSize,u={[xi]:Qt,[Qt]:xi,[Xt]:Xt},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:J_,fragmentShader:Q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new F(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ui;let x=this.type;this.render=function(M,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Hu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ui);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=x!==this.type;I&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=M.length;B<H;B++){let X=M[B],z=X.shadow;if(z===void 0){We("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();s.multiply(ee),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ts){if(X.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new rn(s.x,s.y,{format:yi,type:Tn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ei(s.x,s.y,cn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Fn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else X.isPointLight?(z.map=new Gr(s.x),z.map.depthTexture=new fr(s.x,wn)):(z.map=new rn(s.x,s.y),z.map.depthTexture=new ei(s.x,s.y,wn)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Fn,this.type===Ui?(z.map.depthTexture.compareFunction=Y?Hc:zc,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);let ie=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let se=0;se<k;se++){let Be=z.getCamera(se);if(X.isPointLight){let K=z.camera,pe=z.matrix,Se=X.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),zr.setFromMatrixPosition(X.matrixWorld),K.position.copy(zr),eh.copy(K.position),eh.add(j_[se]),K.up.copy(ey[se]),K.lookAt(eh),K.updateMatrixWorld(),pe.makeTranslation(-zr.x,-zr.y,-zr.z),Zd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Zd,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,se),i.clear();else{se===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(se);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(o)}n=z.getFrustum(se),_(g,S,Be,X,ie,this.type)}z.isPointLightShadow!==!0&&this.type===Ts&&v(z,S),z.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,L)};function v(M,g){let S=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new rn(s.x,s.y,{format:yi,type:Tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,S,f,y,null)}function E(M,g,S,C){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=A.uuid,I=g.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[I];H===void 0&&(H=A.clone(),B[I]=H,g.addEventListener("dispose",b)),A=H}if(A.visible=g.visible,A.wireframe=g.wireframe,C===Ts?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function _(M,g,S,C,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ts)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),H=M.material;if(Array.isArray(H)){let X=B.groups;for(let z=0,ee=X.length;z<ee;z++){let Y=X[z],k=H[Y.materialIndex];if(k&&k.visible){let ie=E(M,k,C,L);M.onBeforeShadow(i,M,g,S,B,ie,Y),i.renderBufferDirect(S,null,B,ie,M,Y),M.onAfterShadow(i,M,g,S,B,ie,Y)}}}else if(H.visible){let X=E(M,H,C,L);M.onBeforeShadow(i,M,g,S,B,X,null),i.renderBufferDirect(S,null,B,X,M,null),M.onAfterShadow(i,M,g,S,B,X,null)}}let I=M.children;for(let B=0,H=I.length;B<H;B++)_(I[B],g,S,C,A,L)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let C=c[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function ny(i,e){function t(){let P=!1,Z=new Mt,ae=null,fe=new Mt(0,0,0,0);return{setMask:function(be){ae!==be&&!P&&(i.colorMask(be,be,be,be),ae=be)},setLocked:function(be){P=be},setClear:function(be,Ee,Xe,le,et){et===!0&&(be*=le,Ee*=le,Xe*=le),Z.set(be,Ee,Xe,le),fe.equals(Z)===!1&&(i.clearColor(be,Ee,Xe,le),fe.copy(Z))},reset:function(){P=!1,ae=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,ae=null,fe=null,be=null;return{setReversed:function(Ee){if(Z!==Ee){let Xe=e.get("EXT_clip_control");Ee?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Z=Ee;let le=be;be=null,this.setClear(le)}},getReversed:function(){return Z},setTest:function(Ee){Ee?de(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!P&&(i.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(Z&&(Ee=vd[Ee]),fe!==Ee){switch(Ee){case Fo:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){be!==Ee&&(be=Ee,Z&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){P=!1,ae=null,fe=null,be=null,Z=!1}}}function s(){let P=!1,Z=null,ae=null,fe=null,be=null,Ee=null,Xe=null,le=null,et=null;return{setTest:function(Oe){P||(Oe?de(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!P&&(i.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,we,nt){(ae!==Oe||fe!==we||be!==nt)&&(i.stencilFunc(Oe,we,nt),ae=Oe,fe=we,be=nt)},setOp:function(Oe,we,nt){(Ee!==Oe||Xe!==we||le!==nt)&&(i.stencilOp(Oe,we,nt),Ee=Oe,Xe=we,le=nt)},setLocked:function(Oe){P=Oe},setClear:function(Oe){et!==Oe&&(i.clearStencil(Oe),et=Oe)},reset:function(){P=!1,Z=null,ae=null,fe=null,be=null,Ee=null,Xe=null,le=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,x=null,v=null,E=null,_=null,b=null,M=null,g=null,S=new tt(0,0,0),C=0,A=!1,L=null,O=null,I=null,B=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=ee>=2);let k=null,ie={},se=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),K=new Mt().fromArray(se),pe=new Mt().fromArray(Be);function Se(P,Z,ae,fe){let be=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(P,Ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ae;Xe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Z+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ee}let Fe={};Fe[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(ds),re(!1),ze(_c),de(i.CULL_FACE),$(Oi);function de(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ft(P,Z){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[P]===Z?!1:(i.bindFramebuffer(P,Z),d[P]=Z,!0)}function Ie(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function Ce(P,Z){let ae=m,fe=!1;if(P){ae=f.get(Z),ae===void 0&&(ae=[],f.set(Z,ae));let be=P.textures;if(ae.length!==be.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Xe=be.length;Ee<Xe;Ee++)ae[Ee]=i.COLOR_ATTACHMENT0+Ee;ae.length=be.length,fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ae)}function $e(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let J={[Bi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};J[Xu]=i.MIN,J[$u]=i.MAX;let ce={[qu]:i.ZERO,[Yu]:i.ONE,[Ku]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(P,Z,ae,fe,be,Ee,Xe,le,et,Oe){if(P===Oi){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(de(i.BLEND),p=!0),P!==Gu){if(P!==x||Oe!==A){if((v!==Bi||b!==Bi)&&(i.blendEquation(i.FUNC_ADD),v=Bi,b=Bi),Oe)switch(P){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",P);break}else switch(P){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",P);break}E=null,_=null,M=null,g=null,S.set(0,0,0),C=0,x=P,A=Oe}return}be=be||Z,Ee=Ee||ae,Xe=Xe||fe,(Z!==v||be!==b)&&(i.blendEquationSeparate(J[Z],J[be]),v=Z,b=be),(ae!==E||fe!==_||Ee!==M||Xe!==g)&&(i.blendFuncSeparate(ce[ae],ce[fe],ce[Ee],ce[Xe]),E=ae,_=fe,M=Ee,g=Xe),(le.equals(S)===!1||et!==C)&&(i.blendColor(le.r,le.g,le.b,et),S.copy(le),C=et),x=P,A=!1}function ne(P,Z){P.side===Xt?Re(i.CULL_FACE):de(i.CULL_FACE);let ae=P.side===Qt;Z&&(ae=!ae),re(ae),P.blending===As&&P.transparent===!1?$(Oi):$(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;a.setTest(fe),fe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function ze(P){P!==ku?(de(i.CULL_FACE),P!==O&&(P===_c?i.cullFace(i.BACK):P===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),O=P}function Pe(P){P!==I&&(z&&i.lineWidth(P),I=P)}function Ze(P,Z,ae){P?(de(i.POLYGON_OFFSET_FILL),(B!==Z||H!==ae)&&(B=Z,H=ae,o.getReversed()&&(Z=-Z,ae=-ae),i.polygonOffset(Z,ae))):Re(i.POLYGON_OFFSET_FILL)}function je(P){P?de(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function st(P){P===void 0&&(P=i.TEXTURE0+X-1),k!==P&&(i.activeTexture(P),k=P)}function D(P,Z,ae){ae===void 0&&(k===null?ae=i.TEXTURE0+X-1:ae=k);let fe=ie[ae];fe===void 0&&(fe={type:void 0,texture:void 0},ie[ae]=fe),(fe.type!==P||fe.texture!==Z)&&(k!==ae&&(i.activeTexture(ae),k=ae),i.bindTexture(P,Z||Fe[P]),fe.type=P,fe.texture=Z)}function yt(){let P=ie[k];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function me(){try{i.texSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function At(){try{i.texSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function oe(){try{i.texImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function te(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ge(P,Z){u[P]!==Z&&(i.pixelStorei(P,Z),u[P]=Z)}function _e(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Q(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function j(P,Z){let ae=c.get(Z);ae===void 0&&(ae=new WeakMap,c.set(Z,ae));let fe=ae.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,fe,fe),ae.set(P,fe))}function xe(P,Z,ae){let be=c.get(Z).get(P);l[be]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,ae),l[be]=ae)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,ie={},d={},l={},f=new WeakMap,m=[],y=null,p=!1,x=null,v=null,E=null,_=null,b=null,M=null,g=null,S=new tt(0,0,0),C=0,A=!1,L=null,O=null,I=null,B=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Re,bindFramebuffer:ft,getBoundFramebuffer:Ie,drawBuffers:Ce,useProgram:$e,setBlending:$,setMaterial:ne,setFlipSided:re,setCullFace:ze,setLineWidth:Pe,setPolygonOffset:Ze,setScissorTest:je,activeTexture:st,bindTexture:D,unbindTexture:yt,compressedTexImage2D:Je,compressedTexImage3D:ct,texImage2D:G,texImage3D:oe,pixelStorei:ge,getParameter:te,updateUBOMapping:j,uniformBlockBinding:xe,texStorage2D:R,texStorage3D:w,texSubImage2D:me,texSubImage3D:At,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ye,scissor:_e,viewport:Q,reset:Le}}function iy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return p?new OffscreenCanvas(R,w):tr("canvas")}function v(R,w,G){let oe=1,te=Ye(R);if((te.width>G||te.height>G)&&(oe=G/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(oe*te.width),_e=Math.floor(oe*te.height);d===void 0&&(d=x(ge,_e));let Q=w?x(ge,_e):d;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(R,0,0,ge,_e),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function E(R){return R.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,G,oe,te,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===i.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===i.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===i.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let j=ge?er:lt.getTransfer(te);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=j===mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===i.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(R,w){let G;return R?w===null||w===wn||w===zi?G=i.DEPTH24_STENCIL8:w===cn?G=i.DEPTH32F_STENCIL8:w===Rs&&(G=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wn||w===zi?G=i.DEPTH_COMPONENT24:w===cn?G=i.DEPTH_COMPONENT32F:w===Rs&&(G=i.DEPTH_COMPONENT16),G}function S(R,w){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==Kt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,m.add(w),y.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function L(R){I(R.target)}function O(R){B(R.target)}function I(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",O),A(R),ee(R)}function H(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):I(w))}m.clear(),u.clear()}function X(R){let w=n.get(R);if(w.__webglInit===void 0)return;let G=R.source,oe=f.get(G);if(oe){let te=oe[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(R),Object.keys(oe).length===0&&f.delete(G)}n.remove(R)}function z(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let G=R.source,oe=f.get(G);delete oe[w.__cacheKey],o.memory.textures--}function ee(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&I(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ge=0;ge<w.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(w.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=R.textures;for(let te=0,ge=oe.length;te<ge;te++){let _e=n.get(oe[te]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(oe[te])}n.remove(R)}let Y=0;function k(){Y=0}function ie(){return Y}function se(R){Y=R}function Be(){let R=Y;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pe(R,w){let G=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let oe=R.image;if(oe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,R,w);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function Se(R,w){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,w);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Fe(R,w){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function de(R,w){let G=n.get(R);if(R.version>0&&G.__version!==R.version){ne(G,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Re={[Jn]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ft={[Tt]:i.NEAREST,[ga]:i.NEAREST_MIPMAP_NEAREST,[Dc]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ie={[dd]:i.NEVER,[Gc]:i.ALWAYS,[fd]:i.LESS,[zc]:i.LEQUAL,[pd]:i.EQUAL,[Hc]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Ce(R,w){let G=w.magFilter,oe=w.minFilter;if(w.type===cn&&w.format!==Fn&&w.format!==Hn&&e.has("OES_texture_float_linear")===!1&&((G!==Tt||oe!==Tt&&oe!==ga)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Tt,oe=oe!==Tt&&oe!==Kt&&w.mipmaps.length>0?ga:Tt),i.texParameteri(R,i.TEXTURE_WRAP_S,Re[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Re[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Re[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ft[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ft[oe]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tt||w.minFilter!==Dc&&w.minFilter!==ki||w.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $e(R,w){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),C(w));let oe=w.source,te=f.get(oe);te===void 0&&(te={},f.set(oe,te));let ge=K(w);if(ge!==R.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[ge].usedTimes++;let _e=te[R.__cacheKey];_e!==void 0&&(te[R.__cacheKey].usedTimes--,_e.usedTimes===0&&z(w)),R.__cacheKey=ge,R.__webglTexture=te[ge].texture}return G}function J(R,w,G){return Math.floor(Math.floor(R/G)/w)}function ce(R,w,G,oe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,oe,w.data);else{ge.sort((Le,P)=>Le.start-P.start);let _e=0;for(let Le=1;Le<ge.length;Le++){let P=ge[_e],Z=ge[Le],ae=P.start+P.count,fe=J(Z.start,w.width,4),be=J(P.start,w.width,4);Z.start<=ae+1&&fe===be&&J(Z.start+Z.count-1,w.width,4)===fe?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++_e,ge[_e]=Z)}ge.length=_e+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Le=0,P=ge.length;Le<P;Le++){let Z=ge[Le],ae=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),be=ae%w.width,Ee=Math.floor(ae/w.width),Xe=fe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,be,Ee,Xe,le,G,oe,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function $(R,w,G){let oe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=i.TEXTURE_3D);let te=$e(R,w),ge=w.source;t.bindTexture(oe,R.__webglTexture,i.TEXTURE0+G);let _e=n.get(ge);if(ge.version!==_e.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let le=lt.getPrimaries(lt.workingColorSpace),et=w.colorSpace===ii?null:lt.getPrimaries(w.colorSpace),Oe=w.colorSpace===ii||le===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,s.maxTextureSize);j=Ge(w,j);let xe=r.convert(w.format,w.colorSpace),Le=r.convert(w.type),P=M(w.internalFormat,xe,Le,w.normalized,w.colorSpace,w.isVideoTexture);Ce(oe,w);let Z,ae=w.mipmaps,fe=w.isVideoTexture!==!0,be=_e.__version===void 0||te===!0,Ee=ge.dataReady,Xe=S(w,j);if(w.isDepthTexture)P=g(w.format===Hn,w.type),be&&(fe?t.texStorage2D(i.TEXTURE_2D,1,P,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,xe,Le,null));else if(w.isDataTexture)if(ae.length>0){fe&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,P,ae[0].width,ae[0].height);for(let le=0,et=ae.length;le<et;le++)Z=ae[le],fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Le,Z.data):t.texImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,xe,Le,Z.data);w.generateMipmaps=!1}else fe?(be&&t.texStorage2D(i.TEXTURE_2D,Xe,P,j.width,j.height),Ee&&ce(w,j,xe,Le)):t.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,xe,Le,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,P,ae[0].width,ae[0].height,j.depth);for(let le=0,et=ae.length;le<et;le++)if(Z=ae[le],w.format!==An)if(xe!==null)if(fe){if(Ee)if(w.layerUpdates.size>0){let Oe=Qc(Z.width,Z.height,w.format,w.type);for(let we of w.layerUpdates){let nt=Z.data.subarray(we*Oe/Z.data.BYTES_PER_ELEMENT,(we+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,we,Z.width,Z.height,1,xe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,P,Z.width,Z.height,j.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,xe,Le,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,P,Z.width,Z.height,j.depth,0,xe,Le,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,P,ae[0].width,ae[0].height);for(let le=0,et=ae.length;le<et;le++)Z=ae[le],w.format!==An?xe!==null?fe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Le,Z.data):t.texImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,xe,Le,Z.data)}else if(w.isDataArrayTexture)if(fe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,P,j.width,j.height,j.depth),Ee)if(w.layerUpdates.size>0){let le=Qc(j.width,j.height,w.format,w.type);for(let et of w.layerUpdates){let Oe=j.data.subarray(et*le/j.data.BYTES_PER_ELEMENT,(et+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,xe,Le,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xe,Le,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,xe,Le,j.data);else if(w.isData3DTexture)fe?(be&&t.texStorage3D(i.TEXTURE_3D,Xe,P,j.width,j.height,j.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xe,Le,j.data)):t.texImage3D(i.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,xe,Le,j.data);else if(w.isFramebufferTexture){if(be)if(fe)t.texStorage2D(i.TEXTURE_2D,Xe,P,j.width,j.height);else{let le=j.width,et=j.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,P,le,et,0,xe,Le,null),le>>=1,et>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==le){le.appendChild(j),u.add(w),le.onpaint=nt=>{let It=nt.changedElements;for(let mn of u)It.includes(mn.image)&&(mn.needsUpdate=!0)},le.requestPaint();return}let et;try{et=le.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;le.requestPaint();return}let Oe=Math.ceil(et.width),we=Math.ceil(et.height);if(Oe===0||we===0)return;(be||R.__width!==Oe||R.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,we,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Oe,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&be){let le=Ye(ae[0]);t.texStorage2D(i.TEXTURE_2D,Xe,P,le.width,le.height)}for(let le=0,et=ae.length;le<et;le++)Z=ae[le],fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,Le,Z):t.texImage2D(i.TEXTURE_2D,le,P,xe,Le,Z);w.generateMipmaps=!1}else if(fe){if(be){let le=Ye(j);t.texStorage2D(i.TEXTURE_2D,Xe,P,le.width,le.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Le,j)}else t.texImage2D(i.TEXTURE_2D,0,P,xe,Le,j);E(w)&&w.mipmapsAutoUpdate===!0&&_(oe),_e.__version=ge.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ne(R,w,G){if(w.image.length!==6)return;let oe=$e(R,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ge=n.get(te);if(te.version!==ge.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let _e=lt.getPrimaries(lt.workingColorSpace),Q=w.colorSpace===ii?null:lt.getPrimaries(w.colorSpace),j=w.colorSpace===ii||_e===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,Le=w.image[0]&&w.image[0].isDataTexture,P=[];for(let we=0;we<6;we++)!xe&&!Le?P[we]=v(w.image[we],!0,s.maxCubemapSize):P[we]=Le?w.image[we].image:w.image[we],P[we]=Ge(w,P[we]);let Z=P[0],ae=r.convert(w.format,w.colorSpace),fe=r.convert(w.type),be=M(w.internalFormat,ae,fe,w.normalized,w.colorSpace),Ee=w.isVideoTexture!==!0,Xe=ge.__version===void 0||oe===!0,le=te.dataReady,et=S(w,Z);Ce(i.TEXTURE_CUBE_MAP,w);let Oe;if(w.isDepthTexture){if(be=g(w.format===Hn,w.type),Xe)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,Z.width,Z.height,0,ae,fe,null)}else if(xe){Ee&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,be,Z.width,Z.height);for(let we=0;we<6;we++){Oe=P[we].mipmaps;for(let nt=0;nt<Oe.length;nt++){let It=Oe[nt];w.format!==An?ae!==null?Ee?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,It.width,It.height,ae,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,be,It.width,It.height,0,It.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,It.width,It.height,ae,fe,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,be,It.width,It.height,0,ae,fe,It.data)}}}else{if(Oe=w.mipmaps,Ee&&Xe){Oe.length>0&&et++;let we=Ye(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,be,we.width,we.height)}for(let we=0;we<6;we++)if(Le){Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,P[we].width,P[we].height,ae,fe,P[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,P[we].width,P[we].height,0,ae,fe,P[we].data);for(let nt=0;nt<Oe.length;nt++){let mn=Oe[nt].image[we].image;Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,mn.width,mn.height,ae,fe,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,be,mn.width,mn.height,0,ae,fe,mn.data)}}else{Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,fe,P[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,ae,fe,P[we]);for(let nt=0;nt<Oe.length;nt++){let It=Oe[nt];Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,ae,fe,It.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,be,ae,fe,It.image[we])}}}E(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ge.__version=te.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function re(R,w,G,oe,te,ge){let _e=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),j=M(G.internalFormat,_e,Q,G.normalized,G.colorSpace),xe=n.get(w),Le=n.get(G);if(Le.__renderTarget=w,!xe.__hasExternalTextures){let P=Math.max(1,w.width>>ge),Z=Math.max(1,w.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,j,P,Z,w.depth,0,_e,Q,null):t.texImage2D(te,ge,j,P,Z,0,_e,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,Le.__webglTexture,0,ct(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,Le.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let oe=w.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,ge=g(w.stencilBuffer,te),_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(w),ge,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(w),ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let oe=w.textures;for(let te=0;te<oe.length;te++){let ge=oe[te],_e=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),j=M(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,w,G){let oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(w.depthTexture);te.__renderTarget=w;let ge=oe?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),oe?de(w.depthTexture,0):pe(w.depthTexture,0);let _e=te.__webglTexture,Q=ct(w),j=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xe=w.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fn)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,j,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,j,_e,0);else if(w.depthTexture.format===Hn)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,j,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){let w=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=oe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Pe(w.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Pe(w.__webglFramebuffer[0],R,0):Pe(w.__webglFramebuffer,R,0);else if(G){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=i.createRenderbuffer(),ze(w.__webglDepthbuffer[oe],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ze(w.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,w,G){let oe=n.get(R);w!==void 0&&re(oe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ze(R)}function st(R){let w=R.texture,G=n.get(R),oe=n.get(w);R.addEventListener("dispose",O),C(R);let te=R.textures,ge=R.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=w.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Q=0,j=te.length;Q<j;Q++){let xe=n.get(te[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let j=te[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=r.convert(j.format,j.colorSpace),Le=r.convert(j.type),P=M(j.internalFormat,xe,Le,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=ct(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)re(G.__webglFramebuffer[Q][j],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else re(G.__webglFramebuffer[Q],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,j=te.length;Q<j;Q++){let xe=te[Q],Le=n.get(xe),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Le.__webglTexture),Ce(P,xe),re(G.__webglFramebuffer,R,xe,i.COLOR_ATTACHMENT0+Q,P,0),E(xe)&&_(P)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Ce(Q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)re(G.__webglFramebuffer[j],R,w,i.COLOR_ATTACHMENT0,Q,j);else re(G.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Q,0);E(w)?_(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ze(R)}function D(R){let w=R.textures;for(let G=0,oe=w.length;G<oe;G++){let te=w[G];if(E(te)&&te.mipmapsAutoUpdate===!0){let ge=b(R),_e=n.get(te).__webglTexture;t.bindTexture(ge,_e),_(ge),t.unbindTexture()}}}let yt=[];function Je(R){if(R.samples>0){if(me(R)===!1){let w=R.textures,G=R.width,oe=R.height,te=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),Q=w.length>1;if(Q)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Le=n.get(w[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,te,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Le=n.get(w[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function me(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ge(R,w){let G=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==js&&G!==ii&&(lt.getTransfer(G)===mt?(oe!==An||te!==en)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",G)),w}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=k,this.getTextureUnits=ie,this.setTextureUnits=se,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=de,this.rebindTextures=je,this.setupRenderTarget=st,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=me,this.dispose=H}function sy(i,e){function t(n,s=ii){let r,o=lt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===kc)return i.RGB;if(n===An)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Dr||n===Nr||n===Fr||n===Ur)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===wa||n===Ta||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Or||n===Da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return r.COMPRESSED_R11_EAC;if(n===La)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Na||n===Fa||n===Ua||n===Oa||n===Ba||n===ka||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===$a||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ka||n===Za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Qa||n===Br||n===ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:ry,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new F(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new lh,x={},v=t.getContextAttributes(),E=null,_=null,b=[],M=[],g=new he,S=null,C=null,A=new Wt;A.viewport=new Mt;let L=new Wt;L.viewport=new Mt;let O=[A,L],I=new ma,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=b[K];return pe===void 0&&(pe=new xs,b[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=b[K];return pe===void 0&&(pe=new xs,b[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=b[K];return pe===void 0&&(pe=new xs,b[K]=pe),pe.getHandSpace()};function X(K){let pe=M.indexOf(K.inputSource);if(pe===-1)return;let Se=b[pe];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let K=0;K<b.length;K++){let pe=M[K];pe!==null&&(M[K]=null,b[K].disconnect(pe))}B=null,H=null,p.reset();for(let K in x)delete x[K];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Hn:Fn,Fe=v.stencil?zi:wn);let Re={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new rn(d.textureWidth,d.textureHeight,{format:An,type:en,depthTexture:new ei(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new rn(f.framebufferWidth,f.framebufferHeight,{format:An,type:en,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(K){for(let pe=0;pe<K.removed.length;pe++){let Se=K.removed[pe],Fe=M.indexOf(Se);Fe>=0&&(M[Fe]=null,b[Fe].disconnect(Se))}for(let pe=0;pe<K.added.length;pe++){let Se=K.added[pe],Fe=M.indexOf(Se);if(Fe===-1){for(let Re=0;Re<b.length;Re++)if(Re>=M.length){M.push(Se),Fe=Re;break}else if(M[Re]===null){M[Re]=Se,Fe=Re;break}if(Fe===-1)break}let de=b[Fe];de&&de.connect(Se)}}function Y(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pe=K.near,Se=K.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),I.near=L.near=A.near=pe,I.far=L.far=A.far=Se,(B!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,H=I.far),I.layers.mask=K.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Fe=K.parent,de=I.cameras;Y(I,Fe);for(let Re=0;Re<de.length;Re++)Y(de[Re],Fe);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),k(K,I,Fe)};function k(K,pe,Se){Se===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ms*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(K){return x[K]};let ie=null;function se(K,pe){if(h=pe.getViewerPose(c||o),m=pe,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Fe=!1;Se.length!==I.cameras.length&&(I.cameras.length=0,Fe=!0);for(let Ie=0;Ie<Se.length;Ie++){let Ce=Se[Ie],$e=null;if(f!==null)$e=f.getViewport(Ce);else{let ce=u.getViewSubImage(d,Ce);$e=ce.viewport,Ie===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let J=O[Ie];J===void 0&&(J=new Wt,J.layers.enable(Ie),J.viewport=new Mt,O[Ie]=J),J.matrix.fromArray(Ce.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ce.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Fe===!0&&I.cameras.push(J)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ie=u.getDepthInformation(Se[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(de&&de.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<Se.length;Ie++){let Ce=Se[Ie].camera;if(Ce){let $e=x[Ce];$e||($e=new pr,x[Ce]=$e);let J=u.getCameraImage(Ce);$e.sourceTexture=J}}}}for(let Se=0;Se<b.length;Se++){let Fe=M[Se],de=b[Se];Fe!==null&&de!==void 0&&de.update(Fe,pe,c||o)}ie&&ie(K,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Be=new Jd;Be.setAnimationLoop(se),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},ay=new gt,lf=new Ke;lf.set(-1,0,0,0,1,0,0,0,1);function ly(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Kc(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,v,E,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),y(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,v,E):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Qt&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Qt&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),E=v.envMap,_=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lf),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,v,E){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=E*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Qt&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function y(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,e,t,n){let s={},r={};function o(v,E){let _=E.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,E){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",p));let b=E.program;n.updateUBOMapping(v,b);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),_=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,g=_.length;M<g;M++){let S=_[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],M,C,b);else h(S,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,_,b){if(d(v,E,_,b)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let A=g[C],L=y(A,!0);u(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,E,_){typeof v=="number"||typeof v=="boolean"?E[_]=v:v.isMatrix3?(E[_]=v.elements[0],E[_+1]=v.elements[1],E[_+2]=v.elements[2],E[_+3]=0,E[_+4]=v.elements[3],E[_+5]=v.elements[4],E[_+6]=v.elements[5],E[_+7]=0,E[_+8]=v.elements[6],E[_+9]=v.elements[7],E[_+10]=v.elements[8],E[_+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-_),_):v.toArray(E,_)}function d(v,E,_,b){let M=v.value,g=E+"_"+_;if(Array.isArray(M)){b[g]===void 0&&(b[g]=[]);let S=b[g],C=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(C=!0);return C}return f(M,b,g)}function f(v,E,_){if(E[_]===void 0)return typeof v=="number"||typeof v=="boolean"?E[_]=v:ArrayBuffer.isView(v)?E[_]=v.slice():E[_]=v.clone(),!0;{let b=E[_];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return E[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let E=v.uniforms,_=0,b=16;for(let g=0,S=E.length;g<S;g++){let C=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,L=C.length;A<L;A++){let O=C[A],I=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(E[g])||Array.isArray(O.value),H=_;for(let z=0,ee=I.length;z<ee;z++){let Y=I[z],k=y(Y,B),ie=_%b,se=ie%k.boundary,Be=ie+se;_+=se,Be!==0&&b-Be<k.storage&&(_+=b-Be),z===0&&(H=_),_+=k.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((_-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=_%b;return M>0&&(_+=b-M),v.__size=_,v.__cache={},this}function y(v,E){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function uy(){return Gn===null&&(Gn=new hr(hy,16,16,yi,Tn),Gn.name="DFG_LUT",Gn.minFilter=Kt,Gn.magFilter=Kt,Gn.wrapS=Dn,Gn.wrapT=Dn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var al=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=f,p=new Set([Sa,ba,Ma]),x=new Set([en,wn,Rs,zi,_a,ya]),v=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,g=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,I=null,B=null,H=null;this._outputColorSpace=Ct;let X=0,z=0,ee=null,Y=-1,k=null,ie=new Mt,se=new Mt,Be=null,K=new tt(0),pe=0,Se=t.width,Fe=t.height,de=1,Re=null,ft=null,Ie=new Mt(0,0,Se,Fe),Ce=new Mt(0,0,Se,Fe),$e=!1,J=new di,ce=new Ko,$=!1,ne=!1,re=new gt,ze=new U,Pe=new Mt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function st(){return ee===null?de:1}let D=n;function yt(T,N){return t.getContext(T,N)}let Je,ct,me,At,Ge,Ye,R,w,G,oe,te,ge,_e,Q,j,xe,Le,P,Z,ae,fe,be,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let N="webgl2";if(D=yt(N,T),D===null)throw yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve("WebGLRenderer: "+T.message),T}function Xe(){Je=new bx(D),Je.init(),fe=new sy(D,Je),ct=new ux(D,Je,e,fe),me=new ny(D,Je),ct.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),I=D.createFramebuffer(),B=D.createFramebuffer(),H=D.createFramebuffer(),At=new wx(D),Ge=new G_,Ye=new iy(D,Je,me,Ge,ct,fe,At),R=new Mx(A),w=new Em(D),be=new cx(D,w),G=new Sx(D,w,At,be),oe=new Ax(D,G,w,be,At),P=new Tx(D,ct,Ye),j=new dx(Ge),te=new H_(A,R,Je,ct,be,j),ge=new ly(A,Ge),_e=new W_,Q=new Z_(Je),Le=new lx(A,R,me,oe,m,l),xe=new ty(A,oe,ct),Ee=new cy(D,At,ct,me),Z=new hx(D,Je,At),ae=new Ex(D,Je,At),At.programs=te.programs,A.capabilities=ct,A.extensions=Je,A.properties=Ge,A.renderLists=_e,A.shadowMap=xe,A.state=me,A.info=At}y!==en&&(C=new Cx(y,t.width,t.height,a,s,r));let le=new ch(A,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(T){T===void 0||T===de||(de=T,this.setSize(Se,Fe,!1))},this.getSize=function(T){return T.set(Se,Fe)},this.setSize=function(T,N,q=!0){if(le.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Fe=N,t.width=Math.floor(T*de),t.height=Math.floor(N*de),q===!0&&(t.style.width=T+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Se*de,Fe*de).floor()},this.setDrawingBufferSize=function(T,N,q){Se=T,Fe=N,de=q,t.width=Math.floor(T*q),t.height=Math.floor(N*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===en){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,N,q,V){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,N,q,V),me.viewport(ie.copy(Ie).multiplyScalar(st()).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,N,q,V){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,N,q,V),me.scissor(se.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){me.setScissorTest($e=T)},this.setOpaqueSort=function(T){Re=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let V=0;if(T){let W=!1;if(ee!==null){let ye=ee.texture.format;W=p.has(ye)}if(W){let ye=ee.texture.type,De=x.has(ye),ve=Le.getClearColor(),Ae=Le.getClearAlpha(),He=ve.r,qe=ve.g,at=ve.b;De?(v[0]=He,v[1]=qe,v[2]=at,v[3]=Ae,D.clearBufferuiv(D.COLOR,0,v)):(E[0]=He,E[1]=qe,E[2]=at,E[3]=Ae,D.clearBufferiv(D.COLOR,0,E))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),Le.dispose(),_e.dispose(),Q.dispose(),Ye.dispose(),Ge.dispose(),R.dispose(),oe.dispose(),G.dispose(),be.dispose(),Ee.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",yh),le.removeEventListener("sessionend",vh),Si.stop()};function et(T){T.preventDefault(),nr("WebGLRenderer: Context Lost."),L=!0}function Oe(){nr("WebGLRenderer: Context Restored."),L=!1;let T=At.autoReset,N=xe.enabled,q=xe.autoUpdate,V=xe.needsUpdate,W=xe.type;Xe(),At.autoReset=T,xe.enabled=N,xe.autoUpdate=q,xe.needsUpdate=V,xe.type=W}function we(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let N=T.target;N.removeEventListener("dispose",nt),It(N)}function It(T){mn(T),Ge.remove(T)}function mn(T){let N=Ge.get(T).programs;N!==void 0&&(N.forEach(function(q){te.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,V,W,ye){N===null&&(N=Ze);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=Ff(T,N,q,V,W);me.setMaterial(V,De);let Ae=q.index,He=1;if(V.wireframe===!0){if(Ae=G.getWireframeAttribute(q),Ae===void 0)return;He=2}let qe=q.drawRange,at=q.attributes.position,Ue=qe.start*He,ot=(qe.start+qe.count)*He;ye!==null&&(Ue=Math.max(Ue,ye.start*He),ot=Math.min(ot,(ye.start+ye.count)*He)),Ae!==null?(Ue=Math.max(Ue,0),ot=Math.min(ot,Ae.count)):at!=null&&(Ue=Math.max(Ue,0),ot=Math.min(ot,at.count));let Rt=ot-Ue;if(Rt<0||Rt===1/0)return;be.setup(W,V,ve,q,Ae);let vt,_t=Z;if(Ae!==null&&(vt=w.get(Ae),_t=ae,_t.setIndex(vt)),W.isMesh)V.wireframe===!0?(me.setLineWidth(V.wireframeLinewidth*st()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(W.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),me.setLineWidth(zt*st()),W.isLineSegments?_t.setMode(D.LINES):W.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else W.isPoints?_t.setMode(D.POINTS):W.isSprite&&_t.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zt=W._multiDrawStarts,Ne=W._multiDrawCounts,qt=W._multiDrawCount,pt=Ae?w.get(Ae).bytesPerElement:1,Ei=Ge.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)Ei.setValue(D,"_gl_DrawID",Ht),_t.render(zt[Ht]/pt,Ne[Ht])}else if(W.isInstancedMesh)_t.renderInstances(Ue,Rt,W.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,zt);_t.renderInstances(Ue,Rt,Ne)}else _t.render(Ue,Rt)};function _h(T,N,q,V){O!==null&&T.isNodeMaterial&&O.setObject(V,T),$===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,Us(T,N,V),T.side=xi,T.needsUpdate=!0,Us(T,N,V),T.side=Xt):Us(T,N,V)}this.compile=function(T,N,q=null){q===null&&(q=T),O!==null&&O.renderStart(T,N,q),M=Q.get(q),M.init(N),S.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),ne=this.localClippingEnabled,$=j.init(this.clippingPlanes,ne),$===!0&&j.setGlobalState(this.clippingPlanes,N),O!==null&&xe.render(M.state.shadowsArray,q,N);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let ve=ye[De];_h(ve,q,N,W),V.add(ve)}else _h(ye,q,N,W),V.add(ye)}),M=S.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(T,N,q=null){let V=this.compile(T,N,q);return new Promise(W=>{function ye(){if(V.forEach(function(De){let Ae=Ge.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(De)}),V.size===0){W(T);return}setTimeout(ye,10)}Je.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Sl=null;function Df(T){Sl&&Sl(T)}function yh(){Si.stop()}function vh(){Si.start()}let Si=new Jd;Si.setAnimationLoop(Df),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){Sl=T,le.setAnimationLoop(T),T===null?Si.stop():Si.start()},le.addEventListener("sessionstart",yh),le.addEventListener("sessionend",vh),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,N);let q=le.enabled===!0&&le.isPresenting===!0,V=C!==null&&(ee===null||q)&&C.begin(A,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,ee),M=Q.get(T,S.length),M.init(N),M.state.textureUnits=Ye.getTextureUnits(),S.push(M),re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ce.setFromArrayCamera(N):J.setFromProjectionMatrix(re,un,N.reversedDepth),ne=this.localClippingEnabled,$=j.init(this.clippingPlanes,ne),b=_e.get(T,g.length),b.init(),g.push(b),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&El(De,N,-1/0,A.sortObjects)}El(T,N,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(Re,ft),je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,je&&Le.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),$===!0&&j.beginShadows();let W=M.state.shadowsArray;if(xe.render(W,T,N),$===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){let De=b.opaque,ve=b.transmissive;if(M.setupLights(),N.isArrayCamera){let Ae=N.cameras;if(ve.length>0)for(let He=0,qe=Ae.length;He<qe;He++){let at=Ae[He];bh(De,ve,T,at)}je&&Le.render(T);for(let He=0,qe=Ae.length;He<qe;He++){let at=Ae[He];Mh(b,T,at,at.viewport)}}else ve.length>0&&bh(De,ve,T,N),je&&Le.render(T),Mh(b,T,N)}ee!==null&&z===0&&(Ye.updateMultisampleRenderTarget(ee),Ye.updateRenderTargetMipmap(ee)),V&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),be.resetDefaultState(),Y=-1,k=null,S.pop(),S.length>0?(M=S[S.length-1],Ye.setTextureUnits(M.state.textureUnits),$===!0&&j.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,O!==null&&O.renderEnd()};function El(T,N,q,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let De=N.isArrayCamera?ce:J;if(!T.frustumCulled||T.intersectsFrustum(De)){V&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);let ve=oe.update(T),Ae=T.material;Ae.visible&&b.push(T,ve,Ae,q,Pe.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let De=N.isArrayCamera?ce:J;if(!T.frustumCulled||T.intersectsFrustum(De)){let ve=oe.update(T),Ae=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Pe.copy(ve.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(Ae)){let He=ve.groups;for(let qe=0,at=He.length;qe<at;qe++){let Ue=He[qe],ot=Ae[Ue.materialIndex];ot&&ot.visible&&b.push(T,ve,ot,q,Pe.z,Ue,N)}}else Ae.visible&&b.push(T,ve,Ae,q,Pe.z,null,N)}}}let ye=T.children;for(let De=0,ve=ye.length;De<ve;De++)El(ye[De],N,q,V)}function Mh(T,N,q,V){let{opaque:W,transmissive:ye,transparent:De}=T;M.setupLightsView(q),$===!0&&j.setGlobalState(A.clippingPlanes,q),V&&me.viewport(ie.copy(V)),W.length>0&&qr(W,N,q),ye.length>0&&qr(ye,N,q),De.length>0&&qr(De,N,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function bh(T,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ue=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new rn(1,1,{generateMipmaps:!0,type:Ue?Tn:en,minFilter:ki,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[V.id],De=V.viewport||ie;ye.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Ae=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(K),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),je&&Le.render(q);let qe=A.toneMapping;A.toneMapping=zn;let at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),$===!0&&j.setGlobalState(A.clippingPlanes,V),qr(T,q,V),Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ot=0,Rt=N.length;ot<Rt;ot++){let vt=N[ot],{object:_t,geometry:zt,material:Ne,group:qt}=vt;if(Ne.side===Xt&&_t.layers.test(V.layers)){let pt=Ne.side;Ne.side=Qt,Ne.needsUpdate=!0,Sh(_t,q,V,zt,Ne,qt),Ne.side=pt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye))}A.setRenderTarget(ve,Ae,He),A.setClearColor(K,pe),at!==void 0&&(V.viewport=at),A.toneMapping=qe}function qr(T,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){let De=T[W],{object:ve,geometry:Ae,group:He}=De,qe=De.material;qe.allowOverride===!0&&V!==null&&(qe=V),ve.layers.test(q.layers)&&Sh(ve,N,q,Ae,qe,He)}}function Sh(T,N,q,V,W,ye){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(A,N,q,V,W,ye),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,N,q,V,T,ye),W.transparent===!0&&W.side===Xt&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,A.renderBufferDirect(q,N,V,W,T,ye),W.side=xi,W.needsUpdate=!0,A.renderBufferDirect(q,N,V,W,T,ye),W.side=Xt):A.renderBufferDirect(q,N,V,W,T,ye),T.onAfterRender(A,N,q,V,W,ye)}function Eh(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function Us(T,N,q){N.isScene!==!0&&(N=Ze);let V=Ge.get(T),W=M.state.lights,ye=M.state.shadowsArray,De=W.state.version,ve=te.getParameters(T,W.state,ye,N,q,M.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ve),He=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,qe),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",nt),He=new Map,V.programs=He,V.programVariants=new Map);let at=He.get(Ae);if(at!==void 0){if(V.currentProgram===at&&V.lightsStateVersion===De)return Th(T,ve),at}else ve.uniforms=te.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,q,ve),T.onBeforeCompile(ve,A),at=te.acquireProgram(ve,Ae),He.set(Ae,at),V.uniforms=ve.uniforms;let Ue=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=j.uniform),Th(T,ve),V.needsLights=Of(T),V.lightsStateVersion=De,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Eh(M.state.lightProbeGridArray),V.currentProgram=at,V.uniformsList=null,at}function Nf(T,N,q,V,W){let ye=Ge.get(T),De=ye.currentProgram.id+","+V+","+W,ve=ye.programVariants.get(De);return ve===void 0?(ve=Us(T,N,q),ye.programVariants.set(De,ve)):(ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),ve}function wh(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Cs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Th(T,N){let q=Ge.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Ff(T,N,q,V,W){N.isScene!==!0&&(N=Ze),Ye.resetTextureUnits();let ye=N.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ve=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,He=R.get(V.envMap||De,Ae),qe=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,at=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,Rt=!!q.morphAttributes.color,vt=zn;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(vt=A.toneMapping);let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=_t!==void 0?_t.length:0,Ne=Ge.get(V),qt=M.state.lights;if($===!0&&(ne===!0||T!==k)){let St=T===k&&V.id===Y;j.setState(V,T,St)}let pt=!1,Ei=!1;V.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==qt.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==He||V.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==at||Ne.morphTargets!==Ue||Ne.morphNormals!==ot||Ne.morphColors!==Rt||Ne.morphTargetsCount!==zt||Ne.numLightProbeGrids!==Eh(M.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==vt)&&(Ei=!0):(pt=!0,Ne.__version=V.version);let Ht=Ne.currentProgram;(pt===!0||Ei===!0)&&(Ht=Ei===!0?Nf(V,N,W,ve,vt):Us(V,N,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,Ht,Ne));let Yr=!1,ri=!1,wi=!1,dt=Ht.getUniforms(),Ft=Ne.uniforms;if(me.useProgram(Ht.program)&&(Yr=!0,ri=!0,wi=!0),V.id!==Y&&(Y=V.id,ri=!0),Yr||k!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",T.projectionMatrix),dt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Lt=dt.map.cameraPosition;Lt!==void 0&&Lt.setValue(D,ze.setFromMatrixPosition(T.matrixWorld)),ct.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,ri=!0,wi=!0)}if(Ne.needsLights&&(qt.state.sunShadowMap.length>0&&dt.setValue(D,"sunShadowMap",qt.state.sunShadowMap,Ye),qt.state.directionalShadowMap.length>0&&dt.setValue(D,"directionalShadowMap",qt.state.directionalShadowMap,Ye),qt.state.spotShadowMap.length>0&&dt.setValue(D,"spotShadowMap",qt.state.spotShadowMap,Ye),qt.state.pointShadowMap.length>0&&dt.setValue(D,"pointShadowMap",qt.state.pointShadowMap,Ye)),W.isSkinnedMesh){dt.setOptional(D,W,"bindMatrix"),dt.setOptional(D,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),dt.setValue(D,"boneTexture",St.boneTexture,Ye))}W.isBatchedMesh&&(dt.setOptional(D,W,"batchingTexture"),dt.setValue(D,"batchingTexture",W._matricesTexture,Ye),dt.setOptional(D,W,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",W._indirectTexture,Ye),dt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",W._colorsTexture,Ye));let gn=q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&P.update(W,q,Ht),(ri||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,dt.setValue(D,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ft.envMapIntensity.value=N.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=uy()),ri){if(dt.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Uf(Ft,wi),ye&&V.fog===!0&&ge.refreshFogUniforms(Ft,ye),ge.refreshMaterialUniforms(Ft,V,de,Fe,M.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let St=_,Lt=0;for(let Cn of M.state.lightProbeGridArray)Cn.texture!==null&&(St.textures[Lt]=Cn.texture,St.min[Lt]=Cn.boundingBox.min,St.max[Lt]=Cn.boundingBox.max,St.resolution[Lt]=Cn.resolution,St.intensity[Lt]=Cn.intensity,Lt++);for(let Cn in St)St[Cn].length=Lt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution,Ft.probesIntensity.value=St.intensity}Cs.upload(D,wh(Ne),Ft,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Cs.upload(D,wh(Ne),Ft,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(D,"center",W.center),dt.setValue(D,"modelViewMatrix",W.modelViewMatrix),dt.setValue(D,"normalMatrix",W.normalMatrix),dt.setValue(D,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let St=V.uniformsGroups;for(let Lt=0,Cn=St.length;Lt<Cn;Lt++){let Rh=St[Lt];Ee.update(Rh,Ht),Ee.bind(Rh,Ht)}}return Ht}function Uf(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Of(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,N,q){let V=Ge.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=N,Ge.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=Ge.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){ee=T,X=N,z=q;let V=null,W=!1,ye=!1;if(T){let ve=Ge.get(T);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(T.viewport),se.copy(T.scissor),Be=T.scissorTest,me.viewport(ie),me.scissor(se),me.setScissorTest(Be),Y=-1;return}else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(ve.__hasExternalTextures)Ye.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(ve.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let He=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[N])?V=He[N][q]:V=He[N],W=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?V=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[q]:V=He,ie.copy(T.viewport),se.copy(T.scissor),Be=T.scissorTest}else ie.copy(Ie).multiplyScalar(de).round(),se.copy(Ce).multiplyScalar(de).round(),Be=$e;if(q!==0&&(V=I),me.bindFramebuffer(D.FRAMEBUFFER,V)&&me.drawBuffers(T,V),me.viewport(ie),me.scissor(se),me.setScissorTest(Be),W){let ve=Ge.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,q)}else if(ye){let ve=N;for(let Ae=0;Ae<T.textures.length;Ae++){let He=Ge.get(T.textures[Ae]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ae,He.__webglTexture,q,ve)}}else if(T!==null&&q!==0){let ve=Ge.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,q)}Y=-1};function Ah(T){let N=Ge.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=ct.textureFormatReadable(T.format),N.__typeReadable=ct.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,V,W,ye,De,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let He=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);try{let qe=T.textures[ve],at=qe.format,Ue=qe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ot=Ah(qe);if(ot.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&q>=0&&q<=T.height-W&&D.readPixels(N,q,V,W,fe.convert(at),fe.convert(Ue),ye)}finally{me.bindFramebuffer(D.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,V,W,ye,De,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(N>=0&&N<=T.width-V&&q>=0&&q<=T.height-W){let He=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);let qe=T.textures[ve],at=qe.format,Ue=qe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ot=Ah(qe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,ye.byteLength,D.STREAM_READ),D.readPixels(N,q,V,W,fe.convert(at),fe.convert(Ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(D.READ_FRAMEBUFFER,He);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yd(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ye),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Rt),D.deleteSync(vt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let V=Math.pow(2,-q),W=Math.floor(T.image.width*V),ye=Math.floor(T.image.height*V),De=N!==null?N.x:0,ve=N!==null?N.y:0;Ye.setTexture2D(T,0),me.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,De,ve,W,ye),me.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,V=null,W=0,ye=0){let De,ve,Ae,He,qe,at,Ue,ot,Rt,vt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(q!==null)De=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,He=q.min.x,qe=q.min.y,at=q.isBox3?q.min.z:0;else{let dt=Math.pow(2,-W);De=Math.floor(T.width*dt),ve=Math.floor(T.height*dt),T.isDataArrayTexture?Ae=vt.depth:T.isData3DTexture?Ae=Math.floor(vt.depth*dt):Ae=1,He=0,qe=0,at=0}V!==null?(Ue=V.x,ot=V.y,Rt=V.z):(Ue=0,ot=0,Rt=0);let _t=fe.convert(N.format),zt=fe.convert(N.type),Ne;N.isData3DTexture?(Ye.setTexture3D(N,0),Ne=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),Ne=D.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),Ne=D.TEXTURE_2D),me.activeTexture(D.TEXTURE0),me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let qt=me.getParameter(D.UNPACK_ROW_LENGTH),pt=me.getParameter(D.UNPACK_IMAGE_HEIGHT),Ei=me.getParameter(D.UNPACK_SKIP_PIXELS),Ht=me.getParameter(D.UNPACK_SKIP_ROWS),Yr=me.getParameter(D.UNPACK_SKIP_IMAGES);me.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),me.pixelStorei(D.UNPACK_SKIP_PIXELS,He),me.pixelStorei(D.UNPACK_SKIP_ROWS,qe),me.pixelStorei(D.UNPACK_SKIP_IMAGES,at);let ri=T.isDataArrayTexture||T.isData3DTexture,wi=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let dt=Ge.get(T),Ft=Ge.get(N),gn=Ge.get(dt.__renderTarget),St=Ge.get(Ft.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Ae;Lt++)ri&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,W,at+Lt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ye,Rt+Lt)),D.blitFramebuffer(He,qe,He+De,qe+ve,Ue,ot,Ue+De,ot+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ge.has(T)){let dt=Ge.get(T),Ft=Ge.get(N);me.bindFramebuffer(D.READ_FRAMEBUFFER,B),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let gn=0;gn<Ae;gn++)ri?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.__webglTexture,W,at+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,W),wi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,ye,Rt+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,ye),W!==0?D.blitFramebuffer(He,qe,He+De,qe+ve,Ue,ot,Ue+De,ot+ve,D.COLOR_BUFFER_BIT,D.NEAREST):wi?D.copyTexSubImage3D(Ne,ye,Ue,ot,Rt+gn,He,qe,De,ve):D.copyTexSubImage2D(Ne,ye,Ue,ot,He,qe,De,ve);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else wi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ne,ye,Ue,ot,Rt,De,ve,Ae,_t,zt,vt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ne,ye,Ue,ot,Rt,vt.width,vt.height,Ae,_t,vt.data):D.texSubImage3D(Ne,ye,Ue,ot,Rt,De,ve,Ae,_t,zt,vt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ye,Ue,ot,De,ve,_t,zt,vt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ye,Ue,ot,vt.width,vt.height,_t,vt.data):D.texSubImage2D(D.TEXTURE_2D,ye,Ue,ot,De,ve,_t,zt,vt);me.pixelStorei(D.UNPACK_ROW_LENGTH,qt),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Ei),me.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),me.pixelStorei(D.UNPACK_SKIP_IMAGES,Yr),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){X=0,z=0,ee=null,me.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var hh=new Map;function cf(i="solid",e="#2563eb"){let t=`${i}_${e}`;if(hh.has(t))return hh.get(t);let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");if(s.fillStyle=e,s.fillRect(0,0,256,256),i==="hawaiian"){let o=["#fde047","#38bdf8","#ffffff","#4ade80"];for(let a=0;a<28;a++){let l=a*67%240+8,c=a*93%240+8;s.fillStyle=o[a%o.length];for(let h=0;h<5;h++){let u=h/5*Math.PI*2;s.beginPath(),s.arc(l+Math.cos(u)*9,c+Math.sin(u)*9,6,0,Math.PI*2),s.fill()}s.fillStyle="#f97316",s.beginPath(),s.arc(l,c,4,0,Math.PI*2),s.fill()}}else if(i==="knit"){s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=3;for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)s.beginPath(),s.moveTo(a+16,o),s.lineTo(a+32,o+16),s.lineTo(a+16,o+32),s.lineTo(a,o+16),s.closePath(),s.stroke()}else i==="uniform"&&(s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=4,s.beginPath(),s.moveTo(128,0),s.lineTo(128,256),s.stroke());let r=new fn(n);return r.colorSpace=Ct,r.userData.shared=!0,hh.set(t,r),r}function Ls(){let i=document.createElement("canvas");i.width=320,i.height=128;let e=i.getContext("2d"),t=new fn(i);t.colorSpace=Ct;let n=new Li({map:t,transparent:!0,depthTest:!1}),s=new ys(n);return s.scale.set(1.15,.46,1),s.userData={canvas:i,ctx:e,tex:t,lastKey:""},s}function pn(i,e,t,n="#38bdf8",s=null){let{canvas:r,ctx:o,tex:a}=i.userData,l=`${e}|${t}|${n}|${s!==null?Math.round(s*20):-1}`;if(i.userData.lastKey!==l){if(i.userData.lastKey=l,o.clearRect(0,0,r.width,r.height),!e){i.visible=!1;return}i.visible=!0,o.fillStyle="rgba(15, 23, 42, 0.9)",o.strokeStyle=n,o.lineWidth=6,o.beginPath(),o.roundRect(10,10,300,96,22),o.fill(),o.stroke(),o.fillStyle=n,o.beginPath(),o.moveTo(148,106),o.lineTo(172,106),o.lineTo(160,124),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.font="bold 28px -apple-system, BlinkMacSystemFont, sans-serif",o.textAlign="center",o.fillText(e.slice(0,14),160,50),t&&(o.fillStyle="#cbd5e1",o.font="20px -apple-system, BlinkMacSystemFont, sans-serif",o.fillText(t.slice(0,18),160,80)),s!==null&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(28,88,264,10),o.fillStyle=s<.3?"#ef4444":n,o.fillRect(28,88,Math.max(0,Math.min(264,264*s)),10)),a.needsUpdate=!0}}function Gi(i,e="rgba(15,23,42,0.85)",t="#facc15"){let n=document.createElement("canvas");n.width=220,n.height=64;let s=n.getContext("2d");s.fillStyle=e,s.strokeStyle=t,s.lineWidth=4,s.beginPath(),s.roundRect(6,6,208,52,14),s.fill(),s.stroke(),s.fillStyle="#f8fafc",s.font="bold 26px -apple-system, BlinkMacSystemFont, sans-serif",s.textAlign="center",s.fillText(i,110,41);let r=new fn(n);r.colorSpace=Ct;let o=new ys(new Li({map:r,transparent:!0}));return o.scale.set(.56,.16,1),o}function hf(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#1c545b",e.fillRect(0,0,256,256),e.fillStyle="#205f66";for(let n=0;n<256;n+=16)for(let s=0;s<256;s+=16)(s+n)/16%2===0&&e.fillRect(s,n,8,8);e.fillStyle="rgba(241, 245, 249, 0.85)",e.fillRect(82,0,3,256),e.fillRect(89,0,3,256),e.fillRect(164,0,3,256),e.fillRect(171,0,3,256);let t=new fn(i);return t.wrapS=Jn,t.wrapT=Jn,t.repeat.set(1,5),e.closePath?.(),t.colorSpace=Ct,t}function uf(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#2b303a",e.fillRect(0,0,256,256),e.strokeStyle="rgba(226, 232, 240, 0.42)",e.lineWidth=3,e.lineCap="round";for(let n=16;n<256;n+=32)for(let s=16;s<256;s+=32){let r=(s+n)/32%2===0;e.beginPath(),r?(e.moveTo(s-7,n-7),e.lineTo(s+7,n+7)):(e.moveTo(s+7,n-7),e.lineTo(s-7,n+7)),e.stroke()}let t=new fn(i);return t.wrapS=Jn,t.wrapT=Jn,t.repeat.set(3,3),t.colorSpace=Ct,t}function df(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=new fn(i);return t.colorSpace=Ct,{canvas:i,ctx:e,tex:t}}function ff(i,e){let{ctx:t,tex:n}=i;if(t.fillStyle="#090f1d",t.fillRect(0,0,512,256),!e.powerOn){t.fillStyle="#ef4444",t.font="bold 30px monospace",t.textAlign="center",t.fillText("NO POWER / CHECK BREAKER",256,134),n.needsUpdate=!0;return}t.save(),t.beginPath(),t.rect(14,16,224,224),t.clip(),t.translate(126,128),t.rotate(-e.rollDeg*Math.PI/180);let s=e.pitchDeg*4.5;t.fillStyle="#0284c7",t.fillRect(-200,-220+s,400,220),t.fillStyle="#92400e",t.fillRect(-200,s,400,220),t.strokeStyle="#ffffff",t.lineWidth=3,t.beginPath(),t.moveTo(-180,s),t.lineTo(180,s),t.stroke(),t.restore(),t.strokeStyle="#facc15",t.lineWidth=4,t.beginPath(),t.moveTo(94,128),t.lineTo(118,128),t.moveTo(134,128),t.lineTo(158,128),t.stroke(),t.strokeStyle="#334155",t.lineWidth=2,t.strokeRect(256,16,242,224),t.strokeStyle="#22c55e",t.setLineDash([8,6]),t.beginPath(),t.moveTo(377,26),t.lineTo(377,154),t.stroke(),t.setLineDash([]);let r=Math.max(-90,Math.min(90,Number.isFinite(e.lateralOffsetM)?e.lateralOffsetM/25*90:e.headingOffsetKm*18));t.fillStyle=(Number.isFinite(e.lateralOffsetM)?Math.abs(e.lateralOffsetM)>25:Math.abs(e.headingOffsetKm)>2.2)?"#ef4444":"#38bdf8",t.beginPath(),t.moveTo(377+r,95),t.lineTo(366+r,118),t.lineTo(388+r,118),t.closePath(),t.fill(),t.fillStyle="#e2e8f0",t.font="bold 20px monospace",t.textAlign="left",t.fillText(`SPD ${Math.round(e.speedKmh)} km/h`,270,184),t.fillText(`ALT ${Math.round(e.altitudeM)} m`,270,210),t.fillStyle=e.autopilot?"#4ade80":"#facc15",t.fillText(`AP:${e.autopilot?"ON":"OFF"}  DST:${e.distanceRemainingKm.toFixed(1)}km`,270,234),n.needsUpdate=!0}function pf(){let i=document.createElement("canvas");i.width=768,i.height=72;let e=i.getContext("2d"),t=new fn(i);return t.colorSpace=Ct,{canvas:i,ctx:e,tex:t,lastKey:""}}function mf(i,e,t){let n=t.some(u=>u.kind.includes("fire")),r=[{label:"STALL",on:e.warning==="STALL",color:"#ef4444"},{label:"FIRE",on:n,color:"#ef4444"},{label:"GEAR",on:e.gearDown,color:"#22c55e"},{label:"AUTO",on:e.autopilot,color:"#38bdf8"},{label:"BELTS",on:e.seatbeltSign,color:"#facc15"},{label:"FLAPS",on:e.flapsDown,color:"#facc15"},{label:"BRAKE",on:e.braking,color:"#f97316"},{label:"POWER",on:e.powerOn,color:"#22c55e"},{label:"DOOR",on:e.doorOpen,color:"#ef4444"}],o=r.map(u=>u.on?"1":"0").join("");if(i.lastKey===o)return;i.lastKey=o;let{ctx:a,tex:l}=i;a.fillStyle="#0b1220",a.fillRect(0,0,768,72);let c=78,h=6;r.forEach((u,d)=>{let f=10+d*(c+h);a.fillStyle=u.on?u.color:"#1e293b",a.beginPath(),a.roundRect(f,12,c,48,8),a.fill(),a.fillStyle=u.on?"#090f1d":"#475569",a.font="bold 17px monospace",a.textAlign="center",a.fillText(u.label,f+c/2,42)}),l.needsUpdate=!0}function uh(i,e){let t=document.createElement("canvas");t.width=160,t.height=160;let n=t.getContext("2d"),s=new fn(t);return s.colorSpace=Ct,{canvas:t,ctx:n,tex:s,title:i,maxVal:e,lastVal:-999}}function dh(i,e){let t=Math.round(e);if(Math.abs(t-i.lastVal)<2)return;i.lastVal=t;let{ctx:n,tex:s,title:r,maxVal:o}=i;n.clearRect(0,0,160,160),n.fillStyle="#0f172a",n.beginPath(),n.arc(80,80,74,0,Math.PI*2),n.fill(),n.strokeStyle="#facc15",n.lineWidth=6,n.stroke();let a=(h,u,d)=>{n.strokeStyle=d,n.lineWidth=10,n.beginPath(),n.arc(80,80,56,h,u),n.stroke()};a(Math.PI*.75,Math.PI*1.45,"#22c55e"),a(Math.PI*1.45,Math.PI*1.9,"#facc15"),a(Math.PI*1.9,Math.PI*2.25,"#ef4444"),n.fillStyle="#cbd5e1",n.font="bold 16px monospace",n.textAlign="center",n.fillText(r,80,56),n.fillStyle="#f8fafc",n.font="bold 20px monospace",n.fillText(String(t),80,128);let l=Math.max(0,Math.min(1,e/o)),c=Math.PI*.75+l*Math.PI*1.5;n.strokeStyle="#f97316",n.lineWidth=5,n.beginPath(),n.moveTo(80,80),n.lineTo(80+Math.cos(c)*52,80+Math.sin(c)*52),n.stroke(),n.fillStyle="#f8fafc",n.beginPath(),n.arc(80,80,7,0,Math.PI*2),n.fill(),s.needsUpdate=!0}function Vi(i,e="#ffffff"){let t=new Qe,n=new ue({color:e,roughness:.42,metalness:.12}),s=new ue({color:"#f8fafc",roughness:.48}),r=new ue({color:"#fef3c7",roughness:.55}),o=new ue({color:"#1e293b",roughness:.38,metalness:.3}),a=new ue({color:"#cbd5e1",roughness:.22,metalness:.78}),l=new ue({color:"#b45309",roughness:.72}),c=new ue({color:"#f59e0b",roughness:.28,metalness:.65});if(i==="coffee"){let h=new F(new ke(.068,.048,.16,16),r);h.position.y=.085;let u=new F(new ke(.066,.058,.065,16),n);u.position.y=.085;let d=new F(new kt(.068,.009,8,18),s);d.rotation.x=Math.PI/2,d.position.y=.165;let f=new F(new ke(.072,.074,.022,16),o);f.position.y=.175,t.add(h,u,d,f)}else if(i==="soda"){let h=new F(new ke(.048,.048,.145,16),n);h.position.y=.078;let u=new F(new ke(.0495,.0495,.036,16),s);u.position.y=.08;let d=new F(new ke(.042,.048,.018,16),a);d.position.y=.156;let f=new F(new ke(.048,.042,.014,16),a);f.position.y=.007,t.add(h,u,d,f)}else if(i==="frozen_meal"||i==="hot_meal"){let h=i==="hot_meal",u=new F(new Me(.32,.045,.22),o);u.position.y=.025;let d=new F(new Me(.28,.025,.18),new ue({color:h?"#fbbf24":"#93c5fd",roughness:.35,metalness:h?.2:.4,emissive:h?"#ea580c":"#000000",emissiveIntensity:h?.28:0}));d.position.y=.05;let f=new F(new Me(.11,.035,.09),new ue({color:h?"#9a3412":"#60a5fa",roughness:.6}));f.position.set(-.06,.072,0);let m=new F(new En(.038,0),new ue({color:"#16a34a",roughness:.7}));m.position.set(.07,.075,-.03);let y=new F(new bt(.036,10,8),new ue({color:"#f59e0b",roughness:.65}));y.scale.set(1.1,.7,1),y.position.set(.07,.072,.045),t.add(u,d,f,m,y)}else if(i==="pillow"){let h=new F(new bt(.18,16,12),n);h.scale.set(1.15,.45,.9),h.position.y=.085;let u=new F(new kt(.17,.012,8,20),s);u.rotation.x=Math.PI/2,u.scale.set(1.12,.88,1),u.position.y=.085,t.add(h,u)}else if(i==="extinguisher"){let h=new F(new ke(.09,.09,.36,18),n);h.position.y=.19;let u=new F(new bt(.09,16,10),n);u.position.y=.37;let d=new F(new ke(.092,.092,.1,18),s);d.position.y=.22;let f=new F(new ke(.03,.035,.07,10),a);f.position.y=.46;let m=new F(new Me(.12,.02,.035),o);m.position.set(-.05,.49,0),m.rotation.z=.22;let y=new F(new Ut(.048,.14,12),o);y.position.set(.11,.41,0),y.rotation.z=-1.1;let p=new F(new ke(.024,.024,.02,12),c);p.rotation.x=Math.PI/2,p.position.set(0,.45,.045),t.add(h,u,d,f,m,y,p)}else if(i==="mop"){let h=new F(new ke(.02,.02,.88,12),l);h.position.y=.48;let u=new F(new ke(.024,.024,.14,12),n);u.position.y=.86;let d=new F(new Me(.18,.05,.07),a);d.position.y=.09,t.add(h,u,d);let f=new ue({color:"#38bdf8",roughness:.85});for(let m=-3;m<=3;m++){let y=new F(new Jt(.026,.08,5,8),f);y.position.set(m*.036,.04,m%2*.035),y.rotation.z=m*.12,t.add(y)}}else if(i==="ice_hammer"){let h=new F(new ke(.022,.025,.42,12),l);h.position.y=.21;let u=new F(new ke(.028,.028,.14,12),n);u.position.y=.08;let d=new F(new Me(.08,.07,.07),a);d.position.y=.41;let f=new F(new Ut(.035,.16,8),a);f.rotation.z=-Math.PI/2-.18,f.position.set(.1,.4,0);let m=new F(new Me(.09,.06,.06),a);m.position.set(-.08,.41,0),t.add(h,u,d,f,m)}else if(i==="duct_tape"){let h=new F(new kt(.095,.04,14,24),a);h.rotation.x=Math.PI/2,h.position.y=.045;let u=new F(new ke(.058,.058,.075,18,1,!0),l);u.position.y=.045,t.add(h,u)}else if(i==="cork_blaster"){let h=new F(new ke(.042,.052,.34,14),c);h.rotation.x=Math.PI/2,h.position.set(0,.17,-.06);let u=new F(new Me(.055,.15,.075),l);u.position.set(0,.075,.04),u.rotation.x=.2;let d=new F(new ke(.038,.03,.07,12),l);d.rotation.x=Math.PI/2,d.position.set(0,.17,-.25),t.add(h,u,d)}else if(i==="megaphone"){let h=new F(new Ut(.14,.3,18,1,!0),n);h.rotation.x=-Math.PI/2,h.position.set(0,.17,-.06);let u=new F(new kt(.14,.015,8,20),s);u.position.set(0,.17,-.21);let d=new F(new ke(.05,.05,.12,12),o);d.rotation.x=Math.PI/2,d.position.set(0,.17,.1);let f=new F(new Me(.045,.14,.055),o);f.position.set(0,.07,.08),f.rotation.x=.2,t.add(h,u,d,f)}else if(i==="wrench"){let h=new ue({color:"#e2e8f0",roughness:.18,metalness:.85,emissive:"#334155",emissiveIntensity:.14}),u=new ue({color:"#f59e0b",roughness:.45,metalness:.1,emissive:"#b45309",emissiveIntensity:.18}),d=new Qe;d.position.y=.048;let f=new F(new Me(.046,.022,.34),h),m=new F(new Me(.018,.024,.24),o),y=new F(new Me(.056,.032,.13),u);y.position.z=.02;let p=new F(new ke(.056,.056,.026,14),h);p.position.set(0,0,-.185);let x=new F(new Me(.026,.026,.078),h);x.position.set(-.034,0,-.228),x.rotation.y=.22;let v=new F(new Me(.026,.026,.078),h);v.position.set(.034,0,-.228),v.rotation.y=-.22;let E=new F(new kt(.042,.014,10,18),h);E.rotation.x=Math.PI/2,E.position.set(0,0,.205);let _=new F(new ke(.024,.024,.012,6),o);_.position.set(0,0,.205),d.add(f,m,y,p,x,v,E,_),d.rotation.y=.35,t.add(d)}else{let h=new F(new Me(.18,.18,.18),n);h.position.y=.09,t.add(h)}return t}function gf(i,e,t){if(!(!i||e.has(i))&&(e.add(i),!i.userData?.shared)){for(let n of Object.values(i))n&&typeof n=="object"&&n.isTexture&&!t.has(n)&&(t.add(n),n.userData?.shared||n.dispose());i.dispose()}}function bi(i,e={geoms:new Set,mats:new Set,texs:new Set}){if(!i)return;let{geoms:t,mats:n,texs:s}=e;i.traverse(r=>{if(!r.isSprite&&r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.userData?.shared||r.geometry.dispose()),r.material)if(Array.isArray(r.material))for(let o of r.material)gf(o,n,s);else gf(r.material,n,s)})}function hl(i){if(!i)return;let e={geoms:new Set,mats:new Set,texs:new Set};for(;i.children.length>0;){let t=i.children[i.children.length-1];i.remove(t),bi(t,e)}}var ul=["#f97316","#22c55e","#7c3aed","#0ea5e9","#ec4899","#eab308"];function dy(i,e,t){let n=new ue({color:"#0f172a",roughness:.32}),s=new ue({color:"#1d7874",roughness:.42}),r=new ue({color:"#fef3c7",roughness:.45}),o=new ue({color:"#facc15",roughness:.25,metalness:.78}),a=new ue({color:"#f97316",roughness:.38});if(e==="captain"||t){let l=new F(new ke(.27,.215,.17,22),s);l.position.set(0,.29,-.01),l.rotation.x=-.08;let c=new F(new ke(.222,.222,.045,22),r);c.position.set(0,.215,0);let h=new F(new ke(.25,.26,.024,18,1,!1,-.9,1.8),n);h.position.set(0,.195,.11),h.rotation.x=.16;let u=new F(new ke(.052,.052,.022,16),a);u.rotation.x=Math.PI/2,u.position.set(0,.295,.235);let d=new F(new Me(.11,.025,.018),o);d.position.set(-.08,.295,.23),d.rotation.z=.18;let f=d.clone();f.position.x=.08,f.rotation.z=-.18,i.add(l,c,h,u,d,f);return}if(e==="glasses"){for(let c of[-.095,.095]){let h=new F(new kt(.082,.012,8,20),n);h.position.set(c,.04,.265),i.add(h)}let l=new F(new Me(.05,.014,.014),n);l.position.set(0,.04,.265),i.add(l)}else if(e==="shades"){for(let c of[-.095,.095]){let h=new F(new Me(.15,.095,.03),n);h.position.set(c,.04,.27),i.add(h)}let l=new F(new Me(.32,.02,.025),o);l.position.set(0,.08,.27),i.add(l)}else if(e==="tinfoil"){let l=new ue({color:"#e2e8f0",roughness:.16,metalness:.92}),c=new F(new Ut(.22,.36,9),l);c.position.set(0,.34,0);let h=new F(new kt(.22,.028,7,14),l);h.rotation.x=Math.PI/2,h.position.set(0,.18,0);let u=new F(new ke(.008,.008,.14,6),l);u.position.set(0,.54,0),i.add(c,h,u)}else if(e==="fedora"){let l=new F(new ke(.32,.32,.026,20),n);l.position.set(0,.2,0);let c=new F(new ke(.17,.21,.16,16),n);c.position.set(0,.28,0);let h=new F(new ke(.2,.205,.036,16),new ue({color:"#dc2626"}));h.position.set(0,.225,0),i.add(l,c,h)}else if(e==="cap"){let l=new ue({color:"#a855f7",roughness:.48}),c=new F(new bt(.245,18,12,0,Math.PI*2,0,Math.PI/2),l);c.position.set(0,.12,0);let h=new F(new Me(.28,.028,.2),l);h.position.set(0,.13,.22),h.rotation.x=.14,i.add(c,h)}else if(e==="headband"){let l=new F(new kt(.245,.032,8,22),new ue({color:"#ef4444",roughness:.65}));l.rotation.x=Math.PI/2,l.position.set(0,.15,0),i.add(l)}}function fh({shirt:i="#1d7874",skin:e=null,hair:t="#1e293b",accessory:n=null,archetype:s=null,isCrew:r=!1,colourIndex:o=0,bulky:a=!1}){let l=new Qe,c=new Qe;l.add(c);let h=r?ul[o%ul.length]:e||ul[(o+2)%ul.length],u=new ue({color:h,roughness:.45,metalness:.04}),d=new ue({color:"#f8fafc",roughness:.48}),f=new ue({color:"#ea580c",roughness:.42}),m=new ue({color:"#facc15",roughness:.28,metalness:.72}),y=new ue({color:"#0f172a",roughness:.35}),p=new ue({color:"#1e293b",roughness:.7}),x=r?"uniform":"solid";s==="sunburnt_tourist"?x="hawaiian":s==="nervous_flyer"&&(x="knit");let v=r?"#1d7874":i,E=new ue({map:cf(x,v),roughness:.56}),_=a?.265:.23,b=new F(new Jt(_,.72,14,24),u);b.position.y=.96,b.castShadow=!0,c.add(b);let M=new F(new ke(_*1.03,_*1.01,.48,22),E);M.position.y=.68,c.add(M);let g=new F(new Me(.13,.09,.04),d);g.position.set(-.075,.91,_*.95),g.rotation.z=-.45;let S=g.clone();if(S.position.x=.075,S.rotation.z=.45,c.add(g,S),r||s==="air_marshal"){let Ie=new F(new Me(.065,.26,.032),f);Ie.position.set(0,.77,_*1.01);let Ce=new F(new fi(.042,0),f);Ce.position.set(0,.9,_*1.02),c.add(Ie,Ce);for(let $e of[-1,1]){let J=new F(new Me(.12,.028,.07),m);J.position.set($e*(_*.95),.93,0),J.rotation.z=-$e*.22,c.add(J)}}let C=new Qe;C.position.set(0,1.24,0),c.add(C);let A=new ue({color:"#ffffff",roughness:.18}),L=new ue({color:"#0f172a",roughness:.12,metalness:.1}),O=new ue({color:h,roughness:.45}),I=new ue({color:t,roughness:.7}),B=Ie=>{let Ce=new Qe;Ce.position.set(Ie*.095,.04,_*.86);let $e=new F(new bt(.088,18,16),A),J=new F(new bt(.036,12,12),L);J.position.set(0,0,.072);let ce=new F(new bt(.013,8,8),new xt({color:"#ffffff"}));ce.position.set(.014,.018,.098);let $=new F(new bt(.093,16,12,0,Math.PI*2,0,Math.PI*.52),O);$.rotation.x=-.75;let ne=new F(new Jt(.018,.085,5,8),I);return ne.rotation.z=Math.PI/2,ne.position.set(0,.115,.02),Ce.add($e,J,ce,$,ne),C.add(Ce),{eyePivot:Ce,pupil:J,lid:$,brow:ne}},H=B(-1),X=B(1),z=new Qe;z.position.set(0,-.11,_*.96);let ee=new F(new bt(.055,14,12),new ue({color:"#7f1d1d",roughness:.7}));ee.scale.set(1.25,.65,.45);let Y=new F(new bt(.034,10,8),new ue({color:"#fb7185",roughness:.5}));if(Y.position.set(0,-.02,.012),z.add(ee,Y),C.add(z),s==="shifty_character"||r&&o===2)for(let Ie of[-1,1]){let Ce=new F(new Jt(.022,.075,5,8),y);Ce.rotation.z=Ie*1.15,Ce.position.set(Ie*.055,-.055,_*1.02),C.add(Ce)}dy(C,n,r);let k=Ie=>{let Ce=new Qe;Ce.position.set(Ie*(_+.04),.88,0);let $e=new F(new ke(.068,.062,.14,12),E);$e.position.y=-.06;let J=new F(new Jt(.052,.24,8,12),u);J.position.y=-.22;let ce=new F(new bt(.072,12,10),u);return ce.position.y=-.38,Ce.add($e,J,ce),c.add(Ce),Ce},ie=k(-1),se=k(1),Be=Ie=>{let Ce=new Qe;Ce.position.set(Ie*.11,.42,0);let $e=new F(new Jt(.072,.2,6,10),p);$e.position.y=-.15;let J=new F(new Me(.12,.09,.21),y);return J.position.set(0,-.34,.045),Ce.add($e,J),c.add(Ce),Ce},K=Be(-1),pe=Be(1),Se=new Qe,Fe=new ue({color:"#cbd5e1",roughness:.2,metalness:.82});for(let Ie of[.64,.78,.92]){let Ce=new F(new kt(_+.035,.026,8,22),Fe);Ce.rotation.x=Math.PI/2,Ce.position.y=Ie,Se.add(Ce)}Se.visible=!1,c.add(Se);let de=new F(new Me(_*2.2,.055,.06),new ue({color:"#facc15",roughness:.4}));de.position.set(0,.62,_*.88),de.visible=!1,c.add(de);let Re=new Qe;Re.position.set(0,.82,.42),c.add(Re);let ft=Ls();return ft.position.set(0,2.02,0),l.add(ft),{root:l,bodyGroup:c,headGroup:C,leftEye:H,rightEye:X,mouthGroup:z,leftArm:ie,rightArm:se,leftLeg:K,rightLeg:pe,tapeGroup:Se,beltMesh:de,heldMount:Re,bubble:ft,blinkPhase:Math.random()*5,currentHeldKind:null}}function xf(i,e,t){let n=(t+i.blinkPhase)%3.8>3.65;if(e==="panic")i.leftEye.lid.rotation.x=-1.2,i.rightEye.lid.rotation.x=-1.2,i.leftEye.pupil.scale.setScalar(.65),i.rightEye.pupil.scale.setScalar(.65),i.leftEye.brow.rotation.z=Math.PI/2+.35,i.rightEye.brow.rotation.z=Math.PI/2-.35,i.mouthGroup.scale.set(1.3,1.9+Math.sin(t*24)*.25,1);else if(e==="angry")i.leftEye.lid.rotation.x=-.35,i.rightEye.lid.rotation.x=-.35,i.leftEye.pupil.scale.setScalar(.95),i.rightEye.pupil.scale.setScalar(.95),i.leftEye.brow.rotation.z=Math.PI/2-.42,i.rightEye.brow.rotation.z=Math.PI/2+.42,i.mouthGroup.scale.set(1.2,.5,1);else if(e==="sick")i.leftEye.lid.rotation.x=-.2,i.rightEye.lid.rotation.x=-.2,i.leftEye.pupil.position.x=Math.sin(t*8)*.025,i.rightEye.pupil.position.x=-Math.sin(t*8)*.025,i.mouthGroup.scale.set(.8,1.2,1);else{let s=n?.35:e==="waiting"?-.45:-.82;i.leftEye.lid.rotation.x=s,i.rightEye.lid.rotation.x=s,i.leftEye.pupil.scale.setScalar(1),i.rightEye.pupil.scale.setScalar(1),i.leftEye.pupil.position.x=0,i.rightEye.pupil.position.x=0,i.leftEye.brow.rotation.z=Math.PI/2,i.rightEye.brow.rotation.z=Math.PI/2,i.mouthGroup.scale.set(e==="thrilled"?1.35:.95,e==="thrilled"?1.25:.65,1)}}function _f(i,e,t){if(e.lost){i.root.visible=!1;return}i.root.visible=!0;let n=e.wandering?0:-.22;if(i.root.position.set(e.x,n+e.bounceY,e.z),i.root.rotation.y=e.wandering?Math.atan2(e.aisleX-e.x,1):Math.PI,i.bodyGroup.scale.y=1+Math.sin(t*2.8+i.blinkPhase)*.018,xf(i,e.expression||"happy",t),i.tapeGroup.visible=!!e.taped,i.beltMesh.visible=!!(e.buckled&&!e.wandering&&!e.taped),e.slapStunTimer>0?(i.headGroup.rotation.z=Math.sin(t*38)*.45,i.headGroup.rotation.y=Math.cos(t*30)*.55):(i.headGroup.rotation.z=Math.sin(t*1.4+i.blinkPhase)*.04,i.headGroup.rotation.y=Math.sin(t*1.5+e.seatX)*.16),e.bounceY>.08||e.expression==="panic")i.leftArm.rotation.x=-2.55+Math.sin(t*19)*.52,i.rightArm.rotation.x=-2.55-Math.sin(t*19)*.52;else if(e.wandering){let s=Math.sin(t*9.5);i.leftArm.rotation.x=s*.72,i.rightArm.rotation.x=-s*.72,i.leftLeg.rotation.x=-s*.62,i.rightLeg.rotation.x=s*.62}else i.leftArm.rotation.x=-.52,i.rightArm.rotation.x=-.52,i.leftLeg.rotation.x=-1.25,i.rightLeg.rotation.x=-1.25;if(e.bubbleText)pn(i.bubble,e.bubbleText,`${e.seatLabel} ${e.name}`,"#f43f5e",null);else if(e.need){let s=Math.max(0,e.need.timer/e.need.maxTimer);pn(i.bubble,`${e.need.icon} ${e.need.label}`,`${e.seatLabel} ${e.name} (+$${e.need.reward})`,"#38bdf8",s)}else e.stolenCash>0?pn(i.bubble,`\u{1F4B0} \u5077\u4E86 $${e.stolenCash}!`,"\u6309 [R] \u6247\u5DF4\u638C\u8FFD\u56DE","#f59e0b",null):!e.buckled&&!e.taped?pn(i.bubble,"\u{1F513} \u672A\u7CFB\u5B89\u5168\u5E26",`${e.seatLabel} \u6309 [E] \u6263\u7D27`,"#facc15",null):pn(i.bubble,"","","#38bdf8",null)}function yf(i,e,t,n){if(i.root.visible=e.connected&&!e.overboard,!i.root.visible)return;i.root.position.set(e.x,e.y+(e.crouching?-.25:0),e.z),i.root.rotation.y=e.yaw+Math.PI,i.bodyGroup.scale.y=1+Math.sin(n*3+i.blinkPhase)*.018,xf(i,e.slapStunTimer>0?"panic":"happy",n);let s=e.moving?Math.sin(n*12)*.68:0;i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,e.held?(i.leftArm.rotation.x=-1.2,i.rightArm.rotation.x=-1.2):(i.leftArm.rotation.x=-s*.8,i.rightArm.rotation.x=s*.8),e.slapStunTimer>0?i.headGroup.rotation.z=Math.sin(n*36)*.45:i.headGroup.rotation.z=0;let r=t?t.kind:null;i.currentHeldKind!==r&&(i.currentHeldKind=r,hl(i.heldMount),t&&i.heldMount.add(Vi(t.kind,t.color))),pn(i.bubble,e.name,e.isBot?"AI \u526F\u4E58\u961F\u53CB":"\u673A\u7EC4\u961F\u53CB","#22c55e",null)}function vf(i){let e=i.flight||{};if(i.phase==="debrief")return{left:"\u2708\uFE0F \u5F53\u524D\u9A7E\u9A76",right:"\u672C\u8D9F\u5DF2\u7ED3\u675F",urgent:!1};let t=i.players?.find(n=>n.id===e.pilotId);return t?{left:"\u2708\uFE0F \u5F53\u524D\u9A7E\u9A76",right:`${t.name}${t.connected===!1?" \xB7 \u79BB\u7EBF":""}`,urgent:t.connected===!1}:e.autopilot===!0&&i.phase==="cruise"&&!e.paused?{left:"\u{1F7E2} \u5F53\u524D\u9A7E\u9A76",right:"AP \u5DE1\u822A \xB7 \u7A7A\u624B\u53EF\u63A5\u7BA1",urgent:!1}:{left:"\u26A0 \u9A7E\u9A76\u5E2D\u7A7A\u7F3A",right:"\u7A7A\u624B\u9760\u8FD1\u9A7E\u9A76\u4F4D [E]",urgent:e.paused===!0||["takeoff","approach","rollout"].includes(i.phase)}}function Vr(i,e){if(i?.protocol!==4||i.capabilities?.revision!=="flight-maintenance-v1.0"||i.capabilities.maintenance!==!0||i.flight?.maintenanceEnabled!==!0||!i.maintenance)return null;let t=i.maintenance,n=i.flight,s=i.players?.find(y=>y.id===e),r=i.items?.find(y=>y.id==="wrench"),o=i.players?.find(y=>y.id===r?.owner),a=s?.held==="wrench"&&r?.owner===e,l=i.phase==="debrief"||t.state==="ended",c=n.paused===!0,h="\u{1F527} \u6273\u624B\u4F4D\u7F6E",u="\u7B49\u5F85\u540C\u6B65";r?.location==="world"&&r.owner===null?(h=r.y<.3?"\u{1F527} \u6273\u624B\u5728\u5730\u9762\u9EC4\u6807":"\u{1F527} \u6273\u624B\u5728\u53F3\u540E\u5DE5\u5177\u53F0",u="\u7A7A\u624B\u5BF9\u51C6 [E]"):o&&(h="\u{1F527} \u6273\u624B\u6301\u6709\u4EBA",u=`${o.name}${o.connected===!1?" \xB7 \u79BB\u7EBF":""}`);let d=[{left:"\u{1F527} \u672C\u8D9F\u7EF4\u4FEE",right:`${t.repaired} / ${t.planned}`,urgent:t.state==="active"&&!l}];t.state==="repaired"?d.push({left:"\u2705 \u6F0F\u6C34\u5DF2\u4FEE\u590D",right:l?"\u672C\u8D9F\u5DF2\u7ED3\u675F":"\u51C6\u5907\u843D\u5730"}):l?d.push({left:"\u672C\u8F6E\u68C0\u4FEE\u7ED3\u675F",right:t.spawned?"\u6F0F\u6C34\u672A\u4FEE\u590D":"\u672A\u89E6\u53D1\u6545\u969C"}):(d.push({left:t.state==="active"?c?"\u23F8 \u7EF4\u4FEE\u6682\u505C":"\u{1F4A7} \u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34":"\u5DE1\u822A\u540E\u4E00\u6B21\u6F0F\u6C34",right:t.state==="active"?c?"\u6062\u590D\u9A7E\u9A76\u540E\u7EF4\u4FEE":s?.piloting?"\u8BF7\u961F\u53CB\u7528\u6273\u624B":a?"\u9760\u8FD1\u5BF9\u51C6\u7BA1\u8DEF [E]":"\u9700\u7EF4\u4FEE\u6273\u624B":"\u53EF\u5148\u53D6\u6273\u624B",urgent:t.state==="active"}),d.push({left:h,right:u}));let f=a?l?"\u{1F527} \u7EF4\u4FEE\u6273\u624B \xB7 \u672C\u8D9F\u5DF2\u7ED3\u675F":t.state==="repaired"?"\u{1F527} \u7EF4\u4FEE\u6273\u624B \xB7 \u6F0F\u6C34\u5DF2\u4FEE\u590D \xB7 [Q] \u653E\u4E0B":c?"\u{1F527} \u7EF4\u4FEE\u6273\u624B \xB7 \u7B49\u5F85\u6062\u590D\u9A7E\u9A76 \xB7 [G] \u9012\u4EA4 \xB7 [Q] \u653E\u4E0B":t.state==="active"?"\u{1F527} \u7EF4\u4FEE\u6273\u624B \xB7 \u5BF9\u51C6\u6F0F\u6C34 [E] \xB7 [G] \u9012\u4EA4 \xB7 [Q] \u653E\u4E0B":"\u{1F527} \u7EF4\u4FEE\u6273\u624B \xB7 \u5DE1\u822A\u540E\u4F7F\u7528 \xB7 [G] \u9012\u4EA4 \xB7 [Q] \u653E\u4E0B":null,m=i.hazards?.some(y=>y.id==="leak_1")?{title:l?"\u6F0F\u6C34 \xB7 \u672C\u8D9F\u5DF2\u7ED3\u675F":c?"\u6F0F\u6C34 \xB7 \u5DF2\u6682\u505C":"\u{1F4A7} \u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34",subtitle:l?"\u672C\u8D9F\u672A\u4FEE\u590D":c?"\u6062\u590D\u9A7E\u9A76\u540E\u518D\u7EF4\u4FEE":s?.piloting?"\u8BF7\u961F\u53CB\u6301\u6273\u624B\u7EF4\u4FEE":a?"\u6301\u6273\u624B\u9760\u8FD1\u5BF9\u51C6\u7BA1\u8DEF":o?o.connected===!1?"\u6301\u6273\u624B\u961F\u53CB\u79BB\u7EBF \xB7 \u7B49\u5F85":"\u8BF7\u6301\u6273\u624B\u961F\u53CB [G] \u9012\u4EA4":r?.y<.3?"\u5148\u627E\u5730\u9762\u9EC4\u6807\u6273\u624B":"\u5148\u62FF\u53F3\u540E\u5DE5\u5177\u53F0\u6273\u624B",accent:l?"#94a3b8":c?"#fbbf24":"#7dd3fc",animate:!l&&!c}:null;return{rows:d,handHint:f,leak:m,toolKey:`${r?.owner}:${r?.location}:${r?.y<.3}:${o?.connected}:${o?.name}`}}function fy(i){if(!(i?.protocol===3&&i?.capabilities?.meals===!0&&i?.flight?.serviceEnabled===!0))return{visible:!1,title:"",sub:"",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1};let t=i.microwave||{state:"idle",remainingSec:0},n=i.service?.window||"preflight",s=Number.isFinite(t.remainingSec)?Math.max(0,Math.ceil(t.remainingSec)):null,r=i.flight?.paused===!0||n==="paused";return t.state==="ready"&&!r&&i.phase!=="debrief"?{visible:!0,title:"\u{1F514} \u70ED\u9910\u5C31\u7EEA",sub:"\u7A7A\u624B\u6309 [E] \u53D6\u51FA",accent:"#22c55e",emissiveHex:2278750,emissiveIntensity:.78,pulse:!1}:r?{visible:!0,title:"\u23F8 \u914D\u9910\u5DF2\u6682\u505C",sub:t.state==="cooking"?`\u5269\u4F59 ${s!==null?`${s}s`:"\u2014"} \xB7 \u6682\u505C\u4E2D`:t.state==="ready"?"\u70ED\u9910\u5C31\u7EEA \xB7 \u6062\u590D\u540E\u53D6\u51FA":"\u968F\u822A\u73ED\u6682\u505C",accent:"#f59e0b",emissiveHex:t.state==="cooking"||t.state==="ready"?9584654:0,emissiveIntensity:t.state==="cooking"||t.state==="ready"?.35:0,pulse:!1}:n==="closed"?{visible:!0,title:"\u914D\u9910\u7A97\u53E3\u7ED3\u675F",sub:"\u51C6\u5907\u8FDB\u8FD1\u964D\u843D",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1}:n==="preflight"?{visible:!0,title:"\u914D\u9910\u5FAE\u6CE2\u7089",sub:"\u5DE1\u822A\u540E\u5F00\u653E\u52A0\u70ED",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1}:t.state==="cooking"?{visible:!0,title:"\u{1F525} \u52A0\u70ED\u4E2D",sub:s!==null?`\u670D\u52A1\u5668\u5269\u4F59 ${s}s`:"\u670D\u52A1\u5668\u52A0\u70ED\u4E2D",accent:"#f97316",emissiveHex:16347926,emissiveIntensity:.58,pulse:!0}:{visible:!0,title:"\u914D\u9910\u5FAE\u6CE2\u7089",sub:"\u6301\u51B7\u9910\u6309 [E] \u52A0\u70ED (10s)",accent:"#38bdf8",emissiveHex:0,emissiveIntensity:0,pulse:!1}}function Mf(i,e,t=0){let n=fy(e);if(!n.visible)return i.coopMicrowaveStatus&&(i.coopMicrowaveStatus.visible=!1),n;if(!i.coopMicrowaveStatus){let s=i.config.layout.stations.microwave;i.coopMicrowaveStatus=Ls(),i.coopMicrowaveStatus.scale.set(.76,.3,1),i.coopMicrowaveStatus.position.set(s.x-.08,s.y+.44,s.z),i.scene.add(i.coopMicrowaveStatus)}if(pn(i.coopMicrowaveStatus,n.title,n.sub,n.accent),i.mwDoorMat&&(i.mwDoorMat.emissive.setHex(n.emissiveHex),i.mwDoorMat.emissiveIntensity=n.pulse?n.emissiveIntensity+Math.sin((i.timeSec||0)*6)*.18:n.emissiveIntensity),i.quality!=="low"&&i.particles&&e.phase!=="debrief"&&t>0)for(let s of e.items||[])s.location==="world"&&s.heated===!0&&Math.random()<Math.min(.35,t*4.2)&&i.particles.spawnBurst(s.x,s.y+.14,s.z,16317180,1,.32,-.8);return n}function ph(i,e={}){return{origin:{x:-.42+Math.max(-.08,Math.min(.08,(e.rollDeg||0)/35*.06)),y:1.56,z:-6.1},yaw:Math.max(-.85,Math.min(.85,i.yaw*.72)),pitch:Math.max(-1.15,Math.min(.45,i.pitch))}}function bf(i,e,{wallMat:t,chromeMat:n,glassMat:s}){let r=new Qe;r.name=e<0?"porthole-wall-left":"porthole-wall-right";let o=e*(i.width/2+.06),a=-5.6,l=i.length/2,c=1.4,h=1.04,u=.3,d=i.stations.cabinDoor.z,f=1.05/2,m=e<0?[[a,d-f],[d+f,l]]:[[a,l]],y=[];for(let b=-4.6;b<=Math.min(4.6,l-.5);b+=1.52)y.push(b);for(let[b,M]of m){if(M<=b)continue;let g=M-b,S=new bs;S.moveTo(0,0),S.lineTo(g,0),S.lineTo(g,h),S.lineTo(0,h),S.closePath();for(let I of y.filter(B=>B>b+u&&B<M-u)){let B=new Di;B.absarc(I-b,h/2,u,0,Math.PI*2,!0),S.holes.push(B)}let C=new Sr(S,{depth:.14,bevelEnabled:!1,curveSegments:20,steps:1});C.rotateY(-Math.PI/2);let A=new F(C,t);A.position.set(o+.07,c-h/2,b),A.name="porthole-panel",r.add(A);let L=new F(new Me(.14,.9,g),t);L.position.set(o,.45,(b+M)/2);let O=new F(new Me(.16,.06,g),n);O.position.set(o,.9,(b+M)/2),r.add(L,O)}let p=new F(new Me(.14,.78,l-a),t);p.position.set(o,2.28,(a+l)/2),r.add(p);let x=new ue({color:1976635,roughness:.35,metalness:.68}),v=[[new kt(u+.055,.048,10,24),x,-e*.065,"porthole-bezels"],[new kt(u+.012,.024,8,24),n,-e*.075,"porthole-rings"],[new ti(u-.01,20),s,0,"porthole-glass"]],E=new Ot;for(let[b,M,g,S]of v){let C=new vs(b,M,y.length);C.name=S,y.forEach((A,L)=>{E.position.set(o+g,c,A),E.rotation.set(0,Math.PI/2,0),E.updateMatrix(),C.setMatrixAt(L,E.matrix)}),C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere(),r.add(C)}let _=new vs(new bt(.012,6,6),n,y.length*8);return _.name="porthole-rivets",y.forEach((b,M)=>{for(let g=0;g<8;g++){let S=g/8*Math.PI*2;E.position.set(o-e*.105,c+Math.sin(S)*(u+.055),b+Math.cos(S)*(u+.055)),E.rotation.set(0,0,0),E.updateMatrix(),_.setMatrixAt(M*8+g,E.matrix)}}),_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),r.add(_),r.userData.detailMeshes=[_],r.userData.windowCenters=y.map(b=>({x:o,y:c,z:b})),r.userData.authoritativeWidth=i.width,r}var dl=class{constructor(e){this.group=new Qe,e.add(this.group),this.itemMount=new Qe,this.itemMount.position.set(.32,-.28,-.52),this.group.add(this.itemMount);let t=new ue({color:"#38bdf8",roughness:.4}),n=new ue({color:"#1d7874",roughness:.5});this.holdHand=new Qe;let s=new F(new bt(.068,12,10),t),r=new F(new Jt(.048,.24,6,10),t);r.position.set(.05,-.16,.08),r.rotation.set(.45,0,-.25);let o=new F(new ke(.058,.064,.12,10),n);o.position.set(.08,-.26,.15),o.rotation.set(.45,0,-.25),this.holdHand.add(s,r,o),this.holdHand.position.set(.04,-.06,.05),this.holdHand.visible=!1,this.itemMount.add(this.holdHand),this.itemSlot=new Qe,this.itemMount.add(this.itemSlot);let a=new ue({color:"#38bdf8",roughness:.4});this.slapHand=new Qe;let l=new F(new Me(.14,.16,.045),a),c=new F(new ke(.055,.06,.14,10),n);c.position.y=-.14,this.slapHand.add(l,c),this.slapHand.position.set(.45,-.35,-.46),this.slapHand.visible=!1,this.group.add(this.slapHand),this.currentKind=null,this.slapAnim=0,this.useAnim=0,this.equipAnim=0,this.smoothX=.32,this.smoothY=-.28,this.smoothZ=-.52}triggerSlap(){this.slapAnim=1}triggerUse(){this.useAnim=1}update(e,t,n,s,r,o){if(this.group.visible=!s,s)return;let a=e?e.kind:null;if(a!==this.currentKind)if(this.currentKind=a,hl(this.itemSlot),e){let v=Vi(e.kind,e.color);v.scale.setScalar(1.06),this.itemSlot.add(v),this.holdHand.visible=!0,this.equipAnim=1}else this.holdHand.visible=!1;this.equipAnim>0&&(this.equipAnim=Math.max(0,this.equipAnim-r*4.8));let l=-Math.pow(this.equipAnim,2)*.36,c=Math.pow(this.equipAnim,2)*.75,h=t?Math.cos(o*9.5)*.02:0,u=t?Math.abs(Math.sin(o*9.5))*.022:Math.sin(o*2.2)*.005;this.useAnim>0&&(this.useAnim=Math.max(0,this.useAnim-r*4.6));let d=Math.sin(this.useAnim*Math.PI)*-.15,f=n*.19,m=.32+h,y=-.28+u+l+n*.06,p=-.52+d+f,x=Math.min(1,r*16);if(this.smoothX+=(m-this.smoothX)*x,this.smoothY+=(y-this.smoothY)*x,this.smoothZ+=(p-this.smoothZ)*x,this.itemMount.position.set(this.smoothX,this.smoothY,this.smoothZ),this.itemMount.rotation.set(n*.55-this.useAnim*.32-c,.24+h*.8,-h*1.1),this.slapAnim>0){this.slapAnim=Math.max(0,this.slapAnim-r*4.2),this.slapHand.visible=!0;let v=1-this.slapAnim;this.slapHand.position.set(.45-Math.sin(v*Math.PI)*.85,-.16,-.48),this.slapHand.rotation.set(.15,-.5+v*1.4,.4-v*.9)}else this.slapHand.visible=!1}};var Sf={sunny:{sky:6333946,fog:9684477,sun:16776171,ambient:.72},sunset:{sky:16347926,fog:16628340,sun:16707722,ambient:.65},storm:{sky:3359061,fog:4674921,sun:13358561,ambient:.48},arctic:{sky:9741240,fog:13358561,sun:14742270,ambient:.68},night_storm:{sky:988970,fog:1976635,sun:6583435,ambient:.36}},fl=class{constructor(e){this.scene=e,this.worldPivot=new Qe,e.add(this.worldPivot),this.clouds=[],this.mountains=[],this.currentTheme=null,this.lowQuality=!1,this._buildClouds(),this._buildMountains(),this._buildRunway(),this._buildSkyHazardMeshes()}setLowQuality(e){this.lowQuality=!!e;for(let t of this.clouds)t.visible=!this.lowQuality;for(let t of this.mountains)this.lowQuality&&(t.visible=!1)}_buildClouds(){let e=new ue({color:16777215,roughness:.95});for(let t=0;t<36;t++){let n=new Qe,s=new F(new En(3.5+t%4,1),e),r=new F(new En(2.6,1),e);r.position.set(2.8,-.6,.5);let o=new F(new En(2.4,1),e);o.position.set(-2.6,-.4,-.4),n.add(s,r,o);let l=(t%2===0?-1:1)*(12+t*17%65),c=-8+t*13%34,h=-260+t*15;n.position.set(l,c,h),this.worldPivot.add(n),this.clouds.push(n)}}_buildMountains(){let e=new ue({color:4674921,roughness:.9}),t=new ue({color:16317180,roughness:.8});for(let n=0;n<16;n++){let s=new Qe,r=34+n%5*14,o=new F(new Ut(24,r,7),e);o.position.y=r/2;let a=new F(new Ut(8.5,r*.34,7),t);a.position.y=r*.84,s.add(o,a);let l=n%2===0?-1:1;s.position.set(l*(35+n%4*26),-62,-280+n*32),this.worldPivot.add(s),this.mountains.push(s)}}_buildRunway(){this.runwayGroup=new Qe;let e=new F(new an(520,560),new ue({color:4153874,roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.25,-110),this.runwayGroup.add(e);let t=new F(new Me(24,.25,240),new ue({color:1976635,roughness:.85}));t.position.set(0,-2.1,-110),this.runwayGroup.add(t);let n=new xt({color:16317180});for(let u=-9;u<=9;u+=3){let d=new F(new Me(1.4,.09,7.5),n);d.position.set(u,-1.94,-4),this.runwayGroup.add(d)}let s=new F(new an(21,150),new xt({color:2278750,transparent:!0,opacity:.32}));s.rotation.x=-Math.PI/2,s.position.set(0,-1.93,-108),this.greenZone=s,this.runwayGroup.add(s);let r=new F(new an(22,34),new xt({color:15680580,transparent:!0,opacity:.48}));r.rotation.x=-Math.PI/2,r.position.set(0,-1.93,-203),this.runwayGroup.add(r);let o=new ue({color:15680580,roughness:.45}),a=new ue({color:16317180,roughness:.45});for(let u=0;u<8;u++){let d=new F(new Me(3,2.2,1.4),u%2===0?o:a);d.position.set(-10.5+u*3,-.9,-221),this.runwayGroup.add(d)}let l=new xt({color:16436245}),c=new xt({color:4906624}),h=new xt({color:15680580});for(let u=-216;u<=0;u+=14){let d=new F(new Me(.9,.08,6.5),n);d.position.set(0,-1.92,u),this.runwayGroup.add(d);let f=u<-185?h:u<-30?c:l;for(let m of[-11.5,11.5]){let y=new F(new bt(.48,8,8),f);y.position.set(m,-1.65,u),this.runwayGroup.add(y)}}this.worldPivot.add(this.runwayGroup)}_buildSkyHazardMeshes(){this.balloon=new Qe;let e=new F(new bt(3.4,16,14),new ue({color:15680580,roughness:.5})),t=new F(new Me(1.4,1.1,1.4),new ue({color:9584654}));t.position.y=-4.6,this.balloon.add(e,t),this.balloon.visible=!1,this.worldPivot.add(this.balloon),this.birds=new Qe;let n=new ue({color:988970});for(let s=0;s<8;s++){let r=new F(new Ut(.35,1.2,5),n);r.rotation.x=Math.PI/2,r.position.set((s-3.5)*1.4,Math.sin(s)*1.2,s%3*1.5),this.birds.add(r)}this.birds.visible=!1,this.worldPivot.add(this.birds)}applyTheme(e,t,n){if(this.currentTheme===e)return;this.currentTheme=e;let s=Sf[e]||Sf.sunny;this.scene.background=new tt(s.sky),this.scene.fog=new rr(s.fog,e.includes("storm")?.0085:.0042),t&&(t.intensity=s.ambient),n&&n.color.setHex(s.sun)}update(e,t){let n=e.flight,s=n.speedKmh/3.6*.65;if(this.worldPivot.rotation.z=vi.degToRad(-n.rollDeg*.65),this.worldPivot.rotation.x=vi.degToRad(-n.pitchDeg*.65),!this.lowQuality)for(let o of this.clouds)o.position.z+=Math.max(3,s)*t,o.position.z>60&&(o.position.z=-260);let r=!this.lowQuality&&(e.route?.mountainHeightM||0)>0;for(let o of this.mountains)o.visible=r&&n.altitudeM>80,o.visible&&(o.position.z+=Math.max(5,s*.7)*t,o.position.y=-20-n.altitudeM*.035,o.position.z>80&&(o.position.z=-290));if([2,3,4].includes(e.protocol)){let o=220/n.runwayLengthM,a=e.route.runwayWidthM*o/24;this.runwayGroup.scale.set(a,1,1);let l=n.brakeZoneStartM*o,c=n.brakeZoneEndM*o;this.greenZone.scale.y=(c-l)/150,this.greenZone.position.z=-(l+c)/2,this.runwayGroup.visible=e.phase!=="cruise"&&e.phase!=="debrief";let u=e.phase==="boarding"||e.phase==="takeoff"?n.runwayPosM*o+15:-n.thresholdDistanceM*o;this.runwayGroup.position.set(-n.lateralOffsetM*o,-n.altitudeM*o,u)}else if(e.phase==="boarding"||e.phase==="takeoff")this.runwayGroup.visible=!0,this.runwayGroup.position.set(0,-n.altitudeM*.2,20+n.elapsedSec*s%28);else if(e.phase==="rollout"){this.runwayGroup.visible=!0;let a=n.runwayPosM/Math.max(1,n.runwayLengthM)*220,l=-n.headingOffsetKm*9;this.runwayGroup.position.set(l,0,a)}else if(e.phase==="approach"||n.distanceRemainingKm<=9){this.runwayGroup.visible=!0;let o=-n.distanceRemainingKm*28,a=-n.headingOffsetKm*12;this.runwayGroup.position.set(a,-n.altitudeM*.09,o)}else this.runwayGroup.visible=!1;if(n.skyHazard){let a=-130+(1-n.skyHazard.timer/n.skyHazard.maxTimer)*125;this.birds.visible=n.skyHazard.kind==="BIRDS",this.balloon.visible=n.skyHazard.kind==="BALLOON",this.birds.position.set(0,1.5,a),this.balloon.position.set(2.5,2,a)}else this.birds.visible=!1,this.balloon.visible=!1}};var pl=class{constructor(e,t=140){this.particles=[];let n=new En(.08,0);for(let s=0;s<t;s++){let r=new xt({color:16777215,transparent:!0,opacity:.9}),o=new F(n,r);o.visible=!1,e.add(o),this.particles.push({mesh:o,active:!1,vx:0,vy:0,vz:0,life:0,maxLife:1,gravity:0})}}spawnBurst(e,t,n,s,r=12,o=2.4,a=5){let l=0;for(let c of this.particles){if(c.active)continue;c.active=!0,c.mesh.visible=!0,c.mesh.position.set(e,t,n),c.mesh.material.color.setHex(s),c.mesh.material.opacity=.95,c.mesh.scale.setScalar(.6+Math.random()*.9);let h=Math.random()*Math.PI*2,u=(.35+Math.random()*.65)*o;if(c.vx=Math.cos(h)*u,c.vy=(.4+Math.random()*.9)*o,c.vz=Math.sin(h)*u,c.life=0,c.maxLife=.45+Math.random()*.45,c.gravity=a,++l>=r)break}}update(e){for(let t of this.particles)if(t.active){if(t.life+=e,t.life>=t.maxLife){t.active=!1,t.mesh.visible=!1;continue}t.vy-=t.gravity*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.material.opacity=1-t.life/t.maxLife}}};function Wr(i=0,e=0){let t=Math.cos(e);return{x:-Math.sin(i)*t,y:Math.sin(e),z:-Math.cos(i)*t}}function Xr(i,e,t,n={}){if(!i||!e||!Array.isArray(t)||t.length===0)return null;let s=n.maxReach??2.65,r=n.maxAngleRad??.26,o=n.defaultRadius??.22,a=Math.hypot(e.x,e.y,e.z)||1,l=e.x/a,c=e.y/a,h=e.z/a,u=null,d=1/0;for(let f of t){if(!f)continue;let m=f.x-i.x,y=f.y-i.y,p=f.z-i.z,x=Math.hypot(m,y,p);if(x>s||x<1e-4)continue;let v=m*l+y*c+p*h;if(v<=.02)continue;let E=m-l*v,_=y-c*v,b=p-h*v,M=Math.hypot(E,_,b),g=f.radius??o,S=Math.atan2(M,v),C=M<=g*1.15;if(!C&&S>r)continue;let A=S+(C?0:.08)+x*.012;A<d&&(d=A,u=f)}return u}var ml=[{id:"btn_gear",actionType:"toggle_gear",shortLabel:"GEAR",title:"\u8D77\u843D\u67B6",x:-.74,y:.815,z:-6.7,radius:.085,accentHex:2278750},{id:"btn_flaps",actionType:"toggle_flaps",shortLabel:"FLAPS",title:"\u895F\u7FFC",x:-.53,y:.815,z:-6.7,radius:.085,accentHex:3718648},{id:"btn_autopilot",actionType:"toggle_autopilot",shortLabel:"AUTO",title:"\u81EA\u52A8\u9A7E\u9A76",x:-.32,y:.815,z:-6.7,radius:.085,accentHex:16436245},{id:"btn_pa",actionType:"pa_announce",shortLabel:"PA",title:"\u673A\u957F\u5E7F\u64AD",x:-.11,y:.815,z:-6.7,radius:.085,accentHex:16347926}];function Ef(i=null){if(!i)return ml;let e=i instanceof Set?i:new Set(i);return ml.filter(t=>e.has(t.actionType))}function wf(i,e=null){if(!i)return null;if(i.actionType==="toggle_gear"){let t=e?!!e.gearDown:!0;return{type:"toggle_gear",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u8D77\u8D77\u843D\u67B6 (GEAR UP)":"\u6309 [E / \u5DE6\u952E] \u653E\u4E0B\u8D77\u843D\u67B6 (GEAR DOWN)"}}if(i.actionType==="toggle_flaps"){let t=e?!!e.flapsDown:!0;return{type:"toggle_flaps",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u56DE\u895F\u7FFC (FLAPS OFF)":"\u6309 [E / \u5DE6\u952E] \u5C55\u5F00\u895F\u7FFC (FLAPS ON)"}}if(i.actionType==="toggle_autopilot"){let t=e?!!e.autopilot:!1;return{type:"toggle_autopilot",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u5173\u95ED\u81EA\u52A8\u9A7E\u9A76 (AP OFF)":"\u6309 [E / \u5DE6\u952E] \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76 (AP ON)"}}if(i.actionType==="pa_announce"){let t=e?.paCooldown>0?` (\u51B7\u5374 ${Math.ceil(e.paCooldown)}s)`:"";return{type:"pa_announce",buttonId:i.id,label:`\u6309 [E / \u5DE6\u952E] \u53D1\u8D77\u673A\u957F\u5E7F\u64AD (PA)${t}`}}return null}var gl=class{constructor(e,t){this.canvas=e,this.config=t,this.renderer=new al({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ui,this.scene=new or,this.camera=new Wt(72,window.innerWidth/window.innerHeight,.08,450),this.scene.add(this.camera),this.viewModel=new dl(this.camera),this.sky=new fl(this.scene),this.particles=new pl(this.scene,160),this.passengerRigs=new Map,this.crewRigs=new Map,this.itemMeshes=new Map,this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.cockpitScreen=df(),this.annunciatorBar=pf(),this.speedDial=uh("SPD",500),this.altDial=uh("ALT",3e3),this.engineBlades=[],this.portholeDetails=[],this._pilotRollVis=0,this.cabinLights=[],this.oxygenMasks=[],this.timeSec=0,this.quality="high",this._tmpScaleVec=new U,this.cockpitButtons=[],this._hoveredCockpitButtonId=null,this.allowedCockpitActions=null,this._setupLights(),this._buildAircraft(),this._buildTargetHighlight(),window.addEventListener("resize",()=>this._onResize()),window.addEventListener("cabin:quality",n=>{n?.detail?.level&&this.setQuality(n.detail.level)});try{window.localStorage?.getItem("cabin_quality_mode")==="low"&&this.setQuality("low")}catch{}}getQuality(){return this.quality}setQuality(e){this.quality=e==="low"?"low":"high";let t=this.quality==="low";this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!t,this.sunLight&&(this.sunLight.castShadow=!t),this.sky.setLowQuality(t),this.portholeDetails.forEach(n=>{n.visible=!t}),this.cabinLights.forEach((n,s)=>{n.visible=!t||s===1||s===3})}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}_setupLights(){this.hemiLight=new wr(16317180,3359061,.78),this.scene.add(this.hemiLight),this.sunLight=new Ir(16776171,1.08),this.sunLight.position.set(16,26,12),this.sunLight.castShadow=!0,this.scene.add(this.sunLight);for(let e of[-4.2,-.8,2.4,5.2]){let t=new Rr(16775149,1.48,7.8);t.position.set(0,2.38,e),this.scene.add(t),this.cabinLights.push(t)}}_buildTargetHighlight(){this.targetRing=new F(new Fi(.18,.27,24),new xt({color:16436245,side:Xt,transparent:!0,opacity:.9})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.visible=!1,this.scene.add(this.targetRing)}_buildAircraft(){let e=this.config.layout,t=e.width,n=t/2,s=new ue({color:14410732,roughness:.34,metalness:.46}),r=new ue({color:1986134,roughness:.32,metalness:.56}),o=new ue({color:1929082,roughness:.4,metalness:.22}),a=new ue({color:1976635,roughness:.38,metalness:.42}),l=new ue({color:12248829,roughness:.08,metalness:.2,transparent:!0,opacity:.16,side:Xt}),c=new ue({color:9741240,roughness:.52}),h=new ue({color:12131356,roughness:.55}),u=new ue({color:10115890,roughness:.62}),d=new ue({color:16317180,roughness:.35}),f=new ue({color:14870768,roughness:.2,metalness:.88}),m=new ue({color:14870768,roughness:.32,metalness:.42}),y=new ue({color:1931380,roughness:.34,metalness:.38}),p=new ue({color:16347926,roughness:.36}),x=new ue({color:16436245,roughness:.4}),v=new xt({color:16775133}),E=new F(new Me(t,.14,e.length),new ue({map:hf(),roughness:.78}));E.name="cabin-floor",E.position.set(0,-.07,0),E.receiveShadow=!0,this.scene.add(E);let _=new F(new Me(t,.18,e.length),m);_.position.set(0,e.height+.04,0),this.scene.add(_);for(let $=-5.4;$<=6.2;$+=1.52){let ne=new F(new Me(t-.12,.08,.11),r);ne.position.set(0,e.height-.04,$),this.scene.add(ne)}for(let $=-4.2;$<=5.4;$+=1.9){let ne=new F(new ke(.24,.24,.04,16),v);ne.scale.set(.85,1,1.8),ne.position.set(0,e.height-.06,$),this.scene.add(ne)}let b=new ue({color:16317180,roughness:.6});for(let $ of[-1,1])for(let ne of[-3.5,-1.6,.3,2.2]){let re=new Qe,ze=new F(new ke(.008,.008,.62,6),b);ze.position.y=-.31;let Pe=new F(new Ut(.065,.11,10),x);Pe.rotation.x=Math.PI,Pe.position.y=-.64,re.add(ze,Pe),re.position.set($*(n-.85),e.height-.08,ne),re.visible=!1,this.scene.add(re),this.oxygenMasks.push(re)}let M=new F(new Me(.95,.03,12.2),a);M.position.set(0,e.roofBounds.y-.02,.5),this.scene.add(M);for(let $ of[-1,1]){let ne=$*(n+.06),re=bf(e,$,{wallMat:s,chromeMat:f,glassMat:l});this.scene.add(re),this.portholeDetails.push(...re.userData.detailMeshes);let ze=.56,Pe=$*(n-ze*.5),Ze=new F(new Me(ze,.06,9.2),s);Ze.position.set(Pe,2.16,-.5),Ze.rotation.z=$*.16;let je=new F(new Me(.05,.04,9),v);je.position.set($*(n-ze+.04),2.24,-.5);let st=new F(new ke(.02,.02,9.2,8),f);st.rotation.x=Math.PI/2,st.position.set($*(n-ze-.02),2.26,-.5),this.scene.add(Ze,je,st);let D=new F(new Me(4.4,.16,2.85),y);D.position.set($*3.8,e.roofBounds.y-.12,-.7);let yt=new F(new Me(.16,.72,1.6),p);yt.position.set($*5.95,e.roofBounds.y+.2,-.9),this.scene.add(D,yt);let Je=new F(new ke(.56,.48,1.85,18),p);Je.rotation.x=Math.PI/2,Je.position.set($*3.85,e.roofBounds.y-.55,-.8),this.scene.add(Je);let ct=new F(new ke(.45,.45,.08,8),a);ct.rotation.x=Math.PI/2,ct.position.set($*3.85,e.roofBounds.y-.55,-1.72),this.scene.add(ct),this.engineBlades.push(ct)}let g=new F(new Me(t,e.height,.16),s);g.position.set(0,e.height/2,e.length/2),this.scene.add(g);for(let $ of e.bulkheadWalls){let ne=new F(new Me($.width,e.height,$.depth),r);ne.position.set($.x,e.height/2,$.z),this.scene.add(ne)}let S=new F(new Me(t,.76,.2),a);S.name="cockpit-nose-lower",S.position.set(0,.38,-7.45);let C=new F(new Me(t,.36,.2),a);C.name="cockpit-nose-header",C.position.set(0,2.48,-7.45);let A=new F(new Me(.08,1.56,.1),a);A.position.set(.28,1.54,-7.42),this.scene.add(S,C,A);let L=new F(new Me(Math.min(t-.3,3.6),.74,.66),o);L.name="cockpit-console",L.position.set(0,.37,-6.98);let O=new F(new Me(Math.min(t-.26,3.64),.06,.7),p);O.position.set(0,.76,-6.96),this.scene.add(L,O);let I=new F(new an(1.86,.14),new xt({map:this.annunciatorBar.tex}));I.name="cockpit-annunciator",I.position.set(0,.94,-6.82),I.rotation.x=-.22,this.scene.add(I);let B=new F(new an(1.16,.54),new xt({map:this.cockpitScreen.tex}));B.name="cockpit-screen",B.position.set(0,.74,-6.68),B.rotation.x=-.32,this.scene.add(B);let H=new F(new ti(.145,20),new xt({map:this.speedDial.tex}));H.position.set(-.84,.78,-6.69),H.rotation.x=-.28;let X=new F(new ti(.145,20),new xt({map:this.altDial.tex}));X.position.set(.84,.78,-6.69),X.rotation.x=-.28,this.scene.add(H,X),this.yokeGroup=new Qe,this.yokeGroup.position.set(-.42,.76,-6.54);let z=new F(new ke(.032,.038,.34,10),a);z.rotation.x=Math.PI/2,z.position.z=-.15;let ee=new ue({color:9584654,roughness:.55}),Y=new F(new Me(.38,.048,.048),a);this.yokeGroup.add(z,Y);for(let $ of[-1,1]){let ne=new F(new ke(.03,.032,.22,10),ee);ne.position.set($*.17,.08,0),ne.rotation.z=$*.18;let re=new F(new ke(.036,.034,.025,10),p);re.position.set($*.19,.19,0),re.rotation.z=$*.18,this.yokeGroup.add(ne,re)}this.pilotHands=new Qe;let k=new ue({color:3718648,roughness:.38});for(let $ of[-1,1]){let ne=new F(new bt(.055,10,10),k);ne.position.set($*.17,.08,.03);let re=new F(new Jt(.038,.28,6,8),k);re.position.set($*.25,-.04,.18),re.rotation.set(.75,0,$*.35),this.pilotHands.add(ne,re)}this.yokeGroup.add(this.pilotHands),this.scene.add(this.yokeGroup),this._buildCockpitButtons(a);let ie=new F(new Me(.58,.88,.56),r);ie.position.set(-.42,.44,-6.12),this.scene.add(ie);let se=new ue({color:13358561,roughness:.42,metalness:.14}),Be=new ue({color:14244646,roughness:.58}),K=new ue({color:14870768,roughness:.46});for(let $ of e.seats){let ne=new Qe,re=new F(new Me(.58,.24,.56),se);re.position.set(0,.14,0);let ze=new F(new Me(.5,.18,.5),Be);ze.position.set(0,.31,-.02);let Pe=new F(new Me(.58,.74,.15),se);Pe.position.set(0,.68,.23);let Ze=new F(new Me(.46,.6,.08),Be);Ze.position.set(0,.68,.16);let je=new F(new Me(.54,.22,.16),K);je.position.set(0,1.06,.21);let st=new F(new Me(.55,.045,.165),Be);st.position.set(0,.96,.21);let D=new F(new Me(.38,.28,.025),d);D.position.set(0,.68,.31);let yt=new F(new Me(.08,.025,.03),a);yt.position.set(0,.84,.315),ne.add(re,ze,Pe,Ze,je,st,D,yt);for(let Je of[-.28,.28]){let ct=new F(new Me(.075,.11,.5),a);ct.position.set(Je,.49,.02),ne.add(ct)}ne.scale.set(.91,1,.93),ne.position.set($.x,0,$.z),this.scene.add(ne)}let pe=Gi("\u4EC5\u9650\u673A\u7EC4 (\u4E00\u822C\u60C5\u51B5\u4E0B)","rgba(30,41,59,0.88)","#e2e8f0");pe.scale.set(.95,.24,1),pe.position.set(0,2.28,-5.22),this.scene.add(pe);let Se=Gi("CARGO \xB7 \u8D27\u8231","rgba(30,41,59,0.9)","#94a3b8");Se.scale.set(.72,.19,1),Se.position.set(0,2.34,4.95),this.scene.add(Se);let Fe=new F(new an(t-.16,2.6),new ue({map:uf(),roughness:.42,metalness:.62}));Fe.rotation.x=-Math.PI/2,Fe.position.set(0,.008,5.8),this.scene.add(Fe);let de=Gi("\u51FA\u53E3 EXIT","rgba(20,83,45,0.92)","#4ade80");de.scale.set(.54,.18,1),de.position.set(0,2.34,e.length/2-.18),this.scene.add(de);for(let $ of e.counters){let ne=new F(new Me($.width,$.height,$.depth),r);ne.position.set($.x,$.height/2,$.z);let re=new F(new Me($.width+.04,.06,$.depth+.04),s);re.position.set($.x,$.height+.02,$.z),this.scene.add(ne,re)}this.toolStationSign=Gi("\u{1F527} \u7EF4\u4FEE\u5DE5\u5177\u53F0","rgba(15,23,42,0.92)","#facc15"),this.toolStationSign.scale.set(.68,.17,1),this.toolStationSign.position.set(n-.16,1.72,3.92),this.toolStationSign.visible=!1,this.scene.add(this.toolStationSign);let Re=e.stations.microwave,ft=new F(new Me(.52,.36,.42),a);ft.position.set(Re.x,Re.y,Re.z),this.mwDoorMat=new ue({color:3718648,emissive:0,emissiveIntensity:.6});let Ie=new F(new Me(.04,.22,.28),this.mwDoorMat);Ie.position.set(Re.x-.26,Re.y,Re.z),this.scene.add(ft,Ie);let Ce=e.stations.fuseBox,$e=new F(new Me(.14,.46,.36),x);$e.position.set(Ce.x,Ce.y,Ce.z),this.scene.add($e);let J=-(n+.02);this.cabinDoorMesh=new F(new Me(.14,1.98,1.05),p),this.cabinDoorMesh.position.set(J,1,6.08),this.scene.add(this.cabinDoorMesh);let ce=new Qe;for(let $ of[-.22,.22]){let ne=new F(new ke(.025,.025,2.55,8),x);ne.position.set($,1.28,7.18),ce.add(ne)}for(let $=.35;$<=2.35;$+=.38){let ne=new F(new ke(.02,.02,.44,8),x);ne.rotation.z=Math.PI/2,ne.position.set(0,$,7.18),ce.add(ne)}this.scene.add(ce),this.roofHatchLid=new F(new Me(.92,.08,.92),x),this.roofHatchLid.position.set(0,e.roofBounds.y+.02,6.4),this.scene.add(this.roofHatchLid),this.roofAntenna=new F(new ke(.03,.05,.85,8),x),this.roofAntenna.position.set(0,e.roofBounds.y+.42,-3.8),this.scene.add(this.roofAntenna)}triggerSlapAnim(){this.viewModel.triggerSlap()}_buildCockpitButtons(e){let t=new xt({color:16436245,side:Xt});for(let n of ml){let s=new Qe;s.position.set(n.x,n.y,n.z),s.rotation.x=.24;let r=new F(new Me(.145,.042,.115),e),o=new ue({color:n.accentHex,emissive:n.accentHex,emissiveIntensity:.35,roughness:.32}),a=new F(new Me(.112,.036,.084),o);a.position.y=.026;let l=new F(new Fi(.068,.086,20),t);l.rotation.x=-Math.PI/2,l.position.y=.048,l.visible=!1;let c=Gi(n.shortLabel,"rgba(15,23,42,0.92)","#f8fafc");c.scale.set(.24,.075,1),c.position.set(0,.095,-.02),s.add(r,a,l,c),this.scene.add(s),this.cockpitButtons.push({spec:n,group:s,cap:a,capMat:o,hoverRing:l,pressAnim:0})}}setCockpitButtonWhitelist(e=null){this.allowedCockpitActions=e?new Set(e):null;for(let t of this.cockpitButtons){let n=!this.allowedCockpitActions||this.allowedCockpitActions.has(t.spec.actionType);t.group.visible=n,n||(t.hoverRing.visible=!1)}}pressCockpitButtonVisual(e){if(this.allowedCockpitActions&&!this.allowedCockpitActions.has(e))return;let t=this.cockpitButtons.find(n=>n.spec.actionType===e);t&&(t.pressAnim=1)}getCenterAimedItem(e,t,n=2.65,s=null){let r=e?.players?.find(u=>u.id===t);if(!r||r.piloting||r.overboard||r.held||r.zone!=="cabin")return null;let o=s?s instanceof Set?s:new Set(s):null,a={x:r.x,y:r.y+(r.crouching?1.05:1.56),z:r.z},l=Wr(r.yaw,r.pitch),c=[];for(let u of e.items||[])u.owner===null&&(o&&!o.has(u.id)||c.push({id:u.id,item:u,x:u.x,y:u.y+.08,z:u.z,radius:.21}));let h=Xr(a,l,c,{maxReach:n,maxAngleRad:.24});return h?h.item:null}getCenterAimedCockpitButton(e,t){let n=e?.players?.find(c=>c.id===t);if(!n||!n.piloting||n.overboard)return this._hoveredCockpitButtonId=null,null;let s=Ef(this.allowedCockpitActions),r=ph(n,e.flight),o=r.origin,a=Wr(r.yaw,r.pitch),l=Xr(o,a,s,{maxReach:1.35,maxAngleRad:.2,defaultRadius:.085});return this._hoveredCockpitButtonId=l?l.id:null,l?wf(l,e?.flight):null}triggerUseAnim(){this.viewModel.triggerUse()}handleEvents(e){for(let t of e)t.pos&&(t.sound==="slap"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16436245,14,2.8,6):t.sound==="spray"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16317180,22,3.2,1.5):t.sound==="hammer"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,8246268,18,3.4,7.5):t.sound==="boing"||t.sound==="bonk"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16347926,10,2.5,5):t.sound==="click"&&this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,14870768,6,1.4,4))}render(e,t,n,s,r=null){this.timeSec+=s;let o=e.flight,a=Vr(e,t);this.sky.applyTheme(e.route?.skyTheme||"sunny",this.hemiLight,this.sunLight),this.sky.update(e,s);let l=this.quality==="low"?1.95:1.48;for(let _ of this.cabinLights)o.powerOn?(_.color.setHex(16775149),_.intensity=l):(_.color.setHex(15680580),_.intensity=.65+Math.sin(this.timeSec*8)*.35);let c=o.turbulence>.45||e.hazards.some(_=>_.kind==="hull_breach");for(let _=0;_<this.oxygenMasks.length;_++){let b=this.oxygenMasks[_];b.visible=c,c&&(b.rotation.z=Math.sin(this.timeSec*4.5+_)*.22,b.rotation.x=Math.cos(this.timeSec*3.8+_)*.14)}let h=o.doorOpen?7.05:6.08;this.cabinDoorMesh.position.z+=(h-this.cabinDoorMesh.position.z)*.18,o.roofHatchTorn?this.roofHatchLid.visible=!1:(this.roofHatchLid.visible=!0,this.roofHatchLid.rotation.x=o.roofHatchOpen?-1.35:0);let u=e.hazards.some(_=>_.kind==="antenna_broken");this.roofAntenna.rotation.z=u?1.15:0,e.microwave.state==="cooking"?this.mwDoorMat.emissive.setHex(16347926):e.microwave.state==="ready"?this.mwDoorMat.emissive.setHex(2278750):e.microwave.state==="burned"?this.mwDoorMat.emissive.setHex(15680580):this.mwDoorMat.emissive.setHex(0),Mf(this,e,s),this.toolStationSign&&(this.toolStationSign.visible=e.protocol===4&&o.maintenanceEnabled===!0),ff(this.cockpitScreen,o),mf(this.annunciatorBar,o,e.hazards),dh(this.speedDial,o.speedKmh),dh(this.altDial,o.altitudeM),this.yokeGroup.rotation.z=vi.degToRad(-o.rollDeg*1.4),this.yokeGroup.rotation.x=vi.degToRad(o.pitchDeg*.8);for(let _ of this.cockpitButtons){let{actionType:b,accentHex:M}=_.spec,g=!1;b==="toggle_gear"?g=!!o.gearDown:b==="toggle_flaps"?g=!!o.flapsDown:b==="toggle_autopilot"?g=!!o.autopilot:b==="pa_announce"&&(g=(o.paCooldown||0)<=0);let S=_.spec.id===this._hoveredCockpitButtonId;_.hoverRing.visible=S,_.pressAnim>0&&(_.pressAnim=Math.max(0,_.pressAnim-s*5.5));let C=Math.sin(_.pressAnim*Math.PI)*.016;_.cap.position.y=.026+(S?.006:0)-C,_.capMat.color.setHex(g?M:4674921),_.capMat.emissive.setHex(S?16436245:g?M:988970),_.capMat.emissiveIntensity=S?.95:g?.55:.12}for(let _ of this.engineBlades)_.rotation.z+=(4+o.throttle*28)*s;let d=new Set;for(let _ of e.passengers){d.add(_.id);let b=this.passengerRigs.get(_.id);if(!b){let M=typeof _.id=="number"?_.id:String(_.id).split("").reduce((g,S)=>g+S.charCodeAt(0),0);b=fh({shirt:_.shirt,skin:_.skin,hair:_.hair,accessory:_.accessory,archetype:_.archetype,colourIndex:M,bulky:_.archetype==="bulk_bro"}),this.scene.add(b.root),this.passengerRigs.set(_.id,b)}_f(b,_,this.timeSec),e.protocol===3&&b.bubble.scale.set(.55,.22,1)}for(let[_,b]of this.passengerRigs.entries())d.has(_)||(this.scene.remove(b.root),bi(b.root),this.passengerRigs.delete(_));let f=new Map(e.items.map(_=>[_.id,_])),m=new Set,y=null;for(let _ of e.players){if(_.id===t){y=_;continue}m.add(_.id);let b=this.crewRigs.get(_.id);if(!b){let M=this.config.layout.crewPalette[_.colour%this.config.layout.crewPalette.length];b=fh({shirt:M.coat,accessory:M.hat,colourIndex:_.colour,isCrew:!0}),this.scene.add(b.root),this.crewRigs.set(_.id,b)}yf(b,_,_.held?f.get(_.held):null,this.timeSec)}for(let[_,b]of this.crewRigs.entries())m.has(_)||(this.scene.remove(b.root),bi(b.root),this.crewRigs.delete(_));let p=new Set,x=null;for(let _ of e.items){if(_.owner!==null||(e.protocol===3||e.protocol===4)&&_.location!=="world")continue;p.add(_.id);let b=this.itemMeshes.get(_.id),M=e.protocol===3?`${_.kind}:${_.heated?1:0}:${_.name||""}`:null;if(b&&M!==null&&b.userData.coopItemKey!==M&&(this.scene.remove(b),bi(b),b=null),!b){if(b=Vi(_.kind,_.color),M!==null&&(b.userData.coopItemKey=M),_.kind==="wrench"||_.category==="tool"||_.category==="gag"||_.category==="service"){let C=e.protocol===3&&/^meal_[12]$/.test(_.id),A=_.kind==="wrench",L=C?_.heated?"#fb923c":"#93c5fd":A||_.category==="tool"?"#facc15":_.category==="gag"?"#f472b6":"#38bdf8",O=C?`${_.heated?"\u{1F525}":"\u{1F9CA}"} ${_.name}`:A?`\u{1F527} ${_.name||"\u7EF4\u4FEE\u6273\u624B"}`:_.name,I=Gi(O,A?"rgba(15,23,42,0.94)":"rgba(15,23,42,0.88)",L);I.position.set(0,A?.2:.44,0),A&&I.scale.set(.44,.125,1),b.add(I)}this.scene.add(b),this.itemMeshes.set(_.id,b)}let g=_.id===r;g&&(x=_);let S=g?1.15+Math.sin(this.timeSec*8)*.04:1;this._tmpScaleVec.set(S,S,S),b.scale.lerp(this._tmpScaleVec,Math.min(1,s*14)),b.position.set(_.x,_.y+(g?.04:0),_.z),b.rotation.y=Math.sin(this.timeSec*1.4+_.z)*.12}for(let[_,b]of this.itemMeshes.entries())p.has(_)||(this.scene.remove(b),bi(b),this.itemMeshes.delete(_));if(x){this.targetRing.visible=!0,this.targetRing.position.set(x.x,Math.max(.03,x.y-.11),x.z);let _=1+Math.sin(this.timeSec*9)*.12;this.targetRing.scale.setScalar(_)}else this.targetRing.visible=!1;let v=new Set;for(let _ of e.hazards){v.add(_.id);let b=this.hazardMeshes.get(_.id);if(b||(b=this._createHazardMesh(_.kind),this.scene.add(b),this.hazardMeshes.set(_.id,b)),b.position.set(_.x,_.y,_.z),_.kind.includes("fire")){let M=.85+Math.sin(this.timeSec*22+_.x)*.25;b.scale.set(M,M*1.2,M),Math.random()<.35&&this.particles.spawnBurst(_.x,_.y+.35,_.z,16347926,1,1.2,-1.8)}else if(_.kind==="cabin_leak"){let M=a?.leak,g=M?M.animate:!o.paused&&e.phase!=="debrief";g&&(b.userData.leakTime=(b.userData.leakTime||0)+s);let S=b.userData.leakTime||0,C=b.userData.leakDrops;if(C)for(let O=0;O<C.length;O++){let I=(S*2.1+O*.33)%1;C[O].position.y=-.04-I*.5,C[O].scale.setScalar(.85+(1-I)*.35)}let A=b.userData.leakRipple;if(A){let O=.82+S*1.35%1*.38;A.scale.set(O,O,1)}this.quality!=="low"&&g&&Math.random()<.22&&this.particles.spawnBurst(_.x,_.y-.06,_.z,3718648,1,.9,3.2);let L=b.userData.leakLabel;if(L&&M){pn(L,M.title,M.subtitle,M.accent);let O=y?Math.hypot(_.x-y.x,_.z-y.z):2,I=Math.min(1,Math.max(.62,O/1.8));L.scale.set(.68*I,.272*I,1)}}}for(let[_,b]of this.hazardMeshes.entries())v.has(_)||(this.scene.remove(b),bi(b),this.hazardMeshes.delete(_));let E=new Set;for(let _ of e.projectiles){E.add(_.id);let b=this.projectileMeshes.get(_.id);b||(b=_.kind==="cork"?new F(new ke(.05,.04,.1,10),new ue({color:14251782})):Vi(_.kind,"#facc15"),this.scene.add(b),this.projectileMeshes.set(_.id,b)),b.position.set(_.x,_.y,_.z),b.rotation.x+=8*s,b.rotation.y+=6*s}for(let[_,b]of this.projectileMeshes.entries())E.has(_)||(this.scene.remove(b),bi(b),this.projectileMeshes.delete(_));if(y){let _=y.piloting?74:72;this.camera.fov!==_&&(this.camera.fov=_,this.camera.updateProjectionMatrix()),this.pilotHands.visible=!!y.piloting;let b=e.phase==="rollout"&&o.speedKmh>25?o.bellyLanding?.06:.022:0,M=o.turbulence*.055+b+(y.zone==="roof"&&o.speedKmh>120?.025:0),g=(Math.random()-.5)*M,S=(Math.random()-.5)*M;if(y.overboard)this.camera.position.set(Math.sin(this.timeSec*.4)*9,6.5,14.5+Math.cos(this.timeSec*.4)*2),this.camera.lookAt(0,1.5,0);else if(y.piloting){let A=ph(y,o),L=vi.degToRad(-(o.rollDeg||0)*.14);this._pilotRollVis+=(L-this._pilotRollVis)*Math.min(1,s*8),this.camera.position.set(A.origin.x+g,A.origin.y+S,A.origin.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=A.yaw,this.camera.rotation.x=A.pitch,this.camera.rotation.z=this._pilotRollVis,this.getCenterAimedCockpitButton(e,t)}else{this._pilotRollVis=0,this.camera.rotation.z=0;let A=y.y+(y.crouching?1.05:1.56);this.camera.position.set(y.x+g,A+S,y.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=y.yaw,this.camera.rotation.x=y.pitch}let C=y.held?f.get(y.held):null;this.viewModel.update(C,y.moving,n,y.piloting||y.overboard,s,this.timeSec)}this.particles.update(s),this.renderer.render(this.scene,this.camera)}_createHazardMesh(e){let t=new Qe;if(e==="cabin_fire"||e==="engine_fire"){let n=new F(new Ut(.36,.85,8),new xt({color:16347926}));n.position.y=.4;let s=new F(new Ut(.2,.52,8),new xt({color:16707722}));s.position.y=.3,t.add(n,s)}else if(e==="cabin_leak"){let n=new ue({color:9741240,metalness:.68,roughness:.28}),s=new ue({color:16096779,metalness:.35,roughness:.42,emissive:9584654,emissiveIntensity:.25}),r=new ue({color:3718648,transparent:!0,opacity:.82,roughness:.14,metalness:.1,emissive:165063,emissiveIntensity:.28}),o=new xt({color:8246268,transparent:!0,opacity:.72}),a=new F(new ke(.055,.055,.56,12),n);a.rotation.z=Math.PI/2;let l=new F(new ke(.088,.088,.09,12),s);l.rotation.z=Math.PI/2;let c=new F(new Ut(.09,.38,10,1,!0),o);c.position.set(0,-.22,0);let h=[];for(let m=0;m<3;m++){let y=new F(new bt(.048,8,6),o);y.position.set((m-1)*.045,-.14-m*.15,(m%2===0?1:-1)*.03),h.push(y),t.add(y)}let u=new F(new ke(.36,.42,.028,18),r);u.position.y=-.56;let d=new F(new Fi(.28,.36,20),new xt({color:12248829,side:Xt,transparent:!0,opacity:.85}));d.rotation.x=-Math.PI/2,d.position.y=-.54;let f=Ls();f.material.depthTest=!0,pn(f,"\u{1F4A7} \u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34","\u9700\u7EF4\u4FEE\u6273\u624B","#7dd3fc"),f.scale.set(.68,.272,1),f.position.y=.38,t.userData.leakDrops=h,t.userData.leakRipple=d,t.userData.leakLabel=f,t.add(a,l,c,u,d,f)}else if(e==="vomit"){let n=new F(new ke(.45,.52,.04,16),new ue({color:8702998,roughness:.25}));t.add(n)}else if(e==="wing_ice"){let n=new ue({color:8246268,roughness:.15,metalness:.2});for(let s of[-.3,0,.32]){let r=new F(new fi(.28,0),n);r.position.set(s,.18,s*.4),t.add(r)}}else if(e==="hull_breach"){let n=new F(new ti(.38,12),new xt({color:132631,side:Xt}));n.rotation.y=Math.PI/2,t.add(n)}else{let n=new F(new fi(.26,0),new xt({color:15680580,wireframe:!0}));t.add(n)}return t}};var xl=class{constructor(e,t){this.canvas=e,this.cb=t||{},this.keys=new Set,this.yaw=0,this.pitch=-.05,this.seq=0,this.locked=!1,this.dragging=!1,this.lastX=0,this.lastY=0,this.throwCharging=!1,this.throwStartMs=0,this.enabled=!1,this.mode="local",this.actionPermissions=new Set(["grab","drop","give","toggle_autopilot","toggle_gear"]),this._listeners=[],this._bind()}setMode(e){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",this.mode!=="local"&&(this.actionPermissions=new Set(["grab","drop","give",...this.mode==="cloud-flight"?["toggle_autopilot","toggle_gear"]:[]]),this.throwCharging=!1)}setActionPermissions(e=[]){this.actionPermissions=new Set(Array.isArray(e)?e:[]),this.allows("throw")||(this.throwCharging=!1)}allows(e){return this.mode==="local"||this.actionPermissions.has(e)}setEnabled(e){this.enabled=!!e,this.enabled||(this.resetAxes(),typeof document<"u"&&document.pointerLockElement===this.canvas&&document.exitPointerLock?.())}resetAxes(){this.keys.clear(),this.dragging=!1,this.throwCharging=!1}getThrowCharge(){if(!this.allows("throw")||!this.throwCharging)return 0;let e=performance.now()-this.throwStartMs;return e<180?0:Math.min(1,(e-180)/820)}_on(e,t,n){!e||typeof e.addEventListener!="function"||(e.addEventListener(t,n),this._listeners.push({target:e,event:t,handler:n}))}dispose(){this.resetAxes();for(let{target:e,event:t,handler:n}of this._listeners)e.removeEventListener?.(t,n);this._listeners=[]}_bind(){this._on(window,"keydown",e=>{this.enabled&&(["Space","ArrowUp","ArrowDown"].includes(e.code)&&e.preventDefault?.(),!e.repeat&&(this.keys.add(e.code),e.code==="KeyE"?this.cb.onInteract?.():e.code==="KeyG"?this.cb.onGive?.():e.code==="KeyQ"||e.code==="KeyX"?this.cb.onDrop?.():e.code==="KeyH"?this.cb.onToggleHelp?.():this.mode==="cloud-flight"?e.code==="KeyP"&&this.allows("toggle_autopilot")?this.cb.onAutopilot?.():e.code==="KeyL"&&this.allows("toggle_gear")?this.cb.onGear?.():e.code==="KeyR"&&this.allows("slap")?this.cb.onSlap?.():e.code==="KeyB"&&this.allows("toggle_seatbelt")&&this.cb.onSeatbelt?.():this.mode==="local"&&(e.code==="KeyR"?this.cb.onSlap?.():e.code==="KeyP"?this.cb.onAutopilot?.():e.code==="KeyL"?this.cb.onGear?.():e.code==="KeyF"?this.cb.onFlapsOrHatch?.():e.code==="KeyB"&&this.cb.onBroadcast?.())))}),this._on(window,"keyup",e=>{this.keys.delete(e.code)}),this._on(window,"blur",()=>{this.resetAxes()}),this._on(document,"visibilitychange",()=>{document.hidden&&this.resetAxes()}),this._on(document,"pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)}),this._on(this.canvas,"contextmenu",e=>e.preventDefault?.()),this._on(this.canvas,"mousedown",e=>{if(this.enabled)if(this.cb.onUserGesture?.(),e.button===0)if(this.locked)this.cb.onPrimaryUse?.();else{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY;try{let t=this.canvas.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}else e.button===2&&(this.mode==="cloud-training"||this.mode==="cloud-flight"?this.cb.onDrop?.():(this.throwCharging=!0,this.throwStartMs=performance.now()))}),this._on(window,"mouseup",e=>{if(e.button===0&&(this.dragging=!1),e.button===2&&this.throwCharging){let t=performance.now()-this.throwStartMs,n=this.getThrowCharge();if(this.throwCharging=!1,!this.allows("throw"))return;t<180?this.cb.onDrop?.():this.cb.onThrow?.(Math.max(.25,n))}}),this._on(window,"mousemove",e=>{if(this.enabled){if(this.locked)this.yaw-=e.movementX*.0023,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-e.movementY*.0022));else if(this.dragging){let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.yaw-=t*.0045,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-n*.0042))}}})}sampleInput(e){this.seq++;let t=this.keys.has("KeyW")?1:0,n=this.keys.has("KeyS")?1:0,s=this.keys.has("KeyA")?1:0,r=this.keys.has("KeyD")?1:0;if(this.mode==="cloud-training")return{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?1:0,a=this.keys.has("ControlLeft")||this.keys.has("ControlRight")?1:0,l=this.keys.has("Space");if(this.mode==="cloud-flight")return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:!1,pilotBrake:!!(a||l)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let c=this.keys.has("KeyC");return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:l,pilotBrake:!!(a||l)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:c,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1}}};var _l=class{constructor(){this.ctx=null,this.muted=!1,this.engineOsc=null,this.engineGain=null,this.windGain=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._initAmbience()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=!!e,this.ctx&&this.muted&&(this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.windGain&&this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08))}_initAmbience(){let e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=50;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=145;let n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.engineOsc=e,this.engineGain=n;let s=this.ctx.sampleRate*2,r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),o=r.getChannelData(0);for(let h=0;h<s;h++)o[h]=Math.random()*2-1;let a=this.ctx.createBufferSource();a.buffer=r,a.loop=!0;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=460,l.Q.value=.85;let c=this.ctx.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(),this.windGain=c}updateAmbience({throttle:e=0,turbulence:t=0,onRoof:n=!1,doorOpen:s=!1,airborne:r=!1}){if(!this.ctx||this.muted)return;let o=this.ctx.currentTime;this.engineOsc.frequency.setTargetAtTime(46+e*56+(r?14:0),o,.14),this.engineGain.gain.setTargetAtTime(.012+e*.04,o,.14);let a=(n?.095:0)+(s&&r?.055:0)+t*.045;this.windGain.gain.setTargetAtTime(Math.min(.14,a),o,.12)}play(e){if(!this.ctx||this.muted||!e)return;let t=this.ctx.currentTime;switch(e){case"chime":case"pa":this._tone(880,t,.15,.08,"sine"),this._tone(659.25,t+.16,.26,.08,"sine");break;case"ding":this._tone(1318.5,t,.35,.09,"sine");break;case"pickup":this._tone(520,t,.06,.07,"triangle"),this._tone(740,t+.05,.08,.07,"triangle");break;case"click":this._tone(620,t,.045,.06,"square");break;case"success":this._tone(523.25,t,.08,.07,"triangle"),this._tone(659.25,t+.08,.08,.07,"triangle"),this._tone(783.99,t+.16,.16,.08,"triangle");break;case"error":this._tone(210,t,.12,.07,"sawtooth"),this._tone(155,t+.11,.16,.07,"sawtooth");break;case"alarm":this._tone(960,t,.11,.06,"square"),this._tone(710,t+.12,.11,.06,"square");break;case"slap":this._noiseBurst(t,.085,1600,.22),this._tone(240,t,.06,.1,"triangle");break;case"tape":this._noiseBurst(t,.18,2400,.12);break;case"spray":this._noiseBurst(t,.28,3200,.12);break;case"hammer":this._tone(420,t,.06,.12,"square"),this._tone(280,t+.07,.09,.1,"triangle");break;case"pop":this._sweep(220,680,t,.07,.14);break;case"boing":this._sweep(260,720,t,.16,.11);break;case"bonk":this._sweep(310,120,t,.11,.14);break;case"megaphone":this._tone(580,t,.12,.1,"sawtooth"),this._tone(780,t+.12,.24,.1,"sawtooth");break;case"whoosh":this._noiseBurst(t,.14,900,.09);break;case"thud":this._sweep(125,34,t,.26,.18);break;default:break}}_tone(e,t,n,s,r="sine"){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(e,t),a.gain.setValueAtTime(s,t),a.gain.exponentialRampToValueAtTime(.001,t+n),o.connect(a),a.connect(this.ctx.destination),o.start(t),o.stop(t+n+.02)}_sweep(e,t,n,s,r){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,n),o.frequency.exponentialRampToValueAtTime(t,n+s),a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(.001,n+s),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+s+.02)}_noiseBurst(e,t,n,s){let r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=Math.random()*2-1;let l=this.ctx.createBufferSource();l.buffer=o;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=n;let h=this.ctx.createGain();h.gain.setValueAtTime(s,e),h.gain.exponentialRampToValueAtTime(.001,e+t),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(e)}};var py="http://www.w3.org/2000/svg",Af="cabin_minimap_collapsed",Rn=(i,e,t)=>{let n=String(t);(typeof i.getAttribute!="function"||i.getAttribute(e)!==n)&&i.setAttribute?.(e,n)},Ds=(i,e)=>{i.textContent!==e&&(i.textContent=e)};function Ns(i,e={}){let t=document.createElementNS(py,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function my(){try{return window.localStorage?.getItem(Af)==="true"}catch{return!1}}function gy(i){try{window.localStorage?.setItem(Af,i?"true":"false")}catch{}}function Tf(i,e,t){if(!Number.isFinite(i)||!Number.isFinite(e)||!Number.isFinite(t?.width)||t.width<=0||!Number.isFinite(t?.length)||t.length<=0)return null;let n=s=>Math.max(-1,Math.min(1,s));return{cx:Math.round((80+n(i/(t.width/2))*16)*100)/100,cy:Math.round((60+n(e/(t.length/2))*46)*100)/100}}var yl=class{constructor(e,t={}){if(this.container=e,this.layout=null,this.markers=new Map,this.connected=!1,this.runId=null,this.onCollapseChange=typeof t?.onCollapseChange=="function"?t.onCollapseChange:null,this.collapsed=my(),!e)return;e.textContent="";let n=document.createElement("div");n.className="minimap-heading";let s=document.createElement("span");s.className="minimap-title",s.textContent="\u673A\u7EC4\u4F4D\u7F6E";let r=document.createElement("span");r.className="minimap-heading-right",this.connectionEl=document.createElement("span"),this.connectionEl.className="minimap-connection",this.connectionEl.textContent="\u540C\u6B65\u4E2D",this.collapseBtn=document.createElement("button"),this.collapseBtn.type="button",this.collapseBtn.className="minimap-toggle-btn",this._onCollapseClick=()=>this.toggleCollapsed(),this.collapseBtn.addEventListener("click",this._onCollapseClick),r.append(this.connectionEl,this.collapseBtn),n.append(s,r);let o=document.createElement("div");o.className="minimap-content",this.contentEl=o,this.svg=Ns("svg",{viewBox:"0 0 160 120",class:"minimap-svg",role:"img","aria-label":"\u673A\u7EC4\u4F4D\u7F6E\u793A\u610F\u56FE\uFF0C\u673A\u5934\u671D\u4E0A"}),this.bodyGroup=Ns("g",{fill:"#64748b",class:"minimap-plane-shape"});for(let[c,h]of[["rect",{x:60,y:10,width:40,height:100,rx:17}],["rect",{x:8,y:44,width:144,height:15,rx:7}],["rect",{x:40,y:94,width:80,height:10,rx:4}],["circle",{cx:47,cy:37,r:7,fill:"#94a3b8"}],["circle",{cx:113,cy:37,r:7,fill:"#94a3b8"}]])this.bodyGroup.append(Ns(c,h));this.playersLayer=Ns("g",{class:"minimap-players"}),this.svg.append(this.bodyGroup,this.playersLayer);let a=document.createElement("div");a.className="minimap-info";let l=document.createElement("small");l.textContent="\u8010\u4E45",this.hullEl=document.createElement("strong"),this.hullEl.className="minimap-hull",this.hullEl.textContent="\u2014",this.apEl=document.createElement("span"),this.apEl.className="minimap-ap",this.apEl.textContent="AP \u2014",a.append(l,this.hullEl,this.apEl),o.append(this.svg,a),e.append(n,o),this._applyCollapsedUi()}setLayout(e){this.layout=e}setVisible(e){this.container?.classList.toggle("hidden",!e)}setCollapsed(e,{persist:t=!0}={}){this.collapsed=!!e,t&&gy(this.collapsed),this._applyCollapsedUi(),this.onCollapseChange?.(this.collapsed)}toggleCollapsed(){this.setCollapsed(!this.collapsed)}_applyCollapsedUi(){this.container&&(this.container.classList.toggle("is-collapsed",this.collapsed),this.collapseBtn&&(Ds(this.collapseBtn,this.collapsed?"\u5C55\u5F00 [M]":"\u6536\u8D77 [M]"),Rn(this.collapseBtn,"aria-expanded",String(!this.collapsed)),Rn(this.collapseBtn,"title",this.collapsed?"\u5C55\u5F00\u5C0F\u5730\u56FE (\u5FEB\u6377\u952E M)":"\u6536\u8D77\u5C0F\u5730\u56FE (\u5FEB\u6377\u952E M)")))}setConnection(e){this.connected=!!e,this.container&&(this.container.classList.toggle("is-stale",!this.connected),Ds(this.connectionEl,this.connected?"\u673A\u5934 \u2191":"\u6700\u540E\u4F4D\u7F6E"))}update(e,t){if(!this.container||![2,3,4].includes(e?.protocol))return;this.runId!==e.runId&&(this.clearMarkers(),this.runId=e.runId);let n=e.flight||{},s=Number.isFinite(n.hull)&&n.hull>=0&&n.hull<=100?n.hull:null;Ds(this.hullEl,s===null?"\u2014":`${Math.round(s)}%`);let r=s===null?"unknown":s<45?"danger":s<75?"warn":"ok";this.hullEl.className=`minimap-hull ${r}`,Rn(this.bodyGroup,"fill",s===null?"#64748b":s<45?"#ef4444":s<75?"#eab308":"#52b74a"),Ds(this.apEl,n.autopilot===!0?"AP \u5F00":n.autopilot===!1?"AP \u5173":"AP \u2014"),this.apEl.classList.toggle("active",n.autopilot===!0);let o=new Set;for(let l of e.players||[]){let c=Tf(l.x,l.z,this.layout);if(!c||!Number.isSafeInteger(l.id)||l.id<=0||o.has(l.id))continue;o.add(l.id);let h=this.markers.get(l.id);if(!h){let m=Ns("circle",{"data-player-id":l.id,tabindex:"0",role:"img"}),y=Ns("title");m.append(y),this.playersLayer.append(m),h={dot:m,title:y},this.markers.set(l.id,h)}let u=l.id===t,d=l.connected!==!0,f=`${l.name}${u?"\uFF08\u4F60\uFF09":""}${d?" \xB7 \u79BB\u7EBF\uFF0C\u6700\u540E\u4F4D\u7F6E":""}`;Ds(h.title,f),Rn(h.dot,"aria-label",f),Rn(h.dot,"cx",c.cx),Rn(h.dot,"cy",c.cy),Rn(h.dot,"r",u?3.4:2.5),Rn(h.dot,"fill",d?"#64748b":u?"#facc15":"#38bdf8"),Rn(h.dot,"stroke",u?"#0f172a":"#e2e8f0"),Rn(h.dot,"stroke-width",u?1.5:.65),Rn(h.dot,"class",`minimap-player${u?" is-self":""}${d?" is-offline":""}`)}for(let[l,c]of this.markers)o.has(l)||(c.dot.remove(),this.markers.delete(l));let a=Tf(0,0,this.layout)!==null;Ds(this.connectionEl,a?this.connected?"\u673A\u5934 \u2191":"\u6700\u540E\u4F4D\u7F6E":"\u5F85\u540C\u6B65\u5E03\u5C40")}clearMarkers(){for(let{dot:e}of this.markers.values())e.remove();this.markers.clear()}dispose(){this.collapseBtn?.removeEventListener?.("click",this._onCollapseClick),this.onCollapseChange=null,this.clearMarkers(),this.container&&(this.container.textContent=""),this.layout=null}};var Rf=i=>Math.round(i*10)/10||0,mh=()=>({text:"\u2014",tone:""});function Cf(i){let e=i?.flight||{},t={throttle:mh(),verticalSpeed:mh(),lateral:mh()};if(Number.isFinite(e.throttle)&&e.throttle>=0&&e.throttle<=1&&(t.throttle={text:`${Math.round(e.throttle*100)}%`,tone:""}),Number.isFinite(e.verticalSpeedMps)){let n=Rf(e.verticalSpeedMps),s=["takeoff","cruise","approach"].includes(i.phase);t.verticalSpeed={text:`${n>0?"+":""}${n.toFixed(1)} m/s`,tone:s&&e.verticalSpeedMps<=-6.5?"danger":s&&e.verticalSpeedMps<-3.5?"warn":""}}if(Number.isFinite(e.lateralOffsetM)){let n=Rf(e.lateralOffsetM),s=Number.isFinite(i.route?.runwayWidthM)&&i.route.runwayWidthM>0?i.route.runwayWidthM/2:null;t.lateral={text:n===0?"\u4E2D\u7EBF 0.0 m":`${n>0?"\u53F3":"\u5DE6"} ${Math.abs(n).toFixed(1)} m`,tone:s!==null&&Math.abs(e.lateralOffsetM)>s?"danger":Math.abs(e.lateralOffsetM)>10?"warn":""}}return t}var xy={crash:"\u5760\u673A\u8FEB\u964D",water:"\u6D77\u4E0A\u8FEB\u964D",overrun:"\u51B2\u51FA\u8DD1\u9053",missed_approach:"\u8FDB\u8FD1\u5931\u8D25",timeout:"\u822A\u7A0B\u8D85\u65F6"};function $r(i){return typeof i=="number"&&Number.isFinite(i)?i:null}function _y(i){let e=Math.max(0,Math.round(i)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}function yy(i,e){return i!==null?i<0?`\u5DF2\u8FC7\u5165\u53E3 ${Math.abs(Math.round(i))} m`:i===0?"0 m":i<1e3?`${Math.round(i)} m`:`${(i/1e3).toFixed(1)} km`:e!==null?e<=0?"0 m":e<1?`${Math.round(e*1e3)} m`:`${e.toFixed(1)} km`:"\u2014"}function vy(i){if(!i||typeof i!="object")return{visible:!1,originLabel:"\u8D77\u70B9",destLabel:"\u76EE\u7684\u5730",totalKm:null,remainingKm:null,progressRatio:null,progressPctText:"\u2014",distText:"\u2014",etaSec:null,etaText:"\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",isEstimate:!0,paused:!1,pastThreshold:!1,outcomeState:null,autopilot:null,apText:"\u81EA\u52A8\u9A7E\u9A76: \u2014",distanceMultiplier:1,isMissingData:!0};let e=i.flight&&typeof i.flight=="object"?i.flight:{},t=i.route&&typeof i.route=="object"?i.route:{},n=typeof i.phase=="string"?i.phase:null,s=["boarding","takeoff","cruise","approach","rollout"].includes(n),r=String(t.origin||"\u8D77\u70B9"),o=String(t.name||t.airportCode||"\u76EE\u7684\u5730"),a=$r(e.thresholdDistanceM),l=$r(e.distanceRemainingKm),c=l!==null&&l>=0?l:null,h=a!==null,u=h||c!==null,d=h?Math.max(0,a/1e3):c!==null?Math.max(0,c):null,f=$r(t.distanceKm),m=$r(e.totalDistanceKm),y=f!==null&&f>0?f:m!==null&&m>0?m:null,p=$r(e.speedKmh),v=i.protocol===2||h?1.45:1,E=e.paused===!0,_=n==="approach"&&h&&a<=0,b=null,M=yy(a,d),g=null,S="\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",C=!0,A=null;if(n==="boarding"||n==="briefing")b=0,g=null,S="\u5F85\u8D77\u98DE",C=!1;else if(n==="debrief"){let B=typeof e.report?.outcome=="string"?e.report.outcome:null;C=!1,g=null,B==="runway"?(A="success",b=1,M="\u5DF2\u505C\u7A33",S="\u5DF2\u5B89\u5168\u505C\u7A33"):B?(A="failed",b=null,M="\u2014",S=xy[B]||"\u822A\u7A0B\u672A\u5B8C\u6210"):(A="pending",b=null,M="\u2014",S="\u7ED3\u7B97\u4E2D")}else if(n==="rollout")b=1,M="\u8DD1\u9053\u5185",g=null,S=E?"\u5DF2\u6682\u505C":"\u8DD1\u9053\u6ED1\u8DD1\u4E2D",C=!1;else if(d!==null&&y!==null&&y>0&&(b=Math.max(0,Math.min(1,1-d/y))),E)g=null,S="\u5DF2\u6682\u505C",C=!1;else if(n==="takeoff")S="\u8D77\u98DE\u4E2D",C=!1;else if(_)g=null,S="\u5DF2\u8D8A\u8FC7\u8DD1\u9053\u5165\u53E3",C=!1;else if(d!==null&&p!==null&&p>15){let B=p*v,H=d/B*3600;Number.isFinite(H)&&(g=Math.max(0,Math.round(H)),S=`\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 ${_y(g)}`),C=!0}else g=null,S="\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",C=!0;let L=b!==null?`${(b*100).toFixed(1)}%`:"\u2014",O=typeof e.autopilot=="boolean"?e.autopilot:null,I=O===!0?"\u81EA\u52A8\u9A7E\u9A76: \u5F00\u542F":O===!1?"\u81EA\u52A8\u9A7E\u9A76: \u5173\u95ED":"\u81EA\u52A8\u9A7E\u9A76: \u2014";return{visible:s,originLabel:r,destLabel:o,totalKm:y,remainingKm:d,progressRatio:b,progressPctText:L,distText:M,etaSec:g,etaText:S,isEstimate:C,paused:E,pastThreshold:_,outcomeState:A,distanceLabel:_||n==="rollout"||n==="debrief"?"":"\u8DDD\u5165\u53E3",goAround:Number.isInteger(e.goArounds)&&e.goArounds>0,autopilot:O,apText:I,distanceMultiplier:v,isMissingData:!u&&n!=="boarding"&&n!=="briefing"&&n!=="rollout"&&!(n==="debrief"&&A==="success")}}var vl=class{constructor(e){this.container=e||null,this.visible=!0,this.connected=!1,this._lastKey="",this._lastSnapshot=null,this._el=this._buildDom(this.container)}_buildDom(e){if(!e||typeof document>"u"||typeof document.createElement!="function")return null;e.textContent="";let t=document.createElement("div");t.className="route-progress-card";let n=document.createElement("div");n.className="route-progress-header";let s=document.createElement("span");s.className="route-progress-title",s.textContent="\u8D77\u70B9 \u2192 \u76EE\u7684\u5730";let r=document.createElement("span");r.className="route-progress-eta",r.textContent="\u5F85\u8D77\u98DE",n.append(s,r);let o=document.createElement("div");o.className="route-track-row";let a=document.createElement("span");a.className="route-pin",a.textContent="\u25CF";let l=document.createElement("div");l.className="route-track",l.setAttribute("role","progressbar"),l.setAttribute("aria-label","\u5230\u8DD1\u9053\u5165\u53E3\u7684\u822A\u7A0B\u8FDB\u5EA6"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100");let c=document.createElement("div");c.className="route-track-fill";let h=document.createElement("span");h.className="route-plane-marker",h.textContent="\u2708",l.append(c,h);let u=document.createElement("span");u.className="route-pin",u.textContent="\u{1F4CD}",o.append(a,l,u),t.append(n,o);let d=document.createElement("div");return d.className="route-ap-pill",d.textContent="\u81EA\u52A8\u9A7E\u9A76: \u2014",o.append(d),e.append(t),{container:e,card:t,routeTitle:s,etaSpan:r,track:l,fill:c,plane:h,apPill:d}}setVisible(e){this.visible=!!e,this.container?.classList&&this.container.classList.toggle("hidden",!this.visible),this._lastKey="",this.visible&&this.update(this._lastSnapshot)}setConnection(e){let t=!!e;this.connected!==t&&(this.connected=t,this.container?.classList&&this.container.classList.toggle("offline",!this.connected),this._lastKey="",this._lastSnapshot&&this.visible&&this.update(this._lastSnapshot))}update(e){this._lastSnapshot=e||null;let t=this._el;if(!t||!this.visible)return;let n=vy(e),s=this.visible&&n.visible;if(t.container.classList?.toggle("hidden",!s),!s){this._lastKey="HIDDEN";return}let r=`${n.goAround?"\u590D\u98DE \xB7 ":""}${n.originLabel} \u2192 ${n.destLabel} \xB7 ${n.distanceLabel?n.distanceLabel+" ":""}${n.distText}`,o=this.connected?n.etaText:"\u8FDE\u63A5\u4E2D\u65AD \xB7 \u6700\u540E\u72B6\u6001",a=n.progressRatio!==null?`${(n.progressRatio*100).toFixed(1)}%`:"0%",l=n.autopilot===!0?"1":n.autopilot===!1?"0":"u",c=`${r}|${o}|${a}|${n.progressRatio===null?"m":"k"}|${l}|${n.paused?1:0}|${this.connected?1:0}`;c!==this._lastKey&&(this._lastKey=c,t.routeTitle.textContent=r,t.routeTitle.setAttribute("title",r),t.etaSpan.textContent=o,t.etaSpan.classList?.toggle("paused",n.paused),t.etaSpan.classList?.toggle("offline",!this.connected),t.fill.style&&(t.fill.style.width=a),t.fill.classList.toggle("hidden",n.progressRatio===null),t.plane.classList.toggle("hidden",n.progressRatio===null),n.progressRatio===null?t.track.removeAttribute("aria-valuenow"):t.track.setAttribute("aria-valuenow",(n.progressRatio*100).toFixed(1)),t.track.setAttribute("aria-valuetext",n.progressRatio===null?"\u822A\u7A0B\u672A\u77E5":`${n.progressPctText}\uFF0C${n.distanceLabel?n.distanceLabel+" ":""}${n.distText}\uFF0C${o}`),t.plane.style&&(t.plane.style.left=a,t.plane.style.opacity=n.progressRatio===null?"0.4":"1"),t.apPill.textContent=this.connected?n.apText:`${n.apText} \xB7 \u6700\u540E\u72B6\u6001`,t.apPill.classList?.toggle("active",this.connected&&n.autopilot===!0),t.container.classList?.toggle("offline",!this.connected))}dispose(){this._lastKey="",this._lastSnapshot=null,this.container&&(this.container.textContent="",this.container.classList?.add("hidden"),this.container.classList?.remove("offline")),this._el=null}};var If="cabin_quality_mode";function My(){try{return window.localStorage?.getItem(If)==="low"?"low":"high"}catch{return"high"}}function by(i){try{window.localStorage?.setItem(If,i)}catch{}}var Ml=class{constructor(e={}){this.cb=e,this.el={topBar:document.querySelector?.(".top-bar")??null,bottomDock:document.querySelector?.(".bottom-dock")??null,crosshair:document.querySelector?.(".crosshair")??null,quotaText:document.getElementById("quota-text"),netStatus:document.getElementById("net-status"),throttle:document.getElementById("m-throttle"),vs:document.getElementById("m-vs"),lat:document.getElementById("m-lat"),speed:document.getElementById("m-speed"),alt:document.getElementById("m-alt"),dist:document.getElementById("m-dist"),hull:document.getElementById("m-hull"),fuel:document.getElementById("m-fuel"),ap:document.getElementById("m-ap"),gear:document.getElementById("m-gear"),trRoom:document.getElementById("tr-room"),trOnline:document.getElementById("tr-online"),trRtt:document.getElementById("tr-rtt"),trTransfers:document.getElementById("tr-transfers"),sidePanelTitle:document.getElementById("side-panel-title"),taskList:document.getElementById("task-list"),warningBanner:document.getElementById("warning-banner"),prompt:document.getElementById("interaction-prompt"),toast:document.getElementById("toast"),heldItem:document.getElementById("held-item"),throwBar:document.getElementById("throw-bar"),throwFill:document.getElementById("throw-fill"),briefingOverlay:document.getElementById("briefing-overlay"),briefingSub:document.getElementById("briefing-sub"),routeGrid:document.getElementById("route-grid"),aiToggle:document.getElementById("ai-toggle"),debriefOverlay:document.getElementById("debrief-overlay"),receiptBox:document.getElementById("receipt-box"),continueBtn:document.getElementById("continue-btn"),helpOverlay:document.getElementById("help-overlay"),helpTitle:document.getElementById("help-title"),helpLocalBody:document.getElementById("help-local-body"),helpTrainingBody:document.getElementById("help-training-body"),helpCloudFlightBody:document.getElementById("help-cloud-flight-body"),minimapBtn:document.getElementById("minimap-btn"),qualityBtn:document.getElementById("quality-btn"),muteBtn:document.getElementById("mute-btn"),helpBtn:document.getElementById("help-btn"),closeHelpBtn:document.getElementById("close-help-btn")},this.minimap=new yl(document.getElementById("aircraft-minimap"),{onCollapseChange:()=>this._syncMinimapBtnUi()}),this.routeProgress=new vl(document.getElementById("route-progress-hud")),this.mode="local",this.roomCode="",this.isHost=!1,this.isOnline=!0,this.netStatusLabel="",this.lastLatencyMs=null,this.toastTimer=null,this.lastPhase=null,this.lastRouteKey="",this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.muted=!1,this.quality=My(),this._layoutObserver=null,this._onWindowResize=()=>this._syncHudLayoutOffsets(),this._onWindowKeyDown=t=>{if(this.mode!=="cloud-flight"||!t||t.repeat||t.ctrlKey||t.metaKey||t.altKey)return;let n=t.target?.tagName;n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||t.target?.isContentEditable||t.code==="KeyM"&&this.toggleMinimap()},this.el.continueBtn?.addEventListener("click",()=>{this.mode==="cloud-flight"?this.isHost&&this.isOnline&&this.cb.onRestartFlight?.():this.cb.onContinueDebrief?.()}),this._onMinimapClick=()=>this.toggleMinimap(),this.el.minimapBtn?.addEventListener("click",this._onMinimapClick),this.el.muteBtn?.addEventListener("click",()=>{this.muted=!this.muted,this.el.muteBtn&&(this.el.muteBtn.textContent=this.muted?"\u{1F507} \u9759\u97F3":"\u{1F50A} \u97F3\u6548"),this.cb.onMuteToggle?.(this.muted)}),this.el.qualityBtn?.addEventListener("click",()=>{this.setQuality(this.quality==="low"?"high":"low")}),this.el.helpBtn?.addEventListener("click",()=>this.toggleHelp()),this.el.closeHelpBtn?.addEventListener("click",()=>this.toggleHelp(!1)),typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("resize",this._onWindowResize),window.addEventListener("keydown",this._onWindowKeyDown)),typeof ResizeObserver=="function"&&(this._layoutObserver=new ResizeObserver(()=>this._syncHudLayoutOffsets()),this.el.topBar&&this._layoutObserver.observe(this.el.topBar),this.el.bottomDock&&this._layoutObserver.observe(this.el.bottomDock)),this._syncQualityUi(),this._syncMinimapBtnUi(),this.setMode("local")}_syncHudLayoutOffsets(){let e=document?.documentElement?.style;if(!e||typeof e.setProperty!="function")return;let t=this.el.topBar?.getBoundingClientRect?.();t&&Number.isFinite(t.bottom)&&t.height>0&&e.setProperty("--hud-top-offset",`${Math.ceil(t.bottom+8)}px`);let n=this.el.bottomDock?.getBoundingClientRect?.();n&&Number.isFinite(n.height)&&n.height>0&&e.setProperty("--hud-bottom-offset",`${Math.ceil(n.height+24)}px`)}updateMinimap(e,t){this.mode==="cloud-flight"&&this.minimap.update(e,t)}toggleMinimap(e=null){e===null?this.minimap.toggleCollapsed():this.minimap.setCollapsed(!!e),this._syncMinimapBtnUi()}_syncMinimapBtnUi(){if(!this.el.minimapBtn)return;let e=!!this.minimap?.collapsed;this.el.minimapBtn.textContent=e?"\u{1F5FA} \u663E\u793A\u5C0F\u5730\u56FE [M]":"\u{1F5FA} \u6536\u8D77\u5C0F\u5730\u56FE [M]",this.el.minimapBtn.classList.toggle("active",!e),this.el.minimapBtn.title=e?"\u70B9\u51FB\u6216\u6309 M \u5C55\u5F00\u5C0F\u5730\u56FE":"\u70B9\u51FB\u6216\u6309 M \u6536\u8D77\u5C0F\u5730\u56FE",this.el.minimapBtn.setAttribute?.("aria-expanded",String(!e)),this.el.minimapBtn.setAttribute?.("aria-controls","aircraft-minimap")}updateRouteProgress(e){this.mode==="cloud-flight"&&this.routeProgress.update(e)}dispose(){this.el.minimapBtn?.removeEventListener?.("click",this._onMinimapClick),this.minimap.dispose(),this.routeProgress.dispose(),this.toastTimer&&(clearTimeout(this.toastTimer),this.toastTimer=null),this._layoutObserver&&(this._layoutObserver.disconnect(),this._layoutObserver=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("resize",this._onWindowResize),window.removeEventListener("keydown",this._onWindowKeyDown))}setMode(e,t={}){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",t.roomCode&&(this.roomCode=String(t.roomCode)),typeof t.isHost=="boolean"&&(this.isHost=t.isHost),this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.lastPhase=null,this.el.continueBtn&&(this.el.continueBtn.disabled=!1),document.body&&(document.body.dataset.hudMode=this.mode,document.body.dataset.coopMeals="false",document.body.dataset.maintenance="false",document.body.dataset.piloting="false");let n=this.mode==="cloud-training";document.getElementById("maintenance-controls")?.classList.add("hidden");let s=this.mode==="cloud-flight",r=n||s;t.layout&&this.minimap.setLayout(t.layout),this.minimap.setVisible(s),this.routeProgress.setVisible(s),this.el.briefingOverlay&&r&&this.el.briefingOverlay.classList.add("hidden"),this.el.debriefOverlay&&n&&this.el.debriefOverlay.classList.add("hidden"),this.el.throwBar&&r&&this.el.throwBar.classList.add("hidden"),this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent=n?"\u{1F465} \u5728\u7EBF\u673A\u7EC4\u4E0E\u4EA4\u4E92\u6307\u5F15":s?"\u2708\uFE0F \u77ED\u9014\u822A\u73ED\u76EE\u6807\u4E0E\u673A\u7EC4":"\u{1F4CB} \u5BA2\u8231\u5B9E\u65F6\u7A81\u53D1\u6E05\u5355"),this.el.helpTitle&&(this.el.helpTitle.textContent=n?"\u{1F4D6} \u4E91\u7AEF\u8BAD\u7EC3\u64CD\u4F5C\u8BF4\u660E (V1)":s?"\u{1F4D6} \u4E91\u7AEF\u77ED\u9014\u822A\u73ED\u8BF4\u660E (V2)":"\u{1F4D6} \u673A\u7EC4\u64CD\u4F5C\u4E0E\u5F69\u86CB\u624B\u518C"),this.el.helpLocalBody?.classList.toggle("hidden",r),this.el.helpTrainingBody?.classList.toggle("hidden",!n),this.el.helpCloudFlightBody?.classList.toggle("hidden",!s),r&&(this.isOnline=!1,this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.quotaText&&(this.el.quotaText.textContent=s?this.roomCode?`\u4E91\u7AEF\u77ED\u9014\u822A\u73ED V2 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u77ED\u9014\u822A\u73ED \xB7 V2":this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231")),this._syncHudLayoutOffsets()}setQuality(e){this.quality=e==="low"?"low":"high",by(this.quality),this._syncQualityUi(),this.cb.onQualityToggle?.(this.quality),window.dispatchEvent(new CustomEvent("cabin:quality",{detail:{level:this.quality}}))}_syncQualityUi(){if(!this.el.qualityBtn)return;let e=this.quality==="low";this.el.qualityBtn.textContent=e?"\u26A1 \u4F4E\u753B\u8D28":"\u2728 \u6807\u51C6\u753B\u8D28",this.el.qualityBtn.classList.toggle("active",e),this.el.qualityBtn.title=e?"\u5F53\u524D\u4E3A\u4F4E\u753B\u8D28\uFF08\u5DF2\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\u4EE5\u4FDD\u969C\u6D41\u7545\u5EA6\uFF09\uFF0C\u70B9\u51FB\u5207\u6362\u56DE\u6807\u51C6\u753B\u8D28":"\u70B9\u51FB\u5207\u6362\u5230\u4F4E\u753B\u8D28\uFF08\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\uFF0C\u63D0\u5347\u4F4E\u914D\u8BBE\u5907\u5E27\u7387\uFF09"}toggleHelp(e=null){if(!this.el.helpOverlay)return;let t=e!==null?e:this.el.helpOverlay.classList.contains("hidden");this.el.helpOverlay.classList.toggle("hidden",!t)}setNetStatus(e){if(e){if(this.isOnline=!!e.connected,this.minimap.setConnection(this.isOnline),this.routeProgress.setConnection(this.isOnline),this.netStatusLabel=e.label||"",this.lastLatencyMs=typeof e.latencyMs=="number"?e.latencyMs:null,this.el.netStatus){let t=this.lastLatencyMs!==null?` (${this.lastLatencyMs}ms)`:"";this.el.netStatus.textContent=`${this.netStatusLabel}${t}`}(this.mode==="cloud-training"||this.mode==="cloud-flight")&&(this.mode==="cloud-training"&&this.el.trRtt&&(this.isOnline?this.lastLatencyMs===null?(this.el.trRtt.textContent="\u6D4B\u91CF\u4E2D\u2026",this.el.trRtt.className="warn"):(this.el.trRtt.textContent=`${this.lastLatencyMs} ms`,this.el.trRtt.className=this.lastLatencyMs>180?"danger":this.lastLatencyMs>90?"warn":"ok"):(this.el.trRtt.textContent="\u5DF2\u65AD\u5F00",this.el.trRtt.className="danger")),this.isOnline||(this.el.prompt?.classList.add("hidden"),this.el.warningBanner&&(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))))}}showActionResult(e){if(!e)return;if((this.mode==="cloud-training"||this.mode==="cloud-flight")&&!this.isOnline){this.showToast("\u5F53\u524D\u5DF2\u79BB\u7EBF\uFF0C\u64CD\u4F5C\u672A\u9001\u8FBE\u670D\u52A1\u7AEF","err");return}let t=!!e.ok,n=e.code||(t?"OK":"ERROR"),s={OK:"\u64CD\u4F5C\u5DF2\u786E\u8BA4",STALE_RUN:"\u822A\u73ED\u5DF2\u5207\u6362\uFF0C\u65E7\u6307\u4EE4\u5DF2\u5FFD\u7565",ACTION_ID_REUSED:"\u91CD\u590D\u52A8\u4F5C\u53C2\u6570\u51B2\u7A81\uFF0C\u5DF2\u62D2\u7EDD",ACTION_ID_OLD:"\u52A8\u4F5C\u5E8F\u53F7\u5DF2\u8FC7\u671F",NOT_HOST:"\u4EC5\u623F\u4E3B\u53EF\u6267\u884C\u6B64\u64CD\u4F5C",NOT_PILOT:"\u4EC5\u9A7E\u9A76\u5458\u53EF\u6267\u884C\u6B64\u64CD\u4F5C",SEAT_OCCUPIED:"\u9A7E\u9A76\u5E2D\u5DF2\u88AB\u5360\u7528",OUT_OF_REACH:"\u8DDD\u79BB\u8FC7\u8FDC\uFF0C\u8BF7\u9760\u8FD1\u518D\u8BD5",BLOCKED:"\u89C6\u7EBF\u88AB\u906E\u6321\uFF0C\u8BF7\u8C03\u6574\u7AD9\u4F4D",HANDS_FULL:"\u53CC\u624B\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u6309 Q \u653E\u4E0B\u7269\u54C1",SERVICE_NOT_OPEN:"\u5DE1\u822A\u9636\u6BB5\u624D\u5F00\u653E\u914D\u9910\u52A0\u70ED\u4E0E\u9001\u9910",SERVICE_PAUSED:"\u822A\u73ED\u6682\u505C\u4E2D\uFF0C\u914D\u9910\u540C\u6B65\u6682\u505C",SERVICE_CLOSED:"\u5DF2\u8FDB\u5165\u8FDB\u8FD1\uFF0C\u914D\u9910\u7A97\u53E3\u5DF2\u5173\u95ED",MICROWAVE_BUSY:"\u5FAE\u6CE2\u7089\u6B63\u5728\u52A0\u70ED\u4E2D\uFF0C\u8BF7\u7A0D\u5019",MICROWAVE_EMPTY:"\u5FAE\u6CE2\u7089\u5185\u76EE\u524D\u4E3A\u7A7A",ITEM_TAKEN:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70\u3001\u5165\u7089\u6216\u9001\u8FBE",WRONG_ITEM:"\u8BF7\u786E\u8BA4\u624B\u6301\u7269\u54C1\u4E0E\u76EE\u6807\u5339\u914D",NOT_HOT:"\u9910\u76D2\u5C1A\u672A\u52A0\u70ED\uFF0C\u8BF7\u5148\u653E\u5165\u5FAE\u6CE2\u7089",ALREADY_SERVED:"\u8BE5\u4E58\u5BA2\u5DF2\u6536\u5230\u70ED\u9910",MAINTENANCE_NOT_OPEN:"\u5DE1\u822A\u6216\u8FDB\u8FD1\u9636\u6BB5\u624D\u53EF\u7EF4\u4FEE",MAINTENANCE_PAUSED:"\u822A\u73ED\u6682\u505C\uFF0C\u6062\u590D\u540E\u518D\u7EF4\u4FEE",HAZARD_NOT_FOUND:"\u6545\u969C\u5C1A\u672A\u51FA\u73B0\u6216\u4E0D\u5B58\u5728",WRONG_TOOL:"\u8BF7\u5148\u62FF\u7EF4\u4FEE\u6273\u624B\uFF0C\u6216\u8BF7\u961F\u53CB\u9012\u4EA4",ALREADY_REPAIRED:"\u6F0F\u6C34\u5DF2\u4FEE\u590D\uFF0C\u4E0D\u4F1A\u91CD\u590D\u8BA1\u6570"},r=e.message||s[n];if(!r)return;let o=t?"\u2705 ":"\u26A0 ";this.showToast(`${o}${r}`,t?"ok":"err")}showToast(e,t="info"){!e||!this.el.toast||(this.el.toast.textContent=e,this.el.toast.classList.remove("hidden","ok","err"),t==="ok"?this.el.toast.classList.add("ok"):t==="err"&&this.el.toast.classList.add("err"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.el.toast?.classList.add("hidden"),3200))}update(e,t,n,s){if(!e)return;let r=this.mode==="cloud-training"||this.mode==="cloud-flight",o=!!(n&&n.type&&n.type!=="hint"&&(!r||this.isOnline)&&e.phase!=="briefing"&&e.phase!=="debrief");if(this.el.crosshair?.classList?.toggle("locked",o),this.mode==="cloud-training"){this._updateCloudTraining(e,t,n);return}if(this.mode==="cloud-flight"){this._updateCloudFlight(e,t,n);return}this._updateLocal(e,t,n,s)}_formatPauseReason(e){return{pilot_unresponsive:"\u9A7E\u9A76\u8F93\u5165\u4E2D\u65AD\uFF0C\u822A\u73ED\u5DF2\u6682\u505C\uFF1B\u56DE\u5230\u753B\u9762\u6062\u590D\u64CD\u63A7",pilot_disconnected:"\u9A7E\u9A76\u5458\u5DF2\u65AD\u7EBF\uFF0810s \u5BBD\u9650\u671F\u5185\u4FDD\u7559\u5E2D\u4F4D\uFF0C\u7B49\u5F85\u91CD\u8FDE\u6216\u63A5\u7BA1\uFF09",awaiting_pilot:"\u5DF2\u8FDB\u5165 4km \u8FDB\u8FD1\u63A5\u7BA1\u70B9\uFF0C\u9A7E\u9A76\u5E2D\u4E3A\u7A7A\uFF08\u8BF7\u5C3D\u5FEB\u5165\u5EA7\u63A5\u7BA1\uFF09",empty_cabin:"\u5168\u5458\u79BB\u7EBF\uFF0C\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C"}[e]||(e?String(e):"\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u9A7E\u9A76\u5458\u63A5\u7BA1")}_updateCloudFlight(e,t,n){let s=e.flight||{},r=e.protocol===4&&e.capabilities?.maintenance===!0&&s.maintenanceEnabled===!0;document.body?.dataset&&(document.body.dataset.maintenance=String(r)),document.getElementById("maintenance-controls")?.classList.toggle("hidden",!r),r&&this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent="\u{1F4CB} \u5171\u4EAB\u4EFB\u52A1\u677F \xB7 \u81EA\u7531\u534F\u4F5C");let o=e.protocol===3&&e.capabilities?.meals===!0&&s.serviceEnabled===!0;document.body?.dataset&&document.body.dataset.coopMeals!==String(o)&&(document.body.dataset.coopMeals=String(o)),o&&this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent="\u{1F4CB} \u5171\u4EAB\u4EFB\u52A1\u677F \xB7 \u914D\u9910\u534F\u4F5C"),document.getElementById("coop-controls")?.classList.toggle("hidden",!o);let a=e.players||[],l=e.items||[],c=a.find(y=>y.id===t),h=a.filter(y=>y.connected!==!1);if(document.body?.dataset){let y=String(!!c?.piloting);document.body.dataset.piloting!==y&&(document.body.dataset.piloting=y,this._syncHudLayoutOffsets())}e.hostId!==void 0&&e.hostId!==null?this.isHost=e.hostId===t:typeof c?.isHost=="boolean"&&(this.isHost=c.isHost);let u=this.lastLatencyMs!==null?` \xB7 ${this.lastLatencyMs}ms`:"";if(this.el.quotaText){let y=this.roomCode?`\u623F\u95F4 ${this.roomCode}`:"\u77ED\u9014\u8054\u673A V2",p=s.paused?" \xB7 \u23F8 \u6682\u505C":"";this.el.quotaText.textContent=`${y} \xB7 ${h.length} \u4EBA\u5728\u7EBF${u}${p}`}let d=Cf(e);for(let[y,p]of[[this.el.throttle,d.throttle],[this.el.vs,d.verticalSpeed],[this.el.lat,d.lateral]])y&&(y.textContent!==p.text&&(y.textContent=p.text),y.className!==p.tone&&(y.className=p.tone));if(this.el.speed&&(this.el.speed.textContent=`${Math.round(s.speedKmh||0)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(s.altitudeM||0)} m`),this.el.dist&&(this.el.dist.textContent=Number.isFinite(s.distanceRemainingKm)?`${Number(s.distanceRemainingKm).toFixed(1)} km`:"--"),this.el.hull){let y=Number.isFinite(s.hull)?Math.round(s.hull):null;this.el.hull.textContent=y!==null?`${y}%`:"--",this.el.hull.className=y===null?"":y<45?"danger":y<75?"warn":"ok"}this.el.ap&&(this.el.ap.textContent=s.autopilot?"ON":"OFF",this.el.ap.className=s.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=s.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=s.gearDown?"warn":"ok");let f=c?.held?l.find(y=>y.id===c.held):null;if(this.el.heldItem)if(!this.isOnline)this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00";else if(c?.piloting)this.el.heldItem.textContent="\u2708\uFE0F \u9A7E\u9A76\u4E2D \xB7 Space \u5239\u8F66 \xB7 \u5DE1\u822A AP \u540E [E] \u79BB\u5EA7";else if(f){let y=o&&/^meal_[12]$/.test(f.id),p=r&&f.kind==="wrench";this.el.heldItem.textContent=y?f.heated?`\u{1F525} ${f.name}\uFF08\u70ED\u9910\uFF09 \xB7 [E] \u9001\u7ED9\u672A\u670D\u52A1\u4E58\u5BA2 \xB7 [G] \u9012\u4EA4\u961F\u53CB \xB7 [Q] \u653E\u4E0B`:`\u{1F9CA} ${f.name}\uFF08\u51B7\u9910\uFF09 \xB7 [E] \u653E\u5165\u5FAE\u6CE2\u7089\u52A0\u70ED \xB7 [G] \u9012\u4EA4\u961F\u53CB \xB7 [Q] \u653E\u4E0B`:p?Vr(e,t)?.handHint||f.name:`${f.name} \xB7 [Q] \u653E\u4E0B \xB7 [G] \u9012\u4EA4`}else this.el.heldItem.textContent="\u7A7A\u624B \xB7 \u5BF9\u51C6\u76EE\u6807\u6309 [E]";if(this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let y=[];if(!this.isOnline)y.push(`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`);else if(s.paused)y.push(`\u23F8 \u822A\u73ED\u5DF2\u6682\u505C\uFF1A${this._formatPauseReason(s.pauseReason)}`);else if(e.phase==="rollout"){let p=(s.runwayPosM||0)>=(s.brakeZoneStartM||110)&&(s.runwayPosM||0)<=(s.brakeZoneEndM||773),x=Math.max(0,Math.round((s.runwayLengthM||920)-(s.runwayPosM||0)));y.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${p?"\u2705 \u7EFF\u533A\u5185":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934 ${x}m`)}else e.phase==="approach"&&y.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${s.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u653E\u4E0B!"} | \u9AD8\u5EA6 ${Math.round(s.altitudeM||0)}m | \u6A2A\u504F ${d.lateral.text} | W \u538B\u4F4E / S \u62C9\u8D77`);if(this.isOnline&&s.warning){let p={CLOSE_DOOR:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",STALL:"\u5931\u901F\uFF1A\u589E\u52A0\u6CB9\u95E8\u5E76\u63A7\u5236\u59FF\u6001",RETURN_TO_COCKPIT:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",GO_AROUND:"\u5DF2\u590D\u98DE\uFF0C\u8BF7\u91CD\u65B0\u5BF9\u6B63\u8FDB\u8FD1",close_door:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",rotate:"\u901F\u5EA6\u8DB3\u591F\uFF0C\u6309 S \u62AC\u5934\u8D77\u98DE",return_to_cockpit:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",take_over:"\u624B\u52A8\u63A5\u7BA1\u8FDB\u8FD1",gear:"\u6309 L \u653E\u4E0B\u8D77\u843D\u67B6"};y.push(`\u26A0 ${p[s.warning]||s.warning}`)}y.length>0&&e.phase!=="debrief"?(this.el.warningBanner.textContent=y.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderCloudFlightSidePanel(e,h,l,t);let m=e.phase==="debrief";if(this.el.debriefOverlay?.classList.toggle("hidden",!m),m){let y=s.report||null,p=[e.runId??"",this.isHost?"1":"0",this.isOnline?"1":"0",y?.grade??"",y?.outcome??"",y?.servedCount??""].join("|");p!==this.lastDebriefKey&&(this.lastDebriefKey=p,this._renderCloudFlightDebrief(y,s))}else this.lastDebriefKey="";this.lastPhase=e.phase}_renderCloudFlightSidePanel(e,t,n,s){let r=this.el.taskList;if(!r)return;let o=e.flight||{},a=e.microwave||{state:"idle",timer:0},l=e.passengers||[],c=o.servedCount||0,h=o.targetServeCount??0,u=e.capabilities?.meals===!0&&o.serviceEnabled===!0,d=new Map;for(let E of n)d.set(E.id,E);let f=e.players?.find(E=>E.id===o.pilotId)||null,m=Vr(e,s),p=[this.isOnline?"1":"0",e.phase||"boarding",o.doorOpen?"1":"0",o.paused?`P:${o.pauseReason||""}`:"R",o.autopilot?"AP1":"AP0",o.gearDown?"1":"0",f?String(f.id):"none",`${c}/${h}`,e.protocol===4?`${e.maintenance?.state}:${e.maintenance?.spawned}:${e.maintenance?.repaired}:${Math.ceil(e.maintenance?.cruiseSec||0)}`:"",m?.toolKey||"",`${a.state}:${Math.ceil(a.remainingSec||0)}`,e.service?.window||"",...l.map(E=>`${E.id}:${E.served?1:0}:${E.need?E.need.kind:""}`),...(e.players||[]).map(E=>`${E.id}:${E.name}:${E.connected}:${E.piloting?1:0}:${E.held||""}:${d.get(E.held)?.heated?1:0}`)].join("|");if(p===this.lastCloudFlightPanelKey)return;this.lastCloudFlightPanelKey=p,r.textContent="";let x=(E,_,b=!1)=>{let M=document.createElement("div");M.className=b?"task-item urgent":"task-item";let g=document.createElement("span");g.textContent=E;let S=document.createElement("strong");S.textContent=_,M.append(g,S),r.appendChild(M)},v=vf(e);if(x(v.left,v.right,v.urgent),o.paused&&x("\u23F8 \u822A\u73ED\u6682\u505C\u7B49\u5F85\u63A5\u7BA1",o.pauseReason==="pilot_disconnected"?"\u9A7E\u9A76\u5458\u65AD\u7EBF":[3,4].includes(e.protocol)&&o.pauseReason==="pilot_unresponsive"?"\u9A7E\u9A76\u8F93\u5165\u4E2D\u65AD":"\u9A7E\u9A76\u5E2D\u4E3A\u7A7A",!0),m)for(let E of m.rows)x(E.left,E.right,E.urgent);if(e.phase==="boarding"?(x(o.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u51C6\u5907\u8D77\u98DE",!!o.doorOpen),x("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","S \u62AC\u8F6E",!1)):e.phase==="takeoff"?x("\u{1F6EB} \u8DD1\u9053\u6ED1\u8DD1\u722C\u5347","\u8FDB\u5165\u5DE1\u822A",!1):e.phase==="approach"?x("\u{1F6EC} \u5BF9\u51C6\u8DD1\u9053\u8FDB\u8FD1",o.gearDown?"\u8D77\u843D\u67B6\u2705":"\u5FEB\u653E\u8D77\u843D\u67B6!",!o.gearDown):e.phase==="rollout"&&x("\u{1F6D1} \u6309\u4F4F Ctrl/Space \u5239\u8F66","\u505C\u5728\u7EFF\u533A",!0),u){let E=e.service?.window||"preflight",_=o.paused===!0||E==="paused";if(x("\u{1F371} \u6709\u9650\u70ED\u9910\u534F\u4F5C",`${c} / ${h}`,c<h&&E==="open"),x("\u914D\u9910\u7A97\u53E3",{preflight:"\u5DE1\u822A\u540E\u5F00\u59CB",open:"\u52A0\u70ED\u4E0E\u9001\u9910\u5F00\u653E",paused:"\u968F\u822A\u73ED\u6682\u505C",closed:"\u5DF2\u7ED3\u675F \xB7 \u51C6\u5907\u964D\u843D"}[E]||"\u7B49\u5F85\u540C\u6B65",_),a.state==="cooking"){let M=Number.isFinite(a.remainingSec)?`${Math.max(0,Math.ceil(a.remainingSec))}s`:"\u2014";x(_?"\u23F8 \u5FAE\u6CE2\u7089\u5DF2\u6682\u505C":E==="closed"?"\u52A0\u70ED\u5DF2\u505C\u6B62":"\u{1F525} \u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D",_?`\u5269\u4F59 ${M}`:`\u5269 ${M}`,_)}else a.state==="ready"&&x("\u{1F514} \u70ED\u9910\u5DF2\u51FA\u7089",e.phase==="debrief"?"\u672C\u8D9F\u5DF2\u7ED3\u675F":_?"\u6062\u590D\u540E\u53D6\u51FA":"\u7A7A\u624B [E] \u53D6\u51FA",!_);for(let M of l)M.need?x(`\u{1F37D} ${M.seatLabel||M.id} \u7B49\u70ED\u9910`,M.need.label||"\u70ED\u822A\u7A7A\u9910",E==="open"):M.served===!0&&x(`\u2705 ${M.seatLabel||M.id}`,"\u70ED\u9910\u5DF2\u9001\u8FBE")}for(let E of t){let _=E.held?d.get(E.held):null,b=_?u&&/^meal_[12]$/.test(_.id)?`${_.heated?"\u{1F525} ":"\u{1F9CA} "}${_.name}`:_.name:E.held?String(E.held):null,M=E.id===s?`${E.name} (\u4F60)`:E.name,g=E.piloting?"\u2708\uFE0F \u9A7E\u9A76\u4E2D":b?`\u624B\u6301: ${b}`:"\u7A7A\u624B";x(`\u{1F9D1}\u200D\u2708\uFE0F ${M}`,g,!1)}}_renderCloudFlightDebrief(e,t){let n=this.el.receiptBox;if(!n)return;n.textContent="";let s=document.createElement("h2");if(!e||!e.outcome){s.textContent="\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u7B49\u5F85\u6743\u5A01\u7ED3\u679C",n.appendChild(s);let r=document.createElement("div");r.className="receipt-row";let o=document.createElement("span");o.textContent="\u5C1A\u672A\u6536\u5230\u670D\u52A1\u7AEF\u5B8C\u6574\u7ED3\u7B97\u6570\u636E\uFF08\u4E0D\u9ED8\u8BA4\u5224\u5B9A\u6210\u529F\uFF09",r.appendChild(o),n.appendChild(r)}else{s.textContent=`\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u8BC4\u7EA7 ${e.grade||"--"}`,n.appendChild(s);let r=(x,v,E="")=>{let _=document.createElement("div");_.className=E==="total"?"receipt-row total":"receipt-row";let b=document.createElement("span");b.textContent=x;let M=document.createElement("span");M.textContent=v,(E==="pos"||E==="neg")&&(M.className=E),_.append(b,M),n.appendChild(_)},o={runway:"\u5B89\u5168\u505C\u7A33",overrun:"\u51B2\u51FA\u8DD1\u9053",crash:"\u5760\u673A\u8FEB\u964D",water:"\u6D77\u4E0A\u8FEB\u964D",timeout:"\u8D85\u51FA\u6709\u6548\u98DE\u884C\u65F6\u9650",missed_approach:"\u8D85\u8FC7\u590D\u98DE\u6B21\u6570\u4E0A\u9650"},a=e.outcome==="runway",c=Number.isFinite(e.elapsedSec)||Number.isFinite(t?.elapsedSec)?Math.max(0,Math.round(e.elapsedSec??t.elapsedSec)):null,h=c!==null?`${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}`:"--",u=typeof e.bellyLanding=="boolean"?e.bellyLanding?"\u672A\u653E\uFF08\u673A\u8179\u8FEB\u964D\uFF09":"\u6B63\u5E38\u653E\u4E0B":"--",d=typeof e.bellyLanding=="boolean"?e.bellyLanding?"neg":"pos":"",f=Number.isFinite(e.servedCount)?e.servedCount:Number.isFinite(t?.servedCount)?t.servedCount:null,m=Number.isFinite(e.targetServeCount)?e.targetServeCount:Number.isFinite(t?.targetServeCount)?t.targetServeCount:null,y=f!==null&&m!==null?`${f} / ${m}`:"--",p=Number.isFinite(e.hull)?Math.round(e.hull):Number.isFinite(t?.hull)?Math.round(t.hull):null;r("\u7740\u9646\u7ED3\u679C",o[e.outcome]||String(e.outcome),a?"pos":"neg"),r("\u8D77\u843D\u67B6\u72B6\u6001",u,d),e.serviceEnabled===!0&&t?.serviceEnabled===!0&&r("\u70ED\u9910\u534F\u4F5C\u5B8C\u6210",y,f>=m?"pos":""),e.maintenanceEnabled===!0&&t?.maintenanceEnabled===!0&&r("\u5DE5\u5177\u7EF4\u4FEE\u5B8C\u6210",`${e.hazardsFixed} / ${e.plannedHazards}`,e.hazardsFixed===e.plannedHazards?"pos":""),Number.isFinite(e.runwayPosM)&&r("\u505C\u7A33\u4F4D\u7F6E",`${Math.round(e.runwayPosM)} m`),r("\u5269\u4F59\u8239\u4F53\u8010\u4E45",p!==null?`${p}%`:"--"),r("\u672C\u8D9F\u6709\u6548\u7528\u65F6",h,"total")}this.el.continueBtn&&(this.isOnline?this.isHost?(this.el.continueBtn.disabled=!1,this.el.continueBtn.textContent="\u{1F504} \u518D\u6765\u4E00\u8D9F (\u8FD4\u56DE\u767B\u673A)"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u23F3 \u7B49\u5F85\u623F\u4E3B\u518D\u5F00\u4E00\u8D9F"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u26A0 \u5DF2\u65AD\u5F00\u8FDE\u63A5\uFF08\u8BF7\u5148\u91CD\u8FDE\uFF09"))}_updateCloudTraining(e,t,n){let s=e.players||[],r=e.items||[],o=s.find(c=>c.id===t),a=s.filter(c=>c.connected!==!1);this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.trOnline&&(this.el.trOnline.textContent=`${a.length} \u4EBA`,this.el.trOnline.className=a.length>=2?"ok":"warn"),this.el.trTransfers&&(this.el.trTransfers.textContent=String(e.transfers||0)),this.el.quotaText&&(this.el.quotaText.textContent=this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231");let l=o?.held?r.find(c=>c.id===o.held):null;this.el.heldItem&&(this.isOnline?l?this.el.heldItem.textContent=`${l.name}  \xB7  [Q / \u53F3\u952E] \u653E\u4E0B  \xB7  \u9762\u5411\u7A7A\u624B\u961F\u53CB\u6309 [G] \u9012\u4EA4`:this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\u6309 [E] \u62FF\u53D6\uFF09":this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u79BB\u7EBF\u72B6\u6001\u4E0B\u65E0\u6CD5\u62FF\u53D6\u6216\u9012\u4EA4\uFF09"),this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.debriefOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner&&(this.isOnline?this.el.warningBanner.classList.add("hidden"):(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))),this._renderTrainingSidePanel(a,r,t)}_renderTrainingSidePanel(e,t,n){let s=this.el.taskList;if(!s)return;let r=new Map;for(let c of t)r.set(c.id,c.name);let o=[this.isOnline?"1":"0",String(n??"")];for(let c of e){let h=c.held?r.get(c.held)||String(c.held):"";o.push(`${c.id}:${c.name}:${c.held||""}:${h}`)}let a=o.join("|");if(a===this.lastTrainingPanelKey)return;this.lastTrainingPanelKey=a,s.textContent="";let l=(c,h,u=!1)=>{let d=document.createElement("div");d.className=u?"task-item urgent":"task-item";let f=document.createElement("span");f.textContent=c;let m=document.createElement("strong");m.textContent=h,d.append(f,m),s.appendChild(d)};for(let c of e){let h=c.held?r.get(c.held)||String(c.held):null,u=c.id===n?`${c.name} (\u4F60)`:c.name;l(`\u{1F9D1}\u200D\u2708\uFE0F ${u}`,h?`\u624B\u6301: ${h}`:"\u7A7A\u624B",!1)}e.length===0&&l("\u7B49\u5F85\u673A\u7EC4\u52A0\u5165\u2026","0 \u4EBA",!this.isOnline),l("\u62FF\u53D6\u8DDD\u79BB/\u671D\u5411","\u22641.85m \u4E14\u6B63\u5BF9",!1),l("\u9012\u4EA4\u8DDD\u79BB/\u671D\u5411","\u22641.70m \u4E14\u961F\u53CB\u7A7A\u624B",!1)}_updateLocal(e,t,n,s){let r=e.flight,o=e.players.find(h=>h.id===t);this.el.quotaText&&(this.el.quotaText.textContent=`Day ${e.day} \xB7 \u7B2C ${Math.max(1,e.cycleFlight)}/3 \u8D9F \xB7 \u8D44\u91D1 $${e.bankCash} / \u914D\u989D $${e.quota}`),this.el.speed&&(this.el.speed.textContent=`${Math.round(r.speedKmh)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(r.altitudeM)} m`),this.el.dist&&(this.el.dist.textContent=`${r.distanceRemainingKm.toFixed(1)} km`),this.el.hull&&(this.el.hull.textContent=`${Math.round(r.hull)}%`,this.el.hull.className=r.hull<45?"danger":r.hull<75?"warn":"ok"),this.el.fuel&&(this.el.fuel.textContent=`${Math.round(r.fuel)}%`,this.el.fuel.className=r.fuel<20?"danger":r.fuel<45?"warn":""),this.el.ap&&(this.el.ap.textContent=r.autopilot?"ON":"OFF",this.el.ap.className=r.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=r.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=r.gearDown?"warn":"ok");let a=o?.held?e.items.find(h=>h.id===o.held):null;if(this.el.heldItem&&(this.el.heldItem.textContent=a?`${a.name}  \xB7  [Q / \u53F3\u952E\u77ED\u6309] \u653E\u4E0B  \xB7  [\u53F3\u952E\u957F\u6309] \u629B\u51FA`:"\u53CC\u624B\u7A7A\u7A7A\uFF08\u6309 [E] \u62FE\u53D6 \xB7 \u6309 [R] \u6247\u5DF4\u638C\uFF09"),this.el.throwBar&&this.el.throwFill&&(s>.02?(this.el.throwBar.classList.remove("hidden"),this.el.throwFill.style.width=`${Math.round(s*100)}%`):this.el.throwBar.classList.add("hidden")),this.el.prompt&&(n&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let h=[];if(e.phase==="rollout"){let u=r.runwayPosM>=r.brakeZoneStartM&&r.runwayPosM<=r.brakeZoneEndM,d=Math.max(0,Math.round(r.runwayLengthM-r.runwayPosM));h.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${u?"\u2705 \u5DF2\u8FDB\u5165\u7EFF\u8272\u505C\u673A\u533A":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934\u62A4\u680F ${d}m | \u901F\u5EA6 ${Math.round(r.speedKmh)} km/h`)}else e.phase==="approach"&&h.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${r.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u6309L\u653E\u4E0B!"} | \u895F\u7FFC:${r.flapsDown?"\u2705\u5DF2\u653E":"\u274C\u6309F\u5C55\u5F00"} | \u9AD8\u5EA6 ${Math.round(r.altitudeM)}m | \u504F\u822A ${r.headingOffsetKm.toFixed(1)}km`);r.warning&&h.push(`\u26A0 ${r.warning}`),r.doorOpen&&(e.phase==="takeoff"||e.phase==="cruise"||e.phase==="approach")&&h.push("\u540E\u8231\u95E8\u655E\u5F00\uFF01"),r.roofHatchOpen&&!r.roofHatchTorn&&r.altitudeM>60&&r.speedKmh>270&&h.push(`\u673A\u9876\u8231\u76D6\u5373\u5C06\u88AB\u5439\u98DE (${(3-r.roofHatchOpenSec).toFixed(1)}s)`),r.skyHazard&&h.push(`${r.skyHazard.kind==="BIRDS"?"BIRDS AHEAD":"\u70ED\u6C14\u7403\u78B0\u649E\u9884\u8B66"} ${r.skyHazard.timer.toFixed(1)}s`),h.length>0&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.warningBanner.textContent=h.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderTasks(e);let l=e.phase==="briefing",c=e.phase==="debrief";this.el.briefingOverlay?.classList.toggle("hidden",!l),this.el.debriefOverlay?.classList.toggle("hidden",!c),l&&this._renderRouteBoard(e),c&&this.lastPhase!=="debrief"&&r.report&&this._renderDebriefReceipt(r.report),this.lastPhase=e.phase}_renderTasks(e){let t=this.el.taskList;if(!t)return;t.textContent="";let n=(s,r,o=!1)=>{let a=document.createElement("div");a.className=o?"task-item urgent":"task-item";let l=document.createElement("span");l.textContent=s;let c=document.createElement("strong");c.textContent=r,a.append(l,c),t.appendChild(a)};e.phase==="boarding"&&(n(e.flight.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u5FC5\u5907",e.flight.doorOpen),n("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","220km/h S\u62AC\u8F6E",!1));for(let s of e.hazards||[])n(`\u{1F525} ${s.label}`,s.zone==="roof"?"\u4E0A\u673A\u9876!":s.toolLabel,!0);e.microwave?.state==="ready"&&n("\u{1F371} \u5FAE\u6CE2\u7089\u70ED\u9910\u51FA\u7089","\u5FEB\u53D6\u51FA\u9632\u8D77\u706B!",!0);for(let s of e.passengers||[])s.lost||(s.stolenCash>0?n(`\u{1F4B0} ${s.seatLabel} \u5077\u94B1 $${s.stolenCash}`,"\u6309 R \u6247\u5DF4\u638C",!0):s.need?n(`${s.need.icon} ${s.seatLabel} ${s.need.label}`,`${Math.ceil(s.need.timer)}s`,s.need.timer<12):!s.buckled&&!s.taped&&e.flight.turbulence>.25&&n(`\u{1F513} ${s.seatLabel} \u6CA1\u7CFB\u5B89\u5168\u5E26`,"\u5FEB\u6263\u7D27",!0));t.children.length===0&&n("\u2728 \u5BA2\u8231\u6682\u65F6\u592A\u5E73","\u76EF\u7D27\u822A\u7EBF",!1)}_renderRouteBoard(e){if(!this.el.routeGrid||!this.el.briefingSub)return;let t=`${e.day}_${e.cycleFlight}_${e.currentAirport}`;if(this.lastRouteKey!==t){this.lastRouteKey=t,this.el.briefingSub.textContent=`\u5F53\u524D\u505C\u9760\uFF1A${e.currentAirport}  |  \u672C\u5468\u671F\u914D\u989D\uFF1A$${e.bankCash} / $${e.quota}\uFF08\u5269\u4F59 ${3-e.cycleFlight} \u8D9F\uFF09`,this.el.routeGrid.textContent="";for(let n of e.routeChoices||[]){let s=document.createElement("div");s.className="route-card";let r=document.createElement("h3");r.textContent=n.name;let o=document.createElement("div");o.className="mult",o.textContent=`\u7968\u4EF7\u500D\u7387 x${n.baseMultiplier.toFixed(2)}`;let a=document.createElement("div");a.className="danger-row",a.textContent=`\u5371\u9669\u7B49\u7EA7\uFF1A${"\u2620\uFE0F".repeat(n.danger)}  \xB7  ${n.weatherLabel}`;let l=document.createElement("div");l.className="meta",l.textContent=`\u822A\u7A0B ${n.distanceKm} km \xB7 \u4E58\u5BA2 ${n.passengers} \u4EBA \xB7 \u9884\u4ED8\u8D27\u8FD0 +$${n.upfrontFreight} \xB7 ${n.runwayNote}`;let c=document.createElement("button");c.className="primary-btn",c.type="button",c.textContent="\u7B7E\u6D3E\u8D77\u98DE \u2197",c.addEventListener("click",()=>{let h=!!this.el.aiToggle?.checked;this.cb.onSelectRoute?.(n.id,h)}),s.append(r,o,a,l,c),this.el.routeGrid.appendChild(s)}}}_renderDebriefReceipt(e){let t=this.el.receiptBox;if(!t)return;t.textContent="";let n=document.createElement("h2");n.textContent=`TRASH JETS \u7ED3\u7B97\u5C0F\u7968 \xB7 ${e.grade}`,t.appendChild(n);let s=(r,o,a="")=>{let l=document.createElement("div");l.className=a==="total"?"receipt-row total":"receipt-row";let c=document.createElement("span");c.textContent=r;let h=document.createElement("span");h.textContent=o,(a==="pos"||a==="neg")&&(h.className=a),l.append(c,h),t.appendChild(l)};s("\u9884\u4ED8\u8D27\u8FD0 (\u5760\u673A\u4E0D\u9000!)",`+$${e.upfrontFreight}`,"pos"),s("\u9001\u8FBE\u8D27\u8FD0\u5C3E\u6B3E",`+$${e.deliveryFreightPaid}`,"pos"),s("\u4E58\u5BA2\u7968\u4EF7\u6536\u5165",`+$${e.faresEarned}`,"pos"),s("\u5BA2\u8231\u670D\u52A1\u4E0E\u7EF4\u4FEE\u5C0F\u8D39",`+$${e.serviceEarned}`,"pos"),s("\u7740\u9646\u8BC4\u7EA7\u5956\u91D1",`+$${e.landingBonus}`,"pos"),s(`\u8239\u4F53\u7EF4\u4FEE (${e.hullDamagePct}% \u635F\u4F24)`,`-$${e.repairCost}`,"neg"),s("\u71C3\u6CB9\u8865\u7ED9\u8D39",`-$${e.fuelCost}`,"neg"),e.fines>0&&s("\u504F\u822A\u7A7A\u7BA1\u7F5A\u6B3E",`-$${e.fines}`,"neg"),e.lawsuits>0&&s(`\u4E58\u5BA2\u5438\u51FA\u8BC9\u8BBC\u8D39 (${e.lostPassengers}\u4EBA)`,`-$${e.lawsuits}`,"neg"),e.netSteal>0&&s("\u9B3C\u795F\u4E58\u5BA2\u672A\u8FFD\u56DE\u5931\u7A83",`-$${e.netSteal}`,"neg"),e.wreckFee>0&&s("\u5760\u673A\u6B8B\u9AB8\u4E0E\u8D54\u507F\u8D39",`-$${e.wreckFee}`,"neg"),e.waterRescue>0&&s("\u6D77\u4E0A\u8FEB\u964D\u6551\u63F4\u8D39",`-$${e.waterRescue}`,"neg"),s("\u672C\u8D9F\u51C0\u6536\u76CA",`${e.netFlightProfit>=0?"+":"-"}$${Math.abs(e.netFlightProfit)}`,"total"),s(`\u516C\u53F8\u8D26\u6237 / \u5468\u671F\u914D\u989D (${e.cycleFlight}/${e.flightsPerCycle})`,`$${e.bankCash} / $${e.quota}`,"total"),this.el.continueBtn&&(e.cycleEnded?this.el.continueBtn.textContent=e.quotaMet?"\u{1F389} \u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F \u2197":"\u{1F4B8} \u672A\u8FBE\u914D\u989D\u7834\u4EA7\uFF01\u91CD\u56DE Day 1 \u21BB":this.el.continueBtn.textContent="\u524D\u5F80\u4E0B\u4E00\u8D9F\u822A\u7EBF\u7B7E\u6D3E \u2197")}};function Fs(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s);return r<=t&&(r<.2||(-Math.sin(i.yaw)*n-Math.cos(i.yaw)*s)/r>=.25)}function bl(i,e,t=[]){let n=[i.x,1.56,i.z],s=[e.x-i.x,e.y-1.56,e.z-i.z];for(let r of t){let o=[[r.x-r.width/2,r.x+r.width/2],[0,r.height??(r.z<-6?1.15:1.1)],[r.z-r.depth/2,r.z+r.depth/2]],a=0,l=1;for(let c=0;c<3;c++)if(Math.abs(s[c])<1e-9)(n[c]<o[c][0]||n[c]>o[c][1])&&(l=-1);else{let h=o[c].map(u=>(u-n[c])/s[c]).sort((u,d)=>u-d);a=Math.max(a,h[0]),l=Math.min(l,h[1])}if(a<=l&&l>.02&&a<.98)return!1}return!0}function gh(i,e){let t=i?.players.find(a=>a.id===e);if(!t?.held||t.piloting||i.phase==="debrief")return null;let n=i.players.filter(a=>a.id!==e&&a.connected&&!a.held&&!a.piloting&&Fs(t,a,1.7)).sort((a,l)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(l.x-t.x,l.z-t.z))[0];if(!n)return null;let s=i.items?.find(a=>a.id===t.held)||null;if(i.protocol===3&&i.capabilities?.meals===!0&&i.flight?.serviceEnabled===!0&&s&&(a=>/^meal_\d+$/.test(a||""))(s.id)){let a=s.heated?"\u{1F525} ":"\u{1F9CA} ";return{type:"give",target:n.id,label:`\u6309 [G] \u9012\u4EA4 ${a}${s.name} \u7ED9 ${n.name}`}}return{type:"give",target:n.id,label:`\u6309 [G] \u9012\u7ED9 ${n.name}`}}function Pf(i,e,t,n){let s=i?.players.find(f=>f.id===e),r=i?.flight;if(!s||!t||i.phase==="debrief")return null;let o=f=>i.capabilities.actions.includes(f);if(s.piloting){let f=n?.getCenterAimedCockpitButton(i,e);return f&&o(f.type)?f:i.phase==="boarding"&&r.speedKmh<1||i.phase==="cruise"&&r.autopilot?{type:"leave_cockpit",label:"\u6309 [E] \u79BB\u5F00\u9A7E\u9A76\u5E2D"}:{type:"hint",label:"Shift \u52A0\u6CB9\u95E8 \xB7 W \u538B\u4F4E / S \u62C9\u8D77 \xB7 P \u81EA\u52A8\u9A7E\u9A76 \xB7 L \u8D77\u843D\u67B6"}}let a=[],l=i.protocol===3&&i.capabilities.meals===!0&&r.serviceEnabled===!0,c=f=>/^meal_[12]$/.test(f||""),h=s.held&&i.items.find(f=>f.id===s.held)||null;if(i.protocol===4&&i.capabilities.maintenance===!0&&!r.paused&&["cruise","approach"].includes(i.phase)&&o("repair_hazard"))for(let f of i.hazards||[])Fs(s,f,f.reach)&&bl(s,f,t.colliders)&&a.push({...f,type:"repair_hazard",hazardId:f.id,radius:.35});if(l&&!r.paused){let f=t.stations.microwave;if(f&&o("microwave")&&Fs(s,f,f.reach)&&bl(s,f,t.colliders)&&a.push({...f,type:"microwave",radius:.28}),i.service?.window==="open"&&s.held)for(let m of i.passengers)!m.served&&o("serve_passenger")&&Fs(s,m,m.reach)&&bl(s,m,t.colliders)&&a.push({...m,type:"serve_passenger",targetId:m.id,radius:.3})}for(let[f,m]of[["pilotSeat","enter_cockpit"],["cabinDoor","toggle_door"]]){let y=t.stations[f];!y||!o(m)||m==="enter_cockpit"&&(s.held||r.pilotId!==null)||m==="toggle_door"&&i.phase!=="boarding"||Fs(s,y,y.reach)&&bl(s,y,t.colliders)&&a.push({...y,type:m,radius:.3})}if(!s.held)for(let f of i.items)f.owner===null&&(!l||f.location==="world")&&Fs(s,f,1.85)&&a.push({...f,y:f.y+.08,type:"grab",item:f.id,radius:.21});let u=Xr({x:s.x,y:1.56,z:s.z},Wr(s.yaw,s.pitch),a,{maxReach:2.65,maxAngleRad:.24});if(!u)return gh(i,e);if(u.type==="repair_hazard")return{type:"repair_hazard",hazardId:u.hazardId,label:h?.id==="wrench"?"\u6309 [E] \u7528\u6273\u624B\u4FEE\u590D\u5BA2\u8231\u6F0F\u6C34":"\u5BA2\u8231\u6F0F\u6C34 \xB7 \u5148\u62FF\u7EF4\u4FEE\u6273\u624B\uFF0C\u518D\u6309 [E]"};if(u.type==="microwave"){let f=i.microwave||{state:"idle",remainingSec:0},m=i.service?.window||"preflight",y=!!(h&&c(h.id)),p="\u6309 [E] \u5C06\u51B7\u9910\u653E\u5165\u5FAE\u6CE2\u7089";if(f.state==="ready")p=s.held?"\u9700\u7A7A\u624B\u6309 [E] \u53D6\u51FA\u70ED\u9910\uFF08\u5148\u6309 Q \u653E\u4E0B\uFF09":"\u6309 [E] \u53D6\u51FA\u70ED\u9910";else if(f.state==="cooking"){let x=Number.isFinite(f.remainingSec)?Math.max(0,Math.ceil(f.remainingSec)):null;p=x!==null?`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\uFF08\u670D\u52A1\u5668\u5269\u4F59 ${x}s\uFF09`:"\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D"}else m==="preflight"?p="\u914D\u9910\u5FAE\u6CE2\u7089\uFF08\u5DE1\u822A\u540E\u5F00\u653E\u52A0\u70ED\uFF09":m==="closed"?p="\u914D\u9910\u7A97\u53E3\u5DF2\u7ED3\u675F\uFF08\u51C6\u5907\u964D\u843D\uFF09":y&&!h.heated?p="\u6309 [E] \u653E\u5165\u5FAE\u6CE2\u7089\u52A0\u70ED\uFF0810s\uFF09":y&&h.heated?p="\u70ED\u9910\u5DF2\u5C31\u7EEA\uFF0C\u8BF7\u9001\u7ED9\u7B49\u5F85\u70ED\u9910\u7684\u4E58\u5BA2":p="\u9700\u624B\u6301\u51B7\u9910\u6309 [E] \u52A0\u70ED";return{type:"microwave",label:p}}if(u.type==="serve_passenger"){let f=!!(h&&c(h.id)),m=h?.heated?`\u6309 [E] \u9001\u70ED\u9910\u7ED9 ${u.seatLabel}`:f?`${u.seatLabel} \u9700\u8981\u70ED\u9910\uFF08\u8BF7\u5148\u52A0\u70ED\uFF09`:`${u.seatLabel} \u9700\u8981\u70ED\u822A\u7A7A\u9910`;return{type:"serve_passenger",targetId:u.targetId,label:m}}if(u.type==="grab"){let f=l&&c(u.item)?u.heated?"\u{1F525} ":"\u{1F9CA} ":"";return{type:"grab",item:u.item,label:`\u6309 [E] \u62FF\u8D77 ${f}${u.name}`}}let d=u.type==="grab"?`\u6309 [E] \u62FF\u8D77 ${u.name}`:u.type==="enter_cockpit"?"\u6309 [E] \u8FDB\u5165\u9A7E\u9A76\u5E2D":`\u6309 [E] ${r.doorOpen?"\u5173\u95ED":"\u6253\u5F00"}\u540E\u767B\u673A\u95E8`;return{type:u.type,...u.type==="grab"?{item:u.item}:{},label:d}}var Lf={assets:"\u6B63\u5728\u52A0\u8F7D 3D \u8D44\u6E90\u2026",config:"\u6B63\u5728\u51C6\u5907\u673A\u8231\u914D\u7F6E\u2026",ticket:"\u6B63\u5728\u9A8C\u8BC1\u767B\u673A\u8D44\u683C\u2026",socket:"\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",handshake:"\u6B63\u5728\u540C\u6B65\u540C\u8231\u673A\u7EC4\u2026",scene:"\u6B63\u5728\u5E03\u7F6E 3D \u673A\u8231\u2026",frame:"\u6B63\u5728\u7ED8\u5236\u7B2C\u4E00\u5E27\u2026",ready:"\u673A\u8231\u5DF2\u51C6\u5907\u597D\uFF0C\u53EF\u4EE5\u8FDB\u5165\u3002",failed:"\u51C6\u5907\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4\u3002"};function Wi(i){let e=document.getElementById("cloud-startup");!e||!Lf[i]||["ready","failed"].includes(e.dataset.stage)||(e.dataset.stage=i,e.textContent=Lf[i],performance.mark(`cabin:startup:${i}`),window.dispatchEvent(new CustomEvent("cabin:startup",{detail:{stage:i,at:Math.round(performance.now())}})))}function xh(i){Wi("failed");let e=document.getElementById("cloud-enter");e&&(e.disabled=!0);let t=document.getElementById("cloud-error-message");t&&(t.textContent=i),document.getElementById("cloud-entry")?.classList.add("hidden"),document.getElementById("cloud-error")?.classList.remove("hidden")}async function Sy(){let i=document.getElementById("cabin-config"),e=!!i,t=e?JSON.parse(i.textContent):null;e&&Wi("config");let n=e&&[2,3,4].includes(t.protocol),s=e?n?"cloud-flight":"cloud-training":"local",r=await Ih();e&&Rl(r,t.layout);let o=document.getElementById("scene");o.tabIndex=0;let a=new _l,l=e?new eo(t,r):new Jr(r,"\u673A\u957F \xB7 \u4F60"),c=null,h=null,u=t?.self??1,d=!e,f=!e,m=!0,y=!0,p=performance.now(),x=0,v=p,E=0,_=0,b="",M=document.getElementById("cloud-entry"),g=document.getElementById("cloud-enter"),S=document.getElementById("cloud-error"),C=document.getElementById("cloud-error-message"),A=new Ml({onSelectRoute:(k,ie)=>{a.unlock(),X({type:"start_route",routeId:k,aiCrewEnabled:ie})},onRestartFlight:()=>X({type:"restart_flight"}),onContinueDebrief:()=>X({type:"continue_debrief"}),onMuteToggle:k=>a.setMuted(k)});A.setMode(s,{roomCode:t?.code,isHost:t?.hostId===u,layout:t?.layout});let L=()=>n?l.canSendInput()?Pf(l.getRenderState(0,I),u,l.layout,c):null:l.getInteractionHint(I),O=()=>{let k=L();k&&k.type!=="hint"&&(!n||k.type!=="give")?X(k):e&&A.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\uFF0C\u518D\u6309 E\uFF1B\u9012\u4EA4\u65F6\u8BF7\u9762\u5411\u7A7A\u624B\u961F\u53CB")},I=new xl(o,{onUserGesture:()=>a.unlock(),onInteract:O,onPrimaryUse:()=>{let k=h?.players.find(se=>se.id===u),ie=h?.items.find(se=>se.id===k?.held);!e&&["cork_blaster","megaphone"].includes(ie?.kind)?X({type:"use_tool"}):O()},onGive:()=>{let k=n?gh(l.getRenderState(0,I),u):L();k?.type==="give"?X(k):A.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u4E00\u540D\u7A7A\u624B\u961F\u53CB\uFF0C\u518D\u6309 G")},onDrop:()=>X({type:"drop"}),onSlap:()=>{e||(c?.triggerSlapAnim(),X({type:"slap"}))},onThrow:k=>{e||X({type:"throw",charge:k})},onAutopilot:()=>{(!e||n)&&X({type:"toggle_autopilot"})},onGear:()=>{(!e||n)&&X({type:"toggle_gear"})},onFlapsOrHatch:()=>{if(e)return;let k=h?.players.find(ie=>ie.id===u);X({type:k?.piloting?"toggle_flaps":"close_roof_hatch"})},onBroadcast:()=>{e||X({type:"pa_announce"})},onToggleHelp:()=>A.toggleHelp()});I.setMode(s);let B=()=>I.setEnabled(d&&f&&h&&!["briefing","debrief"].includes(h.phase));function H(){if(e&&!l.canSendInput())return;let k=h?.players.find(Be=>Be.id===u),ie=I.sampleInput(!!k?.piloting);(!I.enabled||document.hidden)&&(I.resetAxes(),Object.assign(ie,{forward:0,strafe:0,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBrake:!1}));let se=l.sendInput(ie);e&&!se&&I.seq--}function X(k){if(!d||!f)return;e&&H();let ie=l.sendAction(k);e&&!ie&&A.showToast("\u6682\u65F6\u65E0\u6CD5\u64CD\u4F5C\uFF0C\u8BF7\u7B49\u5F85\u540C\u6B65\u6216\u91CD\u65B0\u8FDE\u63A5"),e||c?.triggerUseAnim()}l.onStatus(k=>{e&&k.startupStage&&Wi(k.startupStage),d=!!k.connected,A.setNetStatus(k),B(),e&&!d&&(g&&(g.disabled=!0),f&&C&&(C.textContent=k.label,S?.classList.remove("hidden"),document.getElementById("cloud-retry")?.classList.toggle("hidden",!!k.terminal)))}),l.onResult(k=>{A.showActionResult(k),e&&k.ok&&(c?.triggerUseAnim(),["toggle_gear","toggle_autopilot"].includes(k.actionType)&&c?.pressCockpitButtonVisual(k.actionType),(!n||["grab","give","drop"].includes(k.actionType))&&a.play("pickup"))}),l.onState(k=>{e&&I.setActionPermissions(k.capabilities?.actions||["grab","drop","give"]);let ie=h;if(n&&ie&&(k.runId!==ie.runId||k.players.find(se=>se.id===u)?.piloting!==ie.players.find(se=>se.id===u)?.piloting)){I.resetAxes();let se=k.players.find(Be=>Be.id===u);I.yaw=se?.yaw??0,I.pitch=se?.pitch??-.04}h=k,B(),n&&(A.update(k,u,L(),0),A.updateMinimap(k,u),A.updateRouteProgress(k));for(let se of k.events||[])c?.handleEvents([se]),se.sound&&a.play(se.sound),se.toast&&A.showToast(se.toast)}),document.getElementById("cloud-retry")?.addEventListener("click",()=>location.reload()),g?.addEventListener("click",()=>{!d||!c||(f=!0,M.classList.add("hidden"),a.unlock(),B(),o.focus(),o.requestPointerLock?.()?.catch?.(()=>{}))}),window.addEventListener("pagehide",()=>{m=!1,l.disconnect(),I.dispose(),A.dispose(),a.dispose?.()},{once:!0}),window.addEventListener("pageshow",k=>{k.persisted&&location.reload()});let z;try{z=await l.connect()}catch(k){throw C&&(C.textContent=k.message),M?.classList.add("hidden"),S?.classList.remove("hidden"),k}u=z.selfId;let ee=h?.players.find(k=>k.id===u);e&&(Rl(r,z.layout),I.seq=ee?.ack??0,I.yaw=ee?.yaw??0,I.pitch=ee?.pitch??-.05),e&&(Wi("scene"),await new Promise(k=>setTimeout(k,0)));try{c=new gl(o,r),e&&c.setCockpitButtonWhitelist(n?["toggle_gear","toggle_autopilot"]:[])}catch(k){throw l.disconnect(),k}e&&Wi("frame"),B();function Y(k){if(!m)return;E++,k-v>=1e3&&(_=Math.round(E*1e3/(k-v)),E=0,v=k);let ie=Math.min(.05,(k-p)/1e3);if(p=k,h){x+=ie,x>=.05&&(x%=.05,H());let se=e?l.getRenderState(ie,I):h,Be=se.players.find(Re=>Re.id===u);a.updateAmbience({throttle:se.flight.throttle,turbulence:se.flight.turbulence,onRoof:Be?.zone==="roof",doorOpen:se.flight.doorOpen,airborne:["cruise","approach"].includes(se.phase)});let K=e?0:I.getThrowCharge(),pe=L();A.update(se,u,pe,K);let Se=se.players.filter(Re=>Re.connected).length,Fe=document.getElementById("cloud-summary"),de=`${Se} / 6 \u4EBA\u5728\u7EBF \xB7 ${se.transfers} \u6B21\u6210\u529F\u9012\u4EA4 \xB7 ${_||"\u2014"} FPS`;Fe&&de!==b&&(Fe.textContent=de,b=de);try{c.render(se,u,K,ie,pe?.type==="grab"?pe.item:null)}catch(Re){if(!y||!e)throw Re;m=!1,l.disconnect(),xh("3D \u753B\u9762\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u652F\u6301 WebGL \u7684\u6D4F\u89C8\u5668\u3002");return}y&&(y=!1,e&&d&&(Wi("ready"),g&&(g.disabled=!1,g.textContent="\u8FDB\u5165 3D \u673A\u8231")))}requestAnimationFrame(Y)}requestAnimationFrame(Y)}Sy().catch(i=>{console.error("\u673A\u8231\u542F\u52A8\u5931\u8D25:",i.message);let e=document.getElementById("net-status");e&&(e.textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${i.message}`),xh(i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
