var Gn={step:.05,width:3.8,length:15,height:2.65,radius:.23,speed:2.55,roofSpeed:2.05,crouchSpeed:1.25,reach:2.1,giveReach:1.95,slapReach:2.05,seatRows:[-3.7,-1.8,.1,2],seatCols:[-1.48,-.91,.91,1.48],seatCollider:{width:.55,depth:.86},counters:[{id:"counter_left",x:-1.32,z:4.7,width:.86,depth:1.85,height:.92},{id:"counter_right",x:1.32,z:4.7,width:.86,depth:1.85,height:.92}],bulkheadWalls:[{id:"bulkhead_left",x:-1.21,z:-5.35,width:1.38,depth:.24},{id:"bulkhead_right",x:1.21,z:-5.35,width:1.38,depth:.24}],cockpitConsole:{id:"cockpit_console",x:0,z:-6.95,width:3.4,depth:.65},spawns:[[-.32,5.85],[.32,5.85],[-.32,6.45],[.32,6.45],[-.32,5.15],[.32,5.15]],roofBounds:{fuselage:{minX:-1.35,maxX:1.35,minZ:-5.6,maxZ:6.8},wings:{minX:-5.5,maxX:5.5,minZ:-2.15,maxZ:.75},y:2.74},stations:{pilotSeat:{id:"pilot_seat",name:"\u9A7E\u9A76\u4F4D",x:-.42,y:.95,z:-6.15,reach:1.95},cabinDoor:{id:"cabin_door",name:"\u767B\u673A\u8231\u95E8",x:-1.72,y:1.15,z:6.1,reach:2.05},roofHatch:{id:"roof_hatch",name:"\u673A\u9876\u68C0\u4FEE\u68AF",x:0,y:1.65,z:6.65,reach:2.15},microwave:{id:"microwave",name:"\u914D\u9910\u5FAE\u6CE2\u7089",x:1.28,y:1.22,z:5.32,reach:1.95},fuseBox:{id:"fuse_box",name:"\u673A\u5C3E\u914D\u7535\u7BB1",x:-1.68,y:1.32,z:6.72,reach:2.05},register:{id:"register",name:"\u7968\u52A1\u6536\u94F6\u53F0",x:1.26,y:1,z:3.92,reach:1.9}},crewPalette:[{name:"\u673A\u957F\u84DD",coat:"#2563eb",accent:"#facc15",hat:"captain"},{name:"\u4E58\u52A1\u7EA2",coat:"#e11d48",accent:"#fde047",hat:"beret"},{name:"\u7A7A\u7BA1\u7EFF",coat:"#059669",accent:"#fef08a",hat:"headset"},{name:"\u673A\u52A1\u6A59",coat:"#ea580c",accent:"#ffffff",hat:"cap"},{name:"\u7D2B\u7F57\u5170",coat:"#7c3aed",accent:"#f9a8d4",hat:"beret"},{name:"\u6D77\u6E7E\u9752",coat:"#0891b2",accent:"#bef264",hat:"cap"}]};var El={flightsPerCycle:3,quotas:[1500,3800,6250,9500],startAirport:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",airports:[{id:"flatville",name:"\u5E73\u5730\u56FD\u9645\u673A\u573A (Flatville Intl)",shortName:"Flatville",runwayNote:"\u8D85\u957F\u5E73\u5766\u519C\u7530\u8DD1\u9053 (920m)",skyTheme:"sunny",baseMultiplier:2.55,danger:1,distanceKm:24,runwayLengthM:920,mountainHeightM:0,turbulenceStrength:.42,hazardRate:.6,weatherLabel:"\u6674\u6717\u5FAE\u98CE",passengers:6,upfrontFreight:240,deliveryFreight:240},{id:"yeehaw",name:"\u725B\u4ED4\u8349\u539F\u673A\u573A (Yeehaw Intl)",shortName:"Yeehaw",runwayNote:"\u5F00\u9614\u5927\u8349\u539F\u5BBD\u8DD1\u9053 (860m)",skyTheme:"sunset",baseMultiplier:3.1,danger:2,distanceKm:29,runwayLengthM:860,mountainHeightM:700,turbulenceStrength:.58,hazardRate:.8,weatherLabel:"\u9635\u98CE\u6A2A\u6D41",passengers:7,upfrontFreight:310,deliveryFreight:310},{id:"dusty_gulch",name:"\u98CE\u6C99\u5CE1\u8C37 (Dusty Gulch)",shortName:"Dusty Gulch",runwayNote:"\u5E72\u71E5\u7EA2\u5CA9\u5CE1\u8C37\u8DD1\u9053 (800m)",skyTheme:"sunset",baseMultiplier:3.35,danger:2,distanceKm:31,runwayLengthM:800,mountainHeightM:1100,turbulenceStrength:.72,hazardRate:.9,weatherLabel:"\u6C99\u5C18\u6C14\u7A74",passengers:7,upfrontFreight:340,deliveryFreight:340},{id:"coconut_strip",name:"\u6930\u6797\u6CE5\u571F\u8DD1\u9053 (Coconut Strip)",shortName:"Coconut",runwayNote:"\u70ED\u5E26\u7FA4\u5C71\u73AF\u7ED5\u77ED\u6CE5\u9053 (740m)",skyTheme:"storm",baseMultiplier:4.05,danger:3,distanceKm:35,runwayLengthM:740,mountainHeightM:1450,turbulenceStrength:.88,hazardRate:1.15,weatherLabel:"\u70ED\u5E26\u96F7\u66B4 + \u98DE\u9E1F",passengers:8,upfrontFreight:420,deliveryFreight:420},{id:"mount_regret",name:"\u6094\u6068\u96EA\u5CF0 (Mount Regret)",shortName:"Mt. Regret",runwayNote:"\u51B0\u96EA\u8986\u76D6\u9AD8\u6D77\u62D4\u6ED1\u9053 (660m \xB7 \u6613\u6253\u6ED1)",skyTheme:"arctic",baseMultiplier:4.65,danger:4,distanceKm:39,runwayLengthM:660,mountainHeightM:1850,turbulenceStrength:.95,hazardRate:1.35,weatherLabel:"\u66B4\u96EA + \u673A\u7FFC\u7ED3\u51B0",passengers:9,upfrontFreight:480,deliveryFreight:480},{id:"fort_forgotten",name:"\u9057\u5FD8\u5E9F\u5821 (Fort Forgotten)",shortName:"Fort Forgotten",runwayNote:"\u5E9F\u5F03\u7834\u635F\u6781\u7AEF\u9669\u9053 (640m)",skyTheme:"night_storm",baseMultiplier:5.45,danger:5,distanceKm:42,runwayLengthM:640,mountainHeightM:2100,turbulenceStrength:1,hazardRate:1.55,weatherLabel:"\u591C\u822A\u96F7\u66B4 + \u5168\u5458\u53D1\u75AF",passengers:10,upfrontFreight:510,deliveryFreight:510}],paLines:["\u5404\u4F4D\u4E58\u5BA2\uFF0C\u8FD9\u91CC\u662F\u673A\u957F\u5E7F\u64AD\uFF1A\u5DE6\u5F15\u64CE\u53EA\u662F\u5728\u70E4\u68C9\u82B1\u7CD6\uFF0C\u8BF7\u52FF\u60CA\u614C\u3002","\u6B22\u8FCE\u4E58\u5750\u5783\u573E\u822A\u7A7A\uFF01\u6211\u4EEC\u7684\u5B89\u5168\u5E26\u662F\u7528\u80F6\u5E26\u548C\u4FE1\u5FF5\u7CFB\u7D27\u7684\u3002","\u524D\u65B9\u9884\u8BA1\u6709\u8F7B\u5FAE\u98A0\u7C38\uFF0C\u6CA1\u7CFB\u5B89\u5168\u5E26\u7684\u4E58\u5BA2\u8BF7\u51C6\u5907\u4F53\u9A8C\u96F6\u91CD\u529B\u3002","\u53CB\u60C5\u63D0\u793A\uFF1A\u8BF7\u4E0D\u8981\u5728 2000 \u7C73\u9AD8\u7A7A\u5C1D\u8BD5\u6253\u5F00\u7D27\u6025\u9003\u751F\u95E8\u900F\u98CE\u3002","\u4ECA\u65E5\u7279\u4F9B\u70ED\u9910\u5DF2\u5728\u5FAE\u6CE2\u7089\u91CC\u65CB\u8F6C\uFF0C\u5E0C\u671B\u4E58\u52A1\u5458\u8BB0\u5F97\u6309\u65F6\u62FF\u51FA\u6765\u3002","\u5982\u679C\u60A8\u770B\u5230\u7A97\u5916\u6709\u4EBA\u5728\u673A\u7FFC\u4E0A\u6325\u9524\u5B50\uFF0C\u90A3\u662F\u6211\u4EEC\u7684\u91D1\u724C\u673A\u52A1\u3002","\u7A7A\u8B66\u63D0\u9192\u5404\u4F4D\uFF1A\u8BF7\u52FF\u5077\u62FF\u6536\u94F6\u53F0\u949E\u7968\uFF0C\u672C\u822A\u73ED\u652F\u6301\u4EBA\u5DE5\u6247\u5DF4\u638C\u8FFD\u503A\u3002","\u597D\u6D88\u606F\uFF0C\u6211\u4EEC\u8FD8\u5728\u822A\u7EBF\u4E0A\uFF01\u574F\u6D88\u606F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u521A\u624D\u53F9\u4E86\u53E3\u6C14\u3002","\u672C\u822A\u73ED\u627F\u8BFA\u51C6\u70B9\u5230\u8FBE\u2014\u2014\u81F3\u4E8E\u964D\u843D\u58F0\u97F3\u5927\u4E0D\u5927\uFF0C\u5168\u770B\u673A\u957F\u5FC3\u60C5\u3002","\u8BF7\u7CFB\u597D\u5B89\u5168\u5E26\u3001\u6536\u8D77\u5C0F\u684C\u677F\uFF0C\u5982\u679C\u770B\u5230\u98DE\u9E1F\u8BF7\u5411\u5B83\u4EEC\u5FAE\u7B11\u3002"]};var wl={items:[{id:"coffee",kind:"coffee",name:"\u70ED\u5496\u5561",category:"service",infinite:!0,x:1.26,y:.99,z:4.18,color:"#6f4e37"},{id:"soda",kind:"soda",name:"\u51B0\u9547\u6C7D\u6C34",category:"service",infinite:!0,x:1.26,y:.99,z:4.62,color:"#0ea5e9"},{id:"frozen_meal",kind:"frozen_meal",name:"\u51B7\u51BB\u822A\u7A7A\u9910",category:"service",infinite:!0,x:1.26,y:.99,z:5.06,color:"#93c5fd"},{id:"pillow",kind:"pillow",name:"\u4E91\u6735\u62B1\u6795",category:"service",infinite:!0,x:-1.26,y:.99,z:4.02,color:"#f472b6"},{id:"extinguisher",kind:"extinguisher",name:"\u706D\u706B\u5668",category:"tool",infinite:!1,x:-1.26,y:1.04,z:4.46,color:"#dc2626"},{id:"mop",kind:"mop",name:"\u6E05\u6D01\u62D6\u628A",category:"tool",infinite:!1,x:-1.26,y:1.02,z:4.86,color:"#38bdf8"},{id:"ice_hammer",kind:"ice_hammer",name:"\u7834\u51B0\u9524",category:"tool",infinite:!1,x:-1.26,y:1,z:5.2,color:"#f59e0b"},{id:"duct_tape",kind:"duct_tape",name:"\u94F6\u8272\u80F6\u5E26",category:"tool",infinite:!1,x:-1.26,y:.99,z:5.5,color:"#cbd5e1"},{id:"cork_blaster",kind:"cork_blaster",name:"\u8F6F\u6728\u585E\u67AA",category:"gag",infinite:!1,x:1.26,y:1,z:5.52,color:"#f97316"},{id:"megaphone",kind:"megaphone",name:"\u5927\u5587\u53ED",category:"gag",infinite:!1,x:1.26,y:1.02,z:3.84,color:"#eab308"}],serviceNeeds:[{kind:"coffee",label:"\u70ED\u5496\u5561",icon:"\u2615",reward:45,duration:44},{kind:"soda",label:"\u51B0\u9547\u6C7D\u6C34",icon:"\u{1F964}",reward:38,duration:42},{kind:"hot_meal",label:"\u70ED\u822A\u7A7A\u9910",icon:"\u{1F371}",reward:75,duration:52},{kind:"pillow",label:"\u4E91\u6735\u62B1\u6795",icon:"\u{1F6CF}\uFE0F",reward:42,duration:44}],microwave:{cookSeconds:7,burnSeconds:12.5}};var Tl={archetypes:[{id:"nervous_flyer",name:"\u80C6\u5C0F\u4E58\u5BA2",baseFare:68,shirt:"#3b82f6",hair:"#451a03",skin:"#ffdbac",accessory:"glasses",note:"\u4E00\u9047\u98A0\u7C38\u5C31\u89E3\u5B89\u5168\u5E26\u5C16\u53EB\u4E71\u8DD1",unbuckleOnTurbulence:.85,wanderChance:.45},{id:"truth_seeker",name:"\u771F\u76F8\u8FFD\u5BFB\u8005",baseFare:82,shirt:"#7c3aed",hair:"#1e293b",skin:"#f1c27d",accessory:"tinfoil",note:"\u603B\u60F3\u5077\u5077\u53BB\u62C9\u7D27\u6025\u8231\u95E8\u9A8C\u8BC1\u5730\u5E73\u8BF4",unbuckleOnTurbulence:.55,wanderChance:.7},{id:"air_marshal",name:"\u4FBF\u8863\u7A7A\u8B66",baseFare:74,shirt:"#1e3a5f",hair:"#0f172a",skin:"#e0ac69",accessory:"shades",note:"\u5E2E\u62BC\u4E71\u8DD1\u4E58\u5BA2\uFF1B\u6EE1\u610F\u5EA6<22%\u4F1A\u53CD\u624B\u902E\u6355\u4F60",unbuckleOnTurbulence:.05,wanderChance:0},{id:"shifty_character",name:"\u9B3C\u795F\u4E58\u5BA2",baseFare:108,shirt:"#374151",hair:"#111827",skin:"#f1c27d",accessory:"fedora",note:"\u8D81\u6CA1\u4EBA\u5077\u5077\u6478\u8D70$20\uFF0C\u6309R\u6247\u5DF4\u638C\u53EF\u6253\u56DE",unbuckleOnTurbulence:.35,wanderChance:.25},{id:"sunburnt_tourist",name:"\u6652\u4F24\u6E38\u5BA2",baseFare:62,shirt:"#ec4899",hair:"#fbbf24",skin:"#fca5a5",accessory:"cap",note:"\u80C3\u5F88\u8106\u5F31\uFF0C\u98A0\u7C38\u65F6\u5BB9\u6613\u5236\u9020\u7EFF\u6CE1\u6C61\u6E0D",unbuckleOnTurbulence:.3,wanderChance:.15},{id:"bulk_bro",name:"\u589E\u808C\u58EE\u6C49",baseFare:88,shirt:"#10b981",hair:"#78350f",skin:"#d99b66",accessory:"headband",note:"\u75AF\u72C2\u60F3\u5403\u70ED\u822A\u7A7A\u9910\uFF0C\u997F\u4E86\u4F1A\u72C2\u8E81",unbuckleOnTurbulence:.25,wanderChance:.2}],rules:{tapeSatisfactionPenalty:8,slapInnocentPenalty:12,airMarshalArrestMood:22,airMarshalPatrolCooldown:16,airMarshalArrestDuration:5,shiftyStealAmount:20,shiftyStealInterval:24,lawsuitPerLostPassenger:180}};var Rh={types:{cabin_fire:{label:"\u5BA2\u8231\u8D77\u706B",zone:"cabin",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.75,reward:70,disablesAutopilot:!1},vomit:{label:"\u6655\u673A\u6C61\u6E0D",zone:"cabin",tool:"mop",toolLabel:"\u6E05\u6D01\u62D6\u628A",hullDps:0,moodDps:.9,reward:40,disablesAutopilot:!1},hull_breach:{label:"\u8237\u7A97\u7834\u6D1E",zone:"cabin",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:.35,suction:!0,reward:80,disablesAutopilot:!1},power_out:{label:"\u5BA2\u8231\u8DF3\u95F8\u65AD\u7535",zone:"cabin",tool:null,toolLabel:"\u7A7A\u624B\u5408\u7535\u95F8",hullDps:0,reward:65,disablesAutopilot:!0},engine_fire:{label:"\u673A\u7FFC\u5F15\u64CE\u8D77\u706B",zone:"roof",tool:"extinguisher",toolLabel:"\u706D\u706B\u5668",hullDps:.9,reward:120,disablesAutopilot:!0},wing_ice:{label:"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0",zone:"roof",tool:"ice_hammer",toolLabel:"\u7834\u51B0\u9524",hullDps:.15,reward:100,disablesAutopilot:!0},antenna_broken:{label:"\u673A\u9876\u5929\u7EBF\u6298\u65AD",zone:"roof",tool:"duct_tape",toolLabel:"\u94F6\u8272\u80F6\u5E26",hullDps:0,reward:95,disablesAutopilot:!0}},roofHatchTear:{minAltitudeM:60,minSpeedKmh:270,tearSeconds:3},costs:{hullRepairPerPercent:8,crashWreckFee:600,waterRescueFee:480,offCourseFineNear:20,offCourseFineFar:40}};var qr=null;async function Ch(){if(qr)return qr;let i=["A","B","C","D"],e=Gn.seatRows.flatMap((o,a)=>Gn.seatCols.map((l,c)=>({id:`seat_${a+1}${i[c]}`,label:`${a+1}${i[c]}`,x:l,z:o,side:l<0?-1:1,aisleX:l<0?-.45:.45}))),t=[...e.map(o=>({x:o.x,z:o.z,width:Gn.seatCollider.width,depth:Gn.seatCollider.depth})),...Gn.counters,...Gn.bulkheadWalls,Gn.cockpitConsole],n=Object.fromEntries(wl.items.map(o=>[o.id,o])),s=Object.fromEntries(Tl.archetypes.map(o=>[o.id,o])),r=Object.fromEntries(El.airports.map(o=>[o.id,o]));return qr={layout:{...Gn,seats:e,colliders:t},routes:{...El,airportsById:r},items:{...wl,itemsById:n},passengers:{...Tl,archetypesById:s},hazards:Rh},qr}function Al(i,e){if(!e)throw new Error("\u7F3A\u5C11\u670D\u52A1\u5668\u673A\u8231\u5E03\u5C40\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");let t=i.layout,n=[...e.seats,...e.counters];return i.layout={...t,...e,stations:{...t.stations,...e.stations},seats:e.seats.map((s,r)=>({...t.seats[r],...s})),bulkheadWalls:e.bulkheadWalls||e.colliders.filter(s=>!n.some(r=>r.x===s.x&&r.z===s.z))},i}function Ih(i=133742){let e=i>>>0;function t(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}return{next:t,range(n,s){return n+t()*(s-n)},int(n,s){return Math.floor(n+t()*(s-n+1))},chance(n){return t()<n},pick(n){return!n||n.length===0?null:n[Math.floor(t()*n.length)]},shuffle(n){let s=[...n];for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}}}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e,t){let n=t.fuselage,s=t.wings,r=i>=n.minX&&i<=n.maxX&&e>=n.minZ&&e<=n.maxZ,o=i>=s.minX&&i<=s.maxX&&e>=s.minZ&&e<=s.maxZ;return r||o}function Fs(i,e,t,n=[],s=null){let r=t.radius;if(Math.abs(i)>t.width/2-r-.06||Math.abs(e)>t.length/2-r-.16)return!1;for(let o of t.colliders){let a=ht(i,o.x-o.width/2,o.x+o.width/2),l=ht(e,o.z-o.depth/2,o.z+o.depth/2);if((i-a)**2+(e-l)**2<r*r)return!1}for(let o of n)if(o.id!==s&&o.connected&&o.zone==="cabin"&&!o.piloting&&!o.overboard&&(i-o.x)**2+(e-o.z)**2<(r*1.8)**2)return!1;return!0}function Ph(i,e,t,n,s,r){if(i.overboard||i.piloting)return{fellOff:!1};if(i.arrestedTimer>0)return{fellOff:!1};let o=ht(i.forward||0,-1,1),a=ht(i.strafe||0,-1,1),l=Math.max(1,Math.hypot(o,a)),c=i.zone==="roof"?t.roofSpeed:t.speed;i.crouching&&(c=t.crouchSpeed);let h=0;i.zone==="roof"&&n.speedKmh>120&&(h=(Math.sin(r*.09)*.65+Math.cos(r*.04)*.35)*(.45+n.turbulence*.95)*(i.crouching?.25:1));let u=((-Math.sin(i.yaw)*o+Math.cos(i.yaw)*a)*c/l+h)*e,d=(-Math.cos(i.yaw)*o-Math.sin(i.yaw)*a)*c/l*e;if(i.zone==="roof"){let f=i.x+u,m=i.z+d;return Rl(f,m,t.roofBounds)?(i.x=f,i.z=m,i.y=t.roofBounds.y,{fellOff:!1}):i.crouching?(Rl(f,i.z,t.roofBounds)&&(i.x=f),Rl(i.x,m,t.roofBounds)&&(i.z=m),{fellOff:!1}):(i.x=f,i.z=m,{fellOff:!0})}return Fs(i.x+u,i.z,t,s,i.id)&&(i.x+=u),Fs(i.x,i.z+d,t,s,i.id)&&(i.z+=d),i.y=0,{fellOff:!1}}function oi(i,e,t,n){let s=e-i.x,r=t-i.z,o=Math.hypot(s,r);return o>n?!1:o<.45?!0:(-Math.sin(i.yaw)*s-Math.cos(i.yaw)*r)/o>=.16}function Lh(i,e){let{layout:t}=i.config,n=9.8;for(let s=i.projectiles.length-1;s>=0;s--){let r=i.projectiles[s];r.age+=e,r.vy-=n*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let o=!1;for(let c of i.passengers){if(c.lost)continue;if(Math.hypot(r.x-c.x,r.z-c.z)<.55&&r.y>=.25&&r.y<=1.9){o=!0,r.kind==="cork"?(c.wandering=!1,c.x=c.seatX,c.z=c.seatZ,c.buckled=!0,c.slapStunTimer=1.6,c.expression="panic",i.emitEvent("boing",`\u8F6F\u6728\u585E\u7CBE\u51C6\u547D\u4E2D ${c.seatLabel} ${c.name}\uFF01\u77AC\u95F4\u8001\u5B9E\u5750\u597D\uFF01`,{x:c.x,y:1.3,z:c.z})):(c.slapStunTimer=1.2,c.expression="panic",c.mood=ht(c.mood-6,0,100),i.emitEvent("bonk",`${c.seatLabel} \u88AB\u98DE\u6765\u7684\u7269\u54C1\u7838\u5230\uFF1A\u201C\u54CE\u54DF\uFF01\u201D`,{x:c.x,y:1.3,z:c.z}));break}}if(!o&&r.itemId){for(let c of i.players.values())if(!(c.id===r.ownerId||c.held||c.piloting||c.overboard||c.zone!==r.zone)&&Math.hypot(r.x-c.x,r.z-c.z)<.65&&r.y>=.4&&r.y<=1.8){let h=i.items.get(r.itemId);h&&(h.owner=c.id,c.held=h.id,i.transfers++,i.emitEvent("success",`${c.name} \u7A7A\u4E2D\u7A33\u7A33\u63A5\u4F4F\u4E86 ${h.name}\uFF01`)),o=!0,r.caught=!0;break}}let a=r.zone==="roof"?t.roofBounds.y+.08:.12,l=Math.abs(r.x)>t.width/2-.15||Math.abs(r.z)>t.length/2-.2;if(o||r.y<=a||l||r.age>3.5){if(r.itemId&&!r.caught){let c=i.items.get(r.itemId);if(c)if(c.category==="service")i.items.delete(c.id);else{let h=!l&&r.zone==="cabin"&&Fs(r.x,r.z,t);c.owner=null,c.x=h?r.x:c.homeX,c.y=h?a:c.homeY,c.z=h?r.z:c.homeZ}}i.projectiles.splice(s,1)}}}function Cl(i,e,t,n){let s=i.runwayLengthM||840;return{day:e,cycleFlight:t,originAirport:n,destAirport:i.name,routeId:i.id,doorOpen:!0,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,engineHeat:0,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,offCourseSec:0,distanceRemainingKm:i.distanceKm,totalDistanceKm:i.distanceKm,runwayLengthM:s,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:Math.round(s*.84),bellyLanding:!1,touchdownSpeedKmh:0,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!0,seatbeltSign:!0,powerOn:!0,turbulence:0,turbulenceTimer:0,skyHazard:null,warning:null,warningTimer:0,paCooldown:0,lastPaText:"",upfrontFreight:i.upfrontFreight,deliveryFreight:i.deliveryFreight,serviceEarned:0,fines:0,stolenCash:0,recoveredCash:0,lawsuits:0,lostPassengers:0,servedCount:0,buckledCount:0,repairedCount:0,slapCount:0,elapsedSec:0,report:null}}function Dh(i){let e=i.flight;return e.powerOn?i.hazards.some(t=>t.kind==="antenna_broken")?"\u673A\u9876\u5929\u7EBF\u6298\u65AD\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5931\u6548\uFF01":i.hazards.some(t=>t.kind==="engine_fire")?"\u5F15\u64CE\u8D77\u706B\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5F3A\u5236\u65AD\u5F00\uFF01":i.hazards.some(t=>t.kind==="wing_ice")?"\u673A\u7FFC\u4E25\u91CD\u7ED3\u51B0\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.turbulence>.86||e.altitudeM>150&&e.speedKmh<155?"\u5F3A\u6C14\u6D41\u6216\u4F4E\u901F\u5931\u901F\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":Math.abs(e.rollDeg)>40||Math.abs(e.headingOffsetKm)>4.6?"\u5761\u5EA6\u8FC7\u5927\u6216\u4E25\u91CD\u504F\u822A\uFF0C\u81EA\u52A8\u9A7E\u9A76\u65AD\u5F00\uFF01":e.distanceRemainingKm<=9?"\u8DDD\u79BB\u8DD1\u9053\u4E0D\u8DB3 9km\uFF0C\u8BF7\u624B\u52A8\u8FDB\u8FD1\u964D\u843D\uFF01":null:"\u5168\u8231\u65AD\u7535\uFF0C\u81EA\u52A8\u9A7E\u9A76\u5DF2\u65AD\u5F00\uFF01"}function Nh(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5148\u5165\u5EA7\u9A7E\u9A76\u4F4D"};if(i.phase==="rollout")return{ok:!1,message:"\u5DF2\u5728\u8DD1\u9053\u6ED1\u884C\uFF0C\u8BF7\u6309 Ctrl/Space \u5239\u8F66\uFF01"};if(t.autopilot)return t.autopilot=!1,i.emitEvent("chime","\u5DF2\u5207\u56DE\u624B\u52A8\u9A7E\u9A76"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 OFF"};if(i.phase==="boarding"||t.altitudeM<220)return{ok:!1,message:"\u9700\u722C\u5347\u81F3 220m \u4EE5\u4E0A\u624D\u80FD\u5F00\u542F\u81EA\u52A8\u9A7E\u9A76"};let n=Dh(i);return n?{ok:!1,message:n}:(t.autopilot=!0,i.emitEvent("chime","\u81EA\u52A8\u9A7E\u9A76\u5DF2\u5F00\u542F\uFF01\u73B0\u5728\u53EF\u79BB\u5EA7\u53BB\u7167\u987E\u5BA2\u8231"),{ok:!0,message:"\u81EA\u52A8\u9A7E\u9A76 ON"})}function Fh(i,e){return e.piloting?i.phase==="rollout"||i.phase==="boarding"?{ok:!1,message:"\u5730\u9762\u6ED1\u884C\u65F6\u65E0\u6CD5\u6536\u653E\u8D77\u843D\u67B6"}:(i.flight.gearDown=!i.flight.gearDown,i.emitEvent("click",i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B (GEAR DOWN)":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77 (GEAR UP)"),{ok:!0,message:i.flight.gearDown?"\u8D77\u843D\u67B6\u5DF2\u653E\u4E0B":"\u8D77\u843D\u67B6\u5DF2\u6536\u8D77"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u8D77\u843D\u67B6"}}function Oh(i,e){return e.piloting?(i.flight.flapsDown=!i.flight.flapsDown,i.emitEvent("click",i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00 (FLAPS ON)":"\u895F\u7FFC\u5DF2\u6536\u56DE (FLAPS OFF)"),{ok:!0,message:i.flight.flapsDown?"\u895F\u7FFC\u5DF2\u5C55\u5F00":"\u895F\u7FFC\u5DF2\u6536\u56DE"}):{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u64CD\u4F5C\u895F\u7FFC"}}function Uh(i,e){let t=i.flight;if(!e.piloting)return{ok:!1,message:"\u8BF7\u5728\u9A7E\u9A76\u4F4D\u6309 B \u53D1\u8D77\u673A\u957F\u5E7F\u64AD"};if(t.paCooldown>0)return{ok:!1,message:`\u673A\u957F\u5E7F\u64AD\u51B7\u5374\u4E2D (${Math.ceil(t.paCooldown)}s)`};let n=i.rng.pick(i.config.routes.paLines);t.paCooldown=20,t.lastPaText=n;for(let s of i.passengers)s.lost||(s.mood=ht(s.mood+4,0,100));return i.emitEvent("pa",`\u{1F4E2} \u673A\u957F\u5E7F\u64AD\uFF1A${n}`),{ok:!0,message:"\u5DF2\u5E7F\u64AD\u5168\u8231 (+4 \u6EE1\u610F\u5EA6)"}}function Bh(i,e){let t=i.flight,n=i.route,s=i.config.hazards.costs;t.elapsedSec+=e,t.paCooldown>0&&(t.paCooldown=Math.max(0,t.paCooldown-e)),t.warningTimer>0&&(t.warningTimer-=e,t.warningTimer<=0&&(t.warning=null));let r=Array.from(i.players.values()).find(u=>u.piloting),o=i.hazards.some(u=>u.kind==="engine_fire"),a=i.hazards.some(u=>u.kind==="wing_ice");if(i.phase==="rollout"){t.altitudeM=0,t.verticalSpeedMps=0,t.pitchDeg+=(0-t.pitchDeg)*5*e,t.rollDeg+=(0-t.rollDeg)*6*e,t.autopilot=!1;let u=!!(r&&(r.pilotThrottle<0||r.pilotBrake));t.braking=u,r&&r.pilotThrottle>0?t.throttle=ht(t.throttle+r.pilotThrottle*.6*e,0,1):u?t.throttle=Math.max(0,t.throttle-1.8*e):t.throttle=Math.max(0,t.throttle-.5*e),r&&(t.headingOffsetKm=ht(t.headingOffsetKm+(r.pilotRoll||0)*.16*e,-3.5,3.5));let d=n.skyTheme==="arctic",f=u?d?36:62:11,m=t.bellyLanding?24:0,v=t.throttle*55-f-m;if(t.speedKmh=Math.max(0,t.speedKmh+v*e),t.runwayPosM+=t.speedKmh/3.6*e,t.distanceRemainingKm=Math.max(0,(t.runwayLengthM-t.runwayPosM)/1e3),t.bellyLanding&&t.speedKmh>30&&i.tick%10===0&&(t.hull=Math.max(0,t.hull-2)),Math.abs(t.headingOffsetKm)>1.85&&t.speedKmh>40){t.hull=Math.max(0,t.hull-35),gn(i,"crash");return}if(t.runwayPosM>=t.runwayLengthM){t.speedKmh>22?(t.hull=Math.max(0,t.hull-55),gn(i,"overrun")):gn(i,"runway");return}if(t.speedKmh<=3.5){gn(i,"runway");return}return}if(t.braking=!1,r){if(t.throttle=ht(t.throttle+(r.pilotThrottle||0)*.55*e,0,1),t.boost=!!(r.pilotBoost&&t.throttle>.85&&t.fuel>2&&i.phase!=="approach"),!t.autopilot){let u=(r.pilotPitch||0)*15,d=(r.pilotRoll||0)*28;t.pitchDeg+=(u-t.pitchDeg)*3.8*e,t.rollDeg+=(d-t.rollDeg)*4.2*e}}else t.boost=!1,t.autopilot||(t.rollDeg*=1-1.2*e);if(t.autopilot){let u=Dh(i);if(u)t.autopilot=!1,t.warning="AP_OFF",t.warningTimer=4,i.emitEvent("alarm",u);else{let f=Math.max(1500,(n.mountainHeightM||0)+450)-t.altitudeM;t.pitchDeg+=(ht(f*.025,-8,8)-t.pitchDeg)*2.5*e;let m=ht(-t.headingOffsetKm*10,-14,14);t.rollDeg+=(m-t.rollDeg)*2.4*e,t.throttle=ht(t.throttle+(.72-t.throttle)*e,0,1)}}t.boost?(t.engineHeat+=18*e,t.engineHeat>=100&&!o&&(t.engineHeat=0,i.spawnSpecificHazard("engine_fire"))):t.engineHeat=Math.max(0,t.engineHeat-10*e);let l=(t.gearDown?.14:0)+(t.flapsDown?.11:0)+(a?.22:0)+(o?.24:0),c=t.fuel>0?t.throttle*(t.boost?550:440):0,h=Math.max(0,c*(1-l)-t.pitchDeg*3.5);if(t.speedKmh+=(h-t.speedKmh)*.85*e,i.phase==="boarding"&&t.throttle>.22&&(i.phase="takeoff",t.doorOpen?(t.warning="DOOR_OPEN",t.warningTimer=4,i.emitEvent("alarm","\u8B66\u544A\uFF1A\u540E\u767B\u673A\u8231\u95E8\u6CA1\u5173\u5C31\u5F00\u59CB\u6ED1\u8DD1\u4E86\uFF01")):i.emitEvent("chime","\u8DD1\u9053\u52A0\u901F\u4E2D\uFF01\u8FBE\u5230 220 km/h \u540E\u6309 S \u62C9\u8D77\u673A\u5934\u8D77\u98DE\uFF01")),i.phase==="takeoff"&&(t.speedKmh>=210&&t.pitchDeg>2.2?(t.verticalSpeedMps=Math.max(12,t.pitchDeg*8.5),t.altitudeM+=t.verticalSpeedMps*e):t.verticalSpeedMps=0,t.altitudeM>=180&&(i.phase="cruise",i.emitEvent("chime","\u8D77\u98DE\u6210\u529F\uFF01\u6309 L \u6536\u8D77\u843D\u67B6\u3001F \u6536\u895F\u7FFC\u3001P \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76\u53BB\u7167\u987E\u5BA2\u8231\uFF01"))),i.phase==="cruise"||i.phase==="approach"){let u=t.flapsDown?132:158,d=t.speedKmh<u?26:0;d>0&&t.altitudeM>30&&(t.warning="STALL",t.warningTimer=1);let f=t.pitchDeg*9.8-(a?12:0)-d;t.verticalSpeedMps=f,t.altitudeM=ht(t.altitudeM+f*e,0,4200);let m=t.speedKmh/3600*1.45;t.distanceRemainingKm=Math.max(0,t.distanceRemainingKm-m*e);let v=t.turbulence*Math.sin(i.tick*.045)*.14;t.headingOffsetKm=ht(t.headingOffsetKm+(t.rollDeg*.011+v)*e,-7.2,7.2);let p=(.035+t.throttle*.11)*(t.boost?6:1);t.fuel=Math.max(0,t.fuel-p*e);let x=Math.abs(t.headingOffsetKm),M=t.headingOffsetKm>0&&t.rollDeg<-4||t.headingOffsetKm<0&&t.rollDeg>4;if(x>2.2&&!M){if(t.offCourseSec+=e,t.offCourseSec>=12){t.offCourseSec=0;let y=x>5?s.offCourseFineFar:s.offCourseFineNear;t.fines+=y,t.warning="OFF_COURSE",t.warningTimer=3,i.emitEvent("alarm",`\u504F\u79BB NAV \u822A\u7EBF\uFF01\u7A7A\u7BA1\u7F5A\u6B3E -$${y}`)}}else t.offCourseSec=Math.max(0,t.offCourseSec-e*2);if(n.mountainHeightM>0&&t.distanceRemainingKm<n.distanceKm*.78&&t.distanceRemainingKm>n.distanceKm*.32&&t.altitudeM<n.mountainHeightM&&(t.warning="TERRAIN",t.warningTimer=1.5,i.tick%40===0&&i.emitEvent("alarm",`TERRAIN\uFF01\u524D\u65B9\u5C71\u8109\u9AD8\u5EA6 ${n.mountainHeightM}m\uFF0C\u5FEB\u62C9\u5347\uFF01`),t.altitudeM<n.mountainHeightM-280&&i.tick%60===0&&(t.hull=Math.max(5,t.hull-8),i.emitEvent("thud","\u673A\u8179\u64E6\u649E\u5C71\u810A\uFF01\u8239\u4F53\u53D7\u635F -8%\uFF01"))),t.skyHazard)t.skyHazard.timer-=e,(Math.abs(t.rollDeg)>12||t.pitchDeg>6)&&(t.skyHazard.dodged=!0),t.skyHazard.timer<=0&&(t.skyHazard.dodged?i.emitEvent("success","\u6F02\u4EAE\u89C4\u907F\u524D\u65B9\u7A7A\u4E2D\u969C\u788D\uFF01"):(t.hull=Math.max(5,t.hull-12),i.emitEvent("thud",`\u649E\u4E0A\u4E86${t.skyHazard.kind==="BIRDS"?"\u98DE\u9E1F\u7FA4":"\u70ED\u6C14\u7403"}\uFF01\u8239\u4F53 -12%\uFF01`),i.rng.chance(.55)&&i.spawnSpecificHazard("engine_fire")),t.skyHazard=null);else if(i.phase==="cruise"&&t.distanceRemainingKm>10&&i.rng.chance(9e-4*n.hazardRate)){let y=i.rng.chance(.6)?"BIRDS":"BALLOON";t.skyHazard={kind:y,timer:11,maxTimer:11,dodged:!1},t.warning=y==="BIRDS"?"BIRDS AHEAD":"TRAFFIC AHEAD",t.warningTimer=4,i.emitEvent("alarm",y==="BIRDS"?"BIRDS AHEAD\uFF0111\u79D2\u5185\u8F6C\u5411(A/D)\u6216\u722C\u5347(S)\u89C4\u907F\u9E1F\u7FA4\uFF01":"\u524D\u65B9\u70ED\u6C14\u7403\u95EF\u5165\u822A\u9053\uFF01\u8BF7\u7ACB\u5373\u8F6C\u5411\u89C4\u907F\uFF01")}if(i.phase==="cruise"&&t.distanceRemainingKm<=9&&(i.phase="approach",t.autopilot=!1,i.emitEvent("chime","\u8FDB\u5165\u6700\u540E 9km \u8FDB\u8FD1\uFF01\u8BF7\u56DE\u9A7E\u9A76\u4F4D\uFF1A\u6309 [L] \u653E\u8D77\u843D\u67B6\u3001[F] \u653E\u895F\u7FFC\u3001[Ctrl] \u51CF\u6CB9\u95E8\u3001[W] \u7F13\u6162\u4E0B\u964D\u5BF9\u51C6\u8DD1\u9053\uFF01")),t.hull<=0){gn(i,"crash");return}if(i.phase==="approach"&&t.distanceRemainingKm<=.05&&t.altitudeM>65){if(t.fuel>6){t.distanceRemainingKm=5.5,t.fines+=60,t.warning="GO AROUND",t.warningTimer=4,i.emitEvent("alarm","\u8FDB\u8FD1\u9AD8\u5EA6\u8FC7\u9AD8\u9519\u8FC7\u8DD1\u9053\uFF01\u81EA\u52A8\u590D\u98DE\u76D8\u65CB (+5.5km\uFF0C\u71C3\u6CB9/\u8BEF\u70B9 -$60)\uFF01");return}gn(i,"crash");return}if(i.phase==="approach"&&t.altitudeM<=10||i.phase==="approach"&&t.distanceRemainingKm<=.08&&t.altitudeM<=65){if(t.distanceRemainingKm>2.2){gn(i,"water");return}if(Math.abs(t.headingOffsetKm)>1.75){t.hull=Math.max(0,t.hull-45),gn(i,"crash");return}if(t.verticalSpeedMps<-26||Math.abs(t.rollDeg)>38){t.hull=Math.max(0,t.hull-60),gn(i,"crash");return}if(t.touchdownSpeedKmh=Math.round(t.speedKmh),t.runwayPosM=ht((1.2-t.distanceRemainingKm)*140,0,Math.round(t.runwayLengthM*.35)),t.altitudeM=0,t.gearDown)t.speedKmh>275||t.verticalSpeedMps<-16?(t.hull=Math.max(10,t.hull-10),i.emitEvent("thud","\u91CD\u7740\u9646\u63A5\u5730\uFF01\u5FEB\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF\u5185\uFF01")):i.emitEvent("thud","\u4E3B\u8F6E\u63A5\u5730\uFF01\u6309\u4F4F [Ctrl] \u6216 [Space] \u5239\u8F66\uFF0C\u7A33\u7A33\u505C\u5728\u8DD1\u9053\u7EFF\u8272\u505C\u673A\u533A\uFF01"),i.phase="rollout";else{if(t.bellyLanding=!0,t.hull=Math.max(0,t.hull-32),t.hull<=0||t.speedKmh>300){gn(i,"crash");return}i.phase="rollout",i.emitEvent("alarm","\u{1F4A5} \u5FD8\u4E86\u653E\u8D77\u843D\u67B6\uFF01\u673A\u8179\u706B\u82B1\u56DB\u6E85\u64E6\u5730\u6ED1\u884C\uFF01\u7ACB\u5373\u6309\u4F4F [Ctrl] \u6216 [Space] \u6B7B\u8E29\u5239\u8F66\uFF01")}return}if(i.phase==="cruise"&&t.altitudeM<=8&&t.elapsedSec>18){gn(i,"water");return}}if(t.turbulenceTimer>0)t.turbulenceTimer-=e,t.turbulenceTimer<=0&&(t.turbulence=0);else if((i.phase==="cruise"||i.phase==="approach")&&i.rng.chance(.0016*n.hazardRate)){t.turbulence=.52+i.rng.next()*.48*n.turbulenceStrength,t.turbulenceTimer=7+i.rng.next()*6,i.emitEvent("alarm","\u5F3A\u6C14\u6D41\u6C14\u7A74\u6765\u88AD\uFF01\u68C0\u67E5\u5168\u8231\u4E58\u5BA2\u5B89\u5168\u5E26\uFF01");for(let u of i.passengers)!u.lost&&!u.taped&&u.buckled&&i.rng.chance(u.unbuckleOnTurbulence)&&(u.buckled=!1)}}function gn(i,e="runway"){let t=i.flight,n=i.route,s=i.config.hazards.costs,r="\u4E1D\u6ED1\u7740\u9646 S",o=260,a=t.deliveryFreight,l=0,c=0,h=0;for(let y of i.passengers){if(y.lost)continue;let T=y.mood>=50?1:.45;h+=Math.round(y.baseFare*n.baseMultiplier*T)}if(e==="crash"||e==="overrun")r=e==="overrun"?"\u51B2\u51FA\u8DD1\u9053\u5760\u6BC1 F (\u5239\u8F66\u592A\u665A!)":"\u5760\u673A\u8FEB\u964D F",o=0,a=0,h=0,l=s.crashWreckFee+i.passengers.length*60;else if(e==="water")r="\u6D77\u4E0A\u8FEB\u964D D (\u6551\u63F4\u961F\u51FA\u52A8)",o=0,a=0,c=s.waterRescueFee,h=Math.round(h*.4);else{let y=t.runwayPosM>=t.brakeZoneStartM&&t.runwayPosM<=t.brakeZoneEndM,T=Math.abs(t.headingOffsetKm)<=1.1;t.bellyLanding?(r="\u673A\u8179\u8FEB\u964D C (\u5FD8\u4E86\u653E\u8D77\u843D\u67B6!)",o=0):y&&T&&t.touchdownSpeedKmh<=265?(r="\u7CBE\u51C6\u505C\u9760\u7EFF\u533A S+",o=280):y?(r="\u7A33\u59A5\u7740\u9646 A",o=180):(r="\u504F\u79BB\u505C\u673A\u533A\u7740\u9646 B",o=90)}let u=Math.round(100-t.hull),d=u*s.hullRepairPerPercent,f=Math.round((100-t.fuel)*.55),m=Math.max(0,t.stolenCash-t.recoveredCash),v=t.upfrontFreight+a+h+t.serviceEarned+o,p=d+f+t.fines+t.lawsuits+l+c+m,x=v-p;i.bankCash+=x,e==="runway"&&(i.currentAirport=n.name);let M=i.cycleFlight>=i.config.routes.flightsPerCycle,_=i.bankCash>=i.quota;t.report={outcome:e,grade:r,upfrontFreight:t.upfrontFreight,deliveryFreightPaid:a,faresEarned:h,serviceEarned:t.serviceEarned,landingBonus:o,repairCost:d,hullDamagePct:u,fuelCost:f,fines:t.fines,lawsuits:t.lawsuits,lostPassengers:t.lostPassengers,wreckFee:l,waterRescue:c,netSteal:m,totalIn:v,totalOut:p,netFlightProfit:x,bankCash:i.bankCash,quota:i.quota,cycleFlight:i.cycleFlight,flightsPerCycle:i.config.routes.flightsPerCycle,cycleEnded:M,quotaMet:_},i.phase="debrief";for(let y of i.players.values())y.piloting=!1,y.overboard=!1,y.zone="cabin",y.y=0;i.emitEvent("thud",`\u672C\u8D9F\u822A\u73ED\u7ED3\u7B97\u5B8C\u6210\uFF1A${r}`)}function zh(i){let{layout:e,passengers:t}=i.config,n=Math.min(e.seats.length,i.route.passengers),s=i.rng.shuffle(e.seats).slice(0,n),r=t.archetypes,o=[];for(let l=0;l<n;l++)o.push(r[l%r.length]);let a=i.rng.shuffle(o);return s.map((l,c)=>{let h=a[c];return{id:`pax_${c+1}`,archetype:h.id,name:h.name,note:h.note,baseFare:h.baseFare,shirt:h.shirt,hair:h.hair,skin:h.skin,accessory:h.accessory,unbuckleOnTurbulence:h.unbuckleOnTurbulence,wanderChance:h.wanderChance,seatId:l.id,seatLabel:l.label,seatX:l.x,seatZ:l.z,aisleX:l.aisleX,side:l.side,x:l.x,z:l.z,bounceY:0,buckled:i.rng.chance(.55),taped:!1,wandering:!1,wanderingTarget:null,mood:84,expression:"happy",need:null,needCooldown:7+i.rng.range(0,14),slapStunTimer:0,stolenCash:0,stealTimer:t.rules.shiftyStealInterval,marshalCooldown:6,lost:!1,bubbleText:"",bubbleTimer:0}})}function kh(i,e){let t=i.flight,n=i.config.passengers.rules,s=i.config.items.serviceNeeds,r=i.phase==="cruise"||i.phase==="approach",o=r&&(t.doorOpen||i.hazards.some(a=>a.kind==="hull_breach"));for(let a of i.passengers)if(!a.lost){if(a.slapStunTimer>0&&(a.slapStunTimer=Math.max(0,a.slapStunTimer-e)),a.bubbleTimer>0&&(a.bubbleTimer-=e,a.bubbleTimer<=0&&(a.bubbleText="")),o&&!a.buckled&&!a.taped){let l=i.config.layout.stations.cabinDoor,c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h);if(a.wandering=!0,a.expression="panic",a.bounceY=.45+Math.abs(Math.sin(i.tick*.4))*.45,u<.75){a.lost=!0,t.lostPassengers+=1,t.lawsuits+=n.lawsuitPerLostPassenger,i.emitEvent("alarm",`\u60E8\u5267\uFF01${a.seatLabel} ${a.name} \u88AB\u5438\u51FA\u673A\u8231\uFF01\u5F8B\u5E08\u51FD\u8BC9\u8BBC\u8D39 +$${n.lawsuitPerLostPassenger}`);continue}a.x+=c/u*.95*e,a.z+=h/u*.95*e;continue}if(!a.buckled&&!a.taped&&t.turbulence>.28?(a.bounceY=Math.abs(Math.sin(i.tick*.34+a.seatX*3))*.72*t.turbulence,a.expression="panic",a.mood=ht(a.mood-1.9*e,0,100),a.archetype==="sunburnt_tourist"&&i.rng.chance(.004)&&i.hazards.length<4&&(i.spawnSpecificHazard("vomit",a.aisleX,a.z),a.expression="sick",a.bubbleText="\u5455\u2026\u597D\u6655\uFF01",a.bubbleTimer=3.5)):a.bounceY*=.78,r&&a.slapStunTimer<=0){if(a.archetype==="shifty_character"&&!a.taped&&(a.stealTimer-=e,a.stealTimer<=0&&(a.stealTimer=n.shiftyStealInterval,Array.from(i.players.values()).some(c=>c.zone==="cabin"&&Math.hypot(c.x-a.x,c.z-a.z)<3)||(a.stolenCash+=n.shiftyStealAmount,t.stolenCash+=n.shiftyStealAmount,a.bubbleText="\u563F\u563F\uFF0C\u987A\u8D70$20\u2026",a.bubbleTimer=3,i.emitEvent("error",`${a.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u5077\u8D70\u4E86 $${n.shiftyStealAmount}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)))),a.archetype==="truth_seeker"&&!a.taped&&(!a.wandering&&!a.buckled&&i.rng.chance(.005)&&(a.wandering=!0,a.wanderingTarget="door",a.bubbleText="\u6211\u8981\u5F00\u95E8\u770B\u770B\u5730\u7403\u662F\u4E0D\u662F\u5E73\u7684\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`${a.seatLabel} \u771F\u76F8\u8FFD\u5BFB\u8005\u6B63\u8D70\u5411\u8231\u95E8\uFF01\u5FEB\u62E6\u4F4F\u4ED6\uFF01`)),a.wandering&&a.wanderingTarget==="door")){let l=i.config.layout.stations.cabinDoor,c=l.x+.55-a.x,h=l.z-a.z,u=Math.hypot(c,h);u>.35?(a.x+=c/u*.9*e,a.z+=h/u*.9*e):(t.doorOpen=!0,a.wandering=!1,a.x=a.seatX,a.z=a.seatZ,i.emitEvent("alarm","\u8B66\u62A5\uFF01\u771F\u76F8\u8FFD\u5BFB\u8005\u628A\u767B\u673A\u8231\u95E8\u62C9\u5F00\u4E86\uFF01\u5FEB\u53BB\u5173\u95E8\uFF01"))}if(a.archetype==="air_marshal"&&(a.marshalCooldown=Math.max(0,a.marshalCooldown-e),a.marshalCooldown<=0))if(a.mood<n.airMarshalArrestMood){let l=Array.from(i.players.values()).find(c=>!c.isBot&&c.zone==="cabin"&&!c.piloting&&Math.hypot(c.x-a.x,c.z-a.z)<2.8);l&&(l.arrestedTimer=n.airMarshalArrestDuration,a.marshalCooldown=25,a.expression="angry",a.bubbleText="\u670D\u52A1\u592A\u5DEE\uFF01\u4F60\u88AB\u902E\u6355\u4E86\uFF01",a.bubbleTimer=4.5,i.emitEvent("alarm",`\u7A7A\u8B66\u6EE1\u610F\u5EA6\u8FC7\u4F4E\uFF0C\u76F4\u63A5\u62F7\u4F4F\u4E86 ${l.name}\uFF08\u5B9A\u8EAB 5 \u79D2\uFF09\uFF01`))}else{let l=i.passengers.find(c=>!c.lost&&c.wandering&&c.id!==a.id);l&&(l.wandering=!1,l.x=l.seatX,l.z=l.seatZ,l.buckled=!0,a.marshalCooldown=n.airMarshalPatrolCooldown,a.bubbleText="\u56DE\u5EA7\u4F4D\u8001\u5B9E\u5F85\u7740\uFF01",a.bubbleTimer=3,i.emitEvent("chime",`\u4FBF\u8863\u7A7A\u8B66\u51FA\u624B\u628A ${l.seatLabel} \u62BC\u56DE\u4E86\u5EA7\u4F4D\uFF01`))}}if(a.need)a.need.timer-=e,a.expression!=="panic"&&a.slapStunTimer<=0&&(a.expression="waiting"),a.need.timer<=0&&(a.mood=ht(a.mood-18,0,100),a.need=null,a.needCooldown=11+i.rng.range(0,10),a.expression="angry",i.emitEvent("error",`${a.seatLabel} ${a.name} \u7B49\u5F97\u6293\u72C2\u4E86\uFF01\u6EE1\u610F\u5EA6\u4E0B\u964D`));else if(r){a.needCooldown-=e;let l=i.passengers.filter(c=>!c.lost&&c.need).length;if(a.needCooldown<=0&&l<4){let c=i.rng.pick(s);a.archetype==="bulk_bro"&&i.rng.chance(.65)&&(c=s.find(h=>h.kind==="hot_meal")||c),a.need={...c,timer:c.duration,maxTimer:c.duration},a.expression="waiting",i.emitEvent("chime",`${a.seatLabel} ${a.name} \u547C\u53EB\uFF1A\u60F3\u8981 ${c.label}`)}else a.expression!=="panic"&&a.slapStunTimer<=0&&a.expression!=="sick"&&(a.expression=a.mood>=72?"happy":"waiting")}}}function Hh(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||!n.need||!s)return{ok:!1,message:"\u6CA1\u6709\u53EF\u4EA4\u4ED8\u7684\u9700\u6C42"};if(s.kind!==n.need.kind)return s.kind==="frozen_meal"&&n.need.kind==="hot_meal"?{ok:!1,message:"\u8FD9\u662F\u51BB\u50F5\u7684\u9910\u76D2\uFF01\u8BF7\u5148\u653E\u8FDB\u540E\u8231\u5FAE\u6CE2\u7089\u52A0\u70ED 7 \u79D2\uFF01"}:{ok:!1,message:`${n.seatLabel} \u60F3\u8981\u7684\u662F ${n.need.label}`};let r=n.need.reward;return i.flight.serviceEarned+=r,i.flight.servedCount+=1,n.mood=ht(n.mood+26,0,100),n.expression="thrilled",n.bubbleText="\u4E94\u661F\u597D\u8BC4\uFF01",n.bubbleTimer=2.5,n.need=null,n.needCooldown=14+i.rng.range(0,12),i.items.delete(s.id),e.held=null,i.emitEvent("success",`\u9001\u8FBE ${n.seatLabel}\uFF01\u83B7\u5F97\u5C0F\u8D39 +$${r}`),{ok:!0,message:`\u670D\u52A1\u6210\u529F +$${r}`}}function Gh(i,e,t){let n=i.passengers.find(s=>s.id===t&&!s.lost);return n?n.buckled&&!n.wandering?{ok:!1,message:"\u5DF2\u7CFB\u597D\u5B89\u5168\u5E26"}:(n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.bounceY=0,n.mood=ht(n.mood+8,0,100),i.flight.serviceEarned+=20,i.flight.buckledCount+=1,i.emitEvent("click",`\u5DF2\u4E3A ${n.seatLabel} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`),{ok:!0,message:"\u5B89\u5168\u5E26\u5DF2\u6263\u7D27 (+$20)"}):{ok:!1,message:"\u627E\u4E0D\u5230\u4E58\u5BA2"}}function Vh(i,e,t){let n=i.passengers.find(o=>o.id===t&&!o.lost),s=e.held?i.items.get(e.held):null;if(!n||s?.kind!=="duct_tape")return{ok:!1,message:"\u9700\u8981\u624B\u6301\u94F6\u8272\u80F6\u5E26"};if(n.taped)return{ok:!1,message:"\u4ED6\u5DF2\u7ECF\u88AB\u80F6\u5E26\u7F20\u6210\u6728\u4E43\u4F0A\u4E86\uFF01"};let r=i.config.passengers.rules.tapeSatisfactionPenalty;return n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.taped=!0,n.bounceY=0,n.mood=ht(n.mood-r,0,100),n.expression="panic",n.bubbleText="\u5514\u5514\u5514\uFF01\uFF08\u88AB\u80F6\u5E26\u5C01\u5EA7\uFF09",n.bubbleTimer=3.5,i.emitEvent("tape",`\u5DF2\u7528\u94F6\u8272\u80F6\u5E26\u628A ${n.seatLabel} \u5F7B\u5E95\u56FA\u5B9A\u5728\u5EA7\u6905\u4E0A (-${r} \u6EE1\u610F\u5EA6)`),{ok:!0,message:"\u80F6\u5E26\u5C01\u5EA7\u6210\u529F\uFF01"}}function Wh(i,e){if(e.slapCooldown>0)return{ok:!1,message:"\u624B\u8FD8\u5728\u53D1\u9EBB\uFF0C\u7A0D\u7B49\u4E00\u4E0B\uFF01"};e.slapCooldown=.6,i.flight.slapCount+=1;let t=i.config.layout.slapReach;for(let n of i.passengers){if(n.lost)continue;if(Math.hypot(n.x-e.x,n.z-e.z)<=t){if(n.slapStunTimer=1.6,n.wandering=!1,n.x=n.seatX,n.z=n.seatZ,n.buckled=!0,n.stolenCash>0){let o=n.stolenCash;return n.stolenCash=0,i.flight.recoveredCash+=o,n.expression="panic",n.bubbleText=`\u522B\u6253\u4E86\uFF01$${o} \u8FD8\u7ED9\u4F60\uFF01`,n.bubbleTimer=3.5,i.emitEvent("slap",`\u556A\uFF01\u4E00\u5DF4\u638C\u4ECE ${n.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u624B\u91CC\u8FFD\u56DE $${o}\uFF01`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:`\u8FFD\u56DE\u8D43\u6B3E +$${o}\uFF01`}}let r=i.config.passengers.rules.slapInnocentPenalty;return n.mood=ht(n.mood-r,0,100),n.expression="angry",n.bubbleText="\u6211\u8981\u6295\u8BC9 Trash Jets\uFF01",n.bubbleTimer=3,i.emitEvent("slap",`\u556A\uFF01\u4F60\u6247\u4E86 ${n.seatLabel} \u4E00\u5DF4\u638C\uFF08\u6EE1\u610F\u5EA6 -${r}\uFF09`,{x:n.x,y:1.35,z:n.z}),{ok:!0,message:"\u6E05\u8106\u7684\u4E00\u5DF4\u638C\uFF01"}}}for(let n of i.players.values())if(!(n.id===e.id||n.zone!==e.zone||n.overboard)&&Math.hypot(n.x-e.x,n.z-e.z)<=t)return n.slapStunTimer=1.2,i.emitEvent("slap",`\u556A\uFF01${e.name} \u7ED9\u4E86\u961F\u53CB ${n.name} \u4E00\u8BB0\u6E05\u9192\u5DF4\u638C\uFF01`),{ok:!0,message:`\u6247\u4E86 ${n.name} \u4E00\u5DF4\u638C\uFF01`};return i.emitEvent("whoosh",null),{ok:!0,message:"\u6325\u7A7A\u4E86\uFF01"}}function Xh(i,e){let t=e.held?i.items.get(e.held):null;if(!t)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u6574\u6D3B\u9053\u5177"};if(t.kind==="cork_blaster"){if(e.toolCooldown>0)return{ok:!1,message:"\u8F6F\u6728\u585E\u88C5\u586B\u4E2D\u2026"};e.toolCooldown=1.2;let n=12;return i.projectiles.push({id:`cork_${i.tick}_${e.id}`,kind:"cork",itemId:null,ownerId:e.id,zone:e.zone,x:e.x-Math.sin(e.yaw)*.45,y:e.y+1.42,z:e.z-Math.cos(e.yaw)*.45,vx:-Math.sin(e.yaw)*Math.cos(e.pitch)*n,vy:Math.sin(e.pitch)*n+1.4,vz:-Math.cos(e.yaw)*Math.cos(e.pitch)*n,age:0}),i.emitEvent("pop","\u5575\uFF01\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"),{ok:!0,message:"\u53D1\u5C04\u8F6F\u6728\u585E\uFF01"}}if(t.kind==="megaphone"){if(e.toolCooldown>0)return{ok:!1,message:"\u5927\u5587\u53ED\u51B7\u5374\u4E2D\u2026"};e.toolCooldown=7.5;let n=0;for(let s of i.passengers)s.lost||Math.hypot(s.x-e.x,s.z-e.z)<=5.5&&((!s.buckled||s.wandering)&&n++,s.wandering=!1,s.x=s.seatX,s.z=s.seatZ,s.buckled=!0,s.bounceY=0,s.bubbleText="\u9075\u547D\uFF01\u9A6C\u4E0A\u5750\u597D\uFF01",s.bubbleTimer=2.6);return i.emitEvent("megaphone",`\u{1F4E3} \u5927\u5587\u53ED\u6012\u543C\uFF1A\u201CALL PASSENGERS BUCKLE UP!\u201D\uFF08\u9707\u6151 ${n} \u4EBA\u5750\u597D\uFF09`),{ok:!0,message:`\u5927\u5587\u53ED\u751F\u6548\uFF0C${n} \u4EBA\u4E56\u4E56\u5750\u597D\uFF01`}}return{ok:!1,message:"\u6B64\u7269\u54C1\u4E0D\u53EF\u76F4\u63A5\u4F7F\u7528"}}function Il(){return{state:"idle",timer:0}}function kf(i,e){let t=i.microwave,n=i.config.items.microwave;if(t.state==="cooking")t.timer+=e,t.timer>=n.cookSeconds&&(t.state="ready",i.emitEvent("ding","\u5FAE\u6CE2\u7089\u201C\u53EE\uFF01\u201D\u70ED\u822A\u7A7A\u9910\u51FA\u7089\u4E86\uFF0C\u5FEB\u53D6\u51FA\u6765\u5426\u5219\u4F1A\u70E7\u7740\uFF01"));else if(t.state==="ready"&&(t.timer+=e,t.timer>=n.burnSeconds)){t.state="burned";let s=i.config.layout.stations.microwave;i.spawnSpecificHazard("cabin_fire",s.x-.35,s.z),i.emitEvent("alarm","\u7CDF\u4E86\uFF01\u822A\u7A7A\u9910\u70E4\u7126\u4E86\uFF0C\u5FAE\u6CE2\u7089\u7740\u706B\u4E86\uFF01\u5FEB\u62FF\u3010\u706D\u706B\u5668\u3011\uFF01")}}function $h(i,e){let t=i.microwave,n=e.held?i.items.get(e.held):null;if(t.state==="burned"){if(i.hazards.some(r=>r.kind==="cabin_fire"))return{ok:!1,message:"\u5FAE\u6CE2\u7089\u6B63\u5728\u7740\u706B\uFF01\u8BF7\u5148\u7528\u706D\u706B\u5668\u6251\u706D\uFF01"};t.state="idle",t.timer=0}if(t.state==="idle")return n?.kind!=="frozen_meal"?{ok:!1,message:"\u8BF7\u5148\u62FF\u4E00\u4EFD\u3010\u51B7\u51BB\u822A\u7A7A\u9910\u3011\u653E\u8FDB\u5FAE\u6CE2\u7089\u52A0\u70ED"}:(i.items.delete(n.id),e.held=null,t.state="cooking",t.timer=0,i.emitEvent("click","\u51B7\u51BB\u9910\u5DF2\u653E\u5165\u5FAE\u6CE2\u7089\uFF087\u79D2\u52A0\u70ED\uFF0C\u522B\u5FD8\u53D6\u51FA\uFF01\uFF09"),{ok:!0,message:"\u52A0\u70ED\u4E2D (7s)\u2026"});if(t.state==="cooking")return{ok:!1,message:`\u8FD8\u5728\u52A0\u70ED\u4E2D\uFF0C\u5269\u4F59 ${Math.max(0,i.config.items.microwave.cookSeconds-t.timer).toFixed(1)} \u79D2\u2026`};if(t.state==="ready"){if(e.held)return{ok:!1,message:"\u53CC\u624B\u7A7A\u7740\u624D\u80FD\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"};let s=`hot_meal_${i.tick}_${e.id}`;return i.items.set(s,{id:s,kind:"hot_meal",name:"\u70ED\u822A\u7A7A\u9910",category:"service",infinite:!1,owner:e.id,x:e.x,y:1,z:e.z,color:"#f97316"}),e.held=s,t.state="idle",t.timer=0,i.emitEvent("pickup","\u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"),{ok:!0,message:"\u5DF2\u53D6\u51FA\u70ED\u822A\u7A7A\u9910\uFF01"}}return{ok:!1,message:"\u5FAE\u6CE2\u7089\u4E0D\u53EF\u7528"}}function Pl(i,e,t=null,n=null){let s=i.config.hazards.types[e];if(!s||["power_out","antenna_broken"].includes(e)&&i.hazards.some(u=>u.kind===e))return null;let r=i.config.layout.roofBounds.y,o=t,a=.08,l=n;if(e==="cabin_fire")o=o??.85,a=.85,l=l??5.1;else if(e==="vomit")o=o??i.rng.range(-.35,.35),a=.04,l=l??i.rng.range(-2.6,2.6);else if(e==="hull_breach")o=(i.rng.chance(.5)?-1:1)*1.78,a=1.25,l=i.rng.pick([-2.8,-.9,1]);else if(e==="power_out"){let u=i.config.layout.stations.fuseBox;o=u.x,a=u.y,l=u.z,i.flight.powerOn=!1}else e==="engine_fire"?(o=(i.rng.chance(.5)?-1:1)*3.85,a=r+.1,l=-.7):e==="wing_ice"?(o=(i.rng.chance(.5)?-1:1)*3.5,a=r+.08,l=-.55):e==="antenna_broken"&&(o=0,a=r+.35,l=-3.8);let c={id:`haz_${i.tick}_${Math.floor(i.rng.next()*1e3)}`,kind:e,label:s.label,zone:s.zone,tool:s.tool,toolLabel:s.toolLabel,x:o,y:a,z:l,createdTick:i.tick};i.hazards.push(c);let h=s.zone==="roof"?"\u8BF7\u722C\u4E0A\u673A\u9876\u68C0\u4FEE\u68AF\u5904\u7406\uFF01":"";return i.emitEvent("alarm",`\u7A81\u53D1\u6545\u969C\uFF1A${s.label}\uFF01\u9700\u3010${s.toolLabel}\u3011${h}`),c}function qh(i,e){let t=i.flight,n=i.config.hazards,s=i.phase==="cruise"||i.phase==="approach";kf(i,e);let r=n.roofHatchTear;t.roofHatchOpen&&!t.roofHatchTorn&&t.altitudeM>r.minAltitudeM&&t.speedKmh>r.minSpeedKmh?(t.roofHatchOpenSec+=e,t.roofHatchOpenSec>=r.tearSeconds&&(t.roofHatchTorn=!0,t.hull=Math.max(5,t.hull-6),i.emitEvent("alarm","\u7CDF\u7CD5\uFF01\u9AD8\u7A7A\u5FD8\u8BB0\u5173\u673A\u9876\u8231\u76D6\uFF0C\u8231\u76D6\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01\u8239\u4F53 -6%\uFF01"))):t.roofHatchOpen||(t.roofHatchOpenSec=0);for(let l of i.hazards){let c=n.types[l.kind];if(c&&(c.hullDps&&(t.hull=Math.max(0,t.hull-c.hullDps*e)),c.moodDps))for(let h of i.passengers)h.lost||(h.mood=ht(h.mood-c.moodDps*e,0,100))}let o=Array.from(i.players.values()).filter(l=>!l.isBot).length,a=Math.min(4,Math.max(2,o+1));if(s&&i.hazards.length<a&&i.rng.chance(.0017*i.route.hazardRate)){let l=["vomit","cabin_fire","hull_breach","power_out","engine_fire","antenna_broken"];(i.route.skyTheme==="arctic"||i.route.danger>=3)&&l.push("wing_ice","wing_ice");let c=i.rng.pick(l);Pl(i,c)}}function Yh(i,e,t){let n=i.hazards.findIndex(l=>l.id===t);if(n===-1)return{ok:!1,message:"\u8BE5\u6545\u969C\u5DF2\u6392\u9664"};let s=i.hazards[n],r=i.config.hazards.types[s.kind],o=e.held?i.items.get(e.held):null;if(r.tool!==null&&o?.kind!==r.tool)return{ok:!1,message:`\u9700\u8981\u624B\u6301\u3010${r.toolLabel}\u3011\u624D\u80FD\u5904\u7406 ${s.label}\uFF01`};i.hazards.splice(n,1),s.kind==="power_out"&&(i.flight.powerOn=!0),s.kind==="cabin_fire"&&i.microwave.state==="burned"&&(i.microwave.state="idle",i.microwave.timer=0),i.flight.repairedCount+=1,i.flight.serviceEarned+=r.reward;let a=s.kind.includes("fire")?"spray":s.kind==="wing_ice"?"hammer":"success";return i.emitEvent(a,`\u6210\u529F\u6392\u9664\u3010${s.label}\u3011\uFF01\u7EF4\u4FEE\u5956\u52B1 +$${r.reward}`,{x:s.x,y:s.y,z:s.z}),{ok:!0,message:`\u5DF2\u6392\u9664 ${s.label} (+$${r.reward})`}}function Kh(i,e,t){if(!e.connected||e.zone!=="cabin"||e.overboard)return;if(e.slapStunTimer>0){e.slapStunTimer=Math.max(0,e.slapStunTimer-t),e.forward=0;return}if(e.botCooldown>0){e.botCooldown-=t,e.forward=0;return}let n=0,s=3.2,r=null,o=i.hazards.find(h=>h.kind==="power_out");if(o&&(n=-.6,s=6.2,r=()=>i.performAction(e.id,{type:"fix_hazard",targetId:o.id})),!r){let h=i.passengers.find(u=>!u.lost&&(u.wandering||!u.buckled&&i.flight.turbulence>.25));h&&(n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"buckle_passenger",targetId:h.id}))}if(!r){let h=i.passengers.find(u=>!u.lost&&u.need&&["coffee","soda","pillow"].includes(u.need.kind));if(h){let u=e.held?i.items.get(e.held):null;if(!u||u.kind!==h.need.kind){u&&i.performAction(e.id,{type:"drop"});let d=i.config.items.items.find(f=>f.kind===h.need.kind);d&&(n=d.x>0?.45:-.45,s=d.z,r=()=>i.performAction(e.id,{type:"grab",item:d.id}))}else n=h.aisleX,s=h.z,r=()=>i.performAction(e.id,{type:"serve_passenger",targetId:h.id})}}let a=n-e.x,l=s-e.z;Math.hypot(a,l)>.42?(e.yaw=Math.atan2(-a,-l),e.forward=.78,e.strafe=0):(e.forward=0,e.strafe=0,r&&(r(),e.botCooldown=1.45))}var Yr=class{constructor(e,t=Date.now()&4294967295){this.config=e,this.rng=Ih(t),this.epoch=Math.floor(this.rng.next()*1e9).toString(16),this.tick=0,this.revision=0,this.transfers=0,this.players=new Map,this.items=new Map,this.passengers=[],this.hazards=[],this.projectiles=[],this.events=[],this.phase="briefing",this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=e.routes.quotas[0],this.currentAirport=e.routes.startAirport,this.routeChoices=this._rollRouteChoices(),this.route=this.routeChoices[0],this.aiCrewEnabled=!0,this.microwave=Il(),this.flight=Cl(this.route,this.day,1,this.currentAirport),this._resetItems()}_rollRouteChoices(){let e=this.config.routes.airports,t=e.filter(l=>l.name!==this.currentAirport),s=[...t.length>=3?t:e].sort((l,c)=>l.danger-c.danger),r=s[0],o=s[Math.floor(s.length/2)],a=s[s.length-1];return[r,o,a].map(l=>({...l}))}_resetItems(){this.items.clear();for(let e of this.config.items.items)this.items.set(e.id,{...e,owner:null,homeX:e.x,homeY:e.y,homeZ:e.z})}emitEvent(e,t=null,n=null){this.events.push({sound:e,toast:t,pos:n,tick:this.tick}),this.events.length>24&&this.events.shift()}spawnSpecificHazard(e,t=null,n=null){return Pl(this,e,t,n)}attachPlayer(e,t,n=!1){if(this.players.has(e)){let l=this.players.get(e);return l.connected=!0,l}let s=this.config.layout.spawns,[r,o]=s[this.players.size%s.length],a={id:e,name:t,isBot:n,x:r,y:0,z:o,yaw:0,pitch:0,forward:0,strafe:0,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1,seq:0,ack:0,connected:!0,held:null,colour:e%this.config.layout.crewPalette.length,zone:"cabin",piloting:!1,overboard:!1,arrestedTimer:0,slapCooldown:0,slapStunTimer:0,toolCooldown:0,botCooldown:0};return this.players.set(e,a),a}detachPlayer(e){let t=this.players.get(e);t&&(t.connected=!1,t.piloting=!1,t.held&&this.performAction(e,{type:"drop"}))}startRoute(e,t=!0){let n=this.routeChoices.find(o=>o.id===e)||this.config.routes.airportsById[e]||this.routeChoices[0];this.route={...n},this.aiCrewEnabled=t,this.cycleFlight=Math.min(this.config.routes.flightsPerCycle,this.cycleFlight+1),this.phase="boarding",this.hazards=[],this.projectiles=[],this.microwave=Il(),this.flight=Cl(this.route,this.day,this.cycleFlight,this.currentAirport),this._resetItems();let s=0,r=this.config.layout.spawns;for(let o of this.players.values()){let[a,l]=r[s%r.length];o.x=a,o.y=0,o.z=l,o.yaw=0,o.pitch=0,o.held=null,o.zone="cabin",o.piloting=!1,o.overboard=!1,o.arrestedTimer=0,s++}t&&!this.players.has(99)?this.attachPlayer(99,"AI\u526F\u4E58 \xB7 \u5C0F\u822A",!0):!t&&this.players.has(99)&&this.players.delete(99),this.passengers=zh(this),this.emitEvent("chime",`\u7B2C ${this.cycleFlight}/3 \u8D9F\uFF1A\u98DE\u5F80 ${this.route.shortName}\uFF01\u9884\u4ED8\u8D27\u8FD0 +$${this.route.upfrontFreight} \u5DF2\u5165\u8D26\uFF0C\u5FEB\u5173\u8231\u95E8\u8D77\u98DE\uFF01`),this.revision++}continueFromDebrief(){if(this.phase!=="debrief")return;let e=this.flight.report;if(e&&e.cycleEnded)if(e.quotaMet){this.cycleIndex+=1;let t=this.config.routes.quotas;this.quota=this.cycleIndex<t.length?t[this.cycleIndex]:Math.round(this.quota*1.45),this.cycleFlight=0,this.day+=1,this.emitEvent("success",`\u606D\u559C\u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F\uFF0C\u65B0\u76EE\u6807 $${this.quota}\uFF01`)}else this.day=1,this.cycleIndex=0,this.cycleFlight=0,this.bankCash=0,this.quota=this.config.routes.quotas[0],this.currentAirport=this.config.routes.startAirport,this.emitEvent("error","\u672A\u5B8C\u6210\u5468\u671F\u914D\u989D\uFF0CTrash Jets \u7834\u4EA7\u91CD\u7EC4\uFF01\u56DE\u5230 Day 1\uFF01");else this.day+=1;this.routeChoices=this._rollRouteChoices(),this.phase="briefing",this.revision++}applyInput(e,t){let n=this.players.get(e);return n?(n.seq=t.seq??n.seq+1,typeof t.yaw=="number"&&Number.isFinite(t.yaw)&&(n.yaw=t.yaw),typeof t.pitch=="number"&&Number.isFinite(t.pitch)&&(n.pitch=ht(t.pitch,-1.28,1.28)),n.forward=ht(t.forward??0,-1,1),n.strafe=ht(t.strafe??0,-1,1),n.crouching=!!t.crouching,n.pilotThrottle=ht(t.pilotThrottle??0,-1,1),n.pilotPitch=ht(t.pilotPitch??0,-1,1),n.pilotRoll=ht(t.pilotRoll??0,-1,1),n.pilotBoost=!!t.pilotBoost,n.pilotBrake=!!t.pilotBrake,!0):!1}getBestInteraction(e){let t=this.players.get(e);if(!t||t.overboard)return null;if(t.arrestedTimer>0)return{type:"hint",label:`\u4F60\u88AB\u4FBF\u8863\u7A7A\u8B66\u62F7\u4F4F\u4E86\uFF01\u5269\u4F59 ${t.arrestedTimer.toFixed(1)} \u79D2`};if(t.piloting)return this.phase==="rollout"?{type:"leave_cockpit",label:"\u{1F6D1} \u8DD1\u9053\u6ED1\u884C\u4E2D\uFF01\u6309\u4F4F [Ctrl / Space] \u5239\u8F66\u505C\u5728\u7EFF\u8272\u533A\u57DF \xB7 [A/D] \u5FAE\u8C03\u65B9\u5411"}:{type:"leave_cockpit",label:"[E] \u79BB\u5EA7 \xB7 [Shift/Ctrl] \u6CB9\u95E8 \xB7 [W/S/A/D] \u59FF\u6001 \xB7 [P] \u81EA\u52A8\u9A7E\u9A76 \xB7 [L] \u8D77\u843D\u67B6 \xB7 [F] \u895F\u7FFC \xB7 [B] \u5E7F\u64AD"};let n=this.config.layout.stations,s=this.config.layout.reach,r=t.held?this.items.get(t.held):null,o=null,a=h=>{o||(o={type:"hint",label:h})},c=(()=>{if(t.held||t.zone!=="cabin")return null;let h=Math.max(s,2.65),u=-Math.sin(t.yaw),d=-Math.cos(t.yaw),f=null,m=1/0;for(let v of this.items.values()){if(v.owner!==null)continue;let p=v.x-t.x,x=v.z-t.z,M=Math.hypot(p,x);if(M>h)continue;let _=M<.05?1:(u*p+d*x)/M;if(M>=.95&&_<.12)continue;let y=M-_*1.45;y<m&&(m=y,f={item:v,d:M,dot:_})}return f})();for(let h of this.hazards)if(h.zone===t.zone&&oi(t,h.x,h.z,2.45)){if(h.tool===null||r?.kind===h.tool)return{type:"fix_hazard",targetId:h.id,label:`\u6309 [E] \u5904\u7406\uFF1A${h.label}`};a(`\u9700\u624B\u6301\u3010${h.toolLabel}\u3011\u5904\u7406 ${h.label}`)}if(c&&(t.pitch<-.32||c.dot>.72&&c.d<1.85))return{type:"grab",item:c.item.id,label:`\u6309 [E] \u62FF\u8D77 ${c.item.name}`};if(oi(t,n.roofHatch.x,n.roofHatch.z,n.roofHatch.reach))return t.zone==="roof"?{type:"toggle_roof",label:"\u6309 [E] \u722C\u56DE\u5BA2\u8231\u5185\u90E8"}:{type:"toggle_roof",label:this.flight.roofHatchOpen?"\u6309 [E] \u722C\u4E0A\u673A\u9876/\u673A\u7FFC\u68C0\u4FEE\uFF08[F] \u5173\u95ED\u8231\u76D6\u9632\u98CE\u6495\uFF09":"\u6309 [E] \u6253\u5F00\u8231\u76D6\u5E76\u722C\u4E0A\u673A\u9876/\u673A\u7FFC"};if(t.zone==="roof")return o||{type:"hint",label:"\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\u5439\u98DE \xB7 \u6CBF\u673A\u8EAB/\u673A\u7FFC\u8D70\u5230\u7EA2\u6807\u6545\u969C\u5904\u7EF4\u4FEE"};if(oi(t,n.pilotSeat.x,n.pilotSeat.z,n.pilotSeat.reach))return{type:"enter_cockpit",label:"\u6309 [E] \u5750\u4E0A\u9A7E\u9A76\u4F4D\u63A7\u5236\u98DE\u673A"};if(oi(t,n.cabinDoor.x,n.cabinDoor.z,n.cabinDoor.reach))return{type:"toggle_door",label:this.flight.doorOpen?"\u6309 [E] \u5173\u95ED\u767B\u673A\u8231\u95E8":"\u6309 [E] \u6253\u5F00\u767B\u673A\u8231\u95E8"};if(oi(t,n.microwave.x,n.microwave.z,n.microwave.reach)){if(this.microwave.state==="ready")return{type:"microwave",label:"\u6309 [E] \u53D6\u51FA\u70ED\u817E\u817E\u7684\u3010\u70ED\u822A\u7A7A\u9910\u3011\uFF01"};if(this.microwave.state==="cooking"){let h=Math.max(0,this.config.items.microwave.cookSeconds-this.microwave.timer);a(`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\u2026 \u5269\u4F59 ${h.toFixed(1)}s`)}else if(r?.kind==="frozen_meal")return{type:"microwave",label:"\u6309 [E] \u5C06\u51B7\u51BB\u822A\u7A7A\u9910\u653E\u5165\u5FAE\u6CE2\u7089 (7s)"}}for(let h of this.passengers)if(!h.lost&&oi(t,h.x,h.z,2.05)){if(h.need&&r&&r.kind===h.need.kind)return{type:"serve_passenger",targetId:h.id,label:`\u6309 [E] \u7ED9 ${h.seatLabel} ${h.name} \u9001\u4E0A ${h.need.label} (+$${h.need.reward})`};if(r?.kind==="duct_tape"&&!h.taped)return{type:"tape_passenger",targetId:h.id,label:`\u6309 [E] \u7528\u94F6\u8272\u80F6\u5E26\u628A ${h.seatLabel} ${h.name} \u7F20\u6B7B\u5728\u5EA7\u4F4D\u4E0A`};if(!h.buckled||h.wandering)return{type:"buckle_passenger",targetId:h.id,label:`\u6309 [E] \u4E3A ${h.seatLabel} ${h.name} \u7CFB\u7D27\u5B89\u5168\u5E26 (+$20)`};h.stolenCash>0&&a(`${h.seatLabel} \u9B3C\u795F\u4E58\u5BA2\u85CF\u4E86 $${h.stolenCash}\uFF01\u6309 [R] \u6247\u4ED6\u5DF4\u638C\u8FFD\u56DE\uFF01`)}if(t.held){for(let h of this.players.values())if(h.id!==t.id&&!h.held&&h.zone===t.zone&&!h.overboard&&oi(t,h.x,h.z,this.config.layout.giveReach))return{type:"give",target:h.id,label:`\u6309 [G] \u628A ${r.name} \u9012\u7ED9 ${h.name}`}}return c?{type:"grab",item:c.item.id,label:`\u6309 [E] \u62FF\u8D77 ${c.item.name}`}:o}performAction(e,t){let n=this.players.get(e);if(!n)return{ok:!1,message:"\u73A9\u5BB6\u4E0D\u5728\u673A\u8231"};let s=t.type;if(s==="start_route")return this.startRoute(t.routeId,t.aiCrewEnabled??this.aiCrewEnabled),{ok:!0,message:"\u822A\u7EBF\u5DF2\u5F00\u542F"};if(s==="continue_debrief")return this.continueFromDebrief(),{ok:!0,message:"\u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5"};if(n.overboard)return{ok:!1,message:"\u4F60\u5DF2\u6389\u51FA\u673A\u5916\uFF0C\u89C2\u6218\u81F3\u672C\u8D9F\u964D\u843D\uFF01"};if(n.arrestedTimer>0)return{ok:!1,message:"\u88AB\u7A7A\u8B66\u62F7\u4F4F\u4E2D\uFF0C\u6682\u65F6\u52A8\u5F39\u4E0D\u5F97\uFF01"};if(s==="toggle_autopilot")return Nh(this,n);if(s==="toggle_gear")return Fh(this,n);if(s==="toggle_flaps")return Oh(this,n);if(s==="pa_announce")return Uh(this,n);if(s==="slap")return Wh(this,n);if(s==="use_tool")return Xh(this,n);if(s==="enter_cockpit"){if(Array.from(this.players.values()).some(o=>o.id!==n.id&&o.piloting))return{ok:!1,message:"\u9A7E\u9A76\u4F4D\u5DF2\u6709\u4EBA\u5C31\u5EA7\uFF01"};let r=this.config.layout.stations.pilotSeat;return n.piloting=!0,n.x=r.x,n.z=r.z,n.yaw=0,n.pitch=-.04,{ok:!0,message:"\u5DF2\u5C31\u5EA7\u9A7E\u9A76\u4F4D\uFF01Shift \u52A0\u901F\uFF0CS \u62AC\u8F6E\uFF0CP \u81EA\u52A8\u9A7E\u9A76"}}if(s==="leave_cockpit")return n.piloting=!1,n.x=0,n.z=-5.65,{ok:!0,message:"\u5DF2\u79BB\u5F00\u9A7E\u9A76\u4F4D"};if(s==="toggle_door")return this.flight.doorOpen=!this.flight.doorOpen,this.emitEvent("thud",this.flight.doorOpen?"\u767B\u673A\u8231\u95E8\u5DF2\u6253\u5F00\uFF01":"\u767B\u673A\u8231\u95E8\u5DF2\u9501\u95ED\uFF01"),{ok:!0,message:this.flight.doorOpen?"\u8231\u95E8\u5DF2\u6253\u5F00":"\u8231\u95E8\u5DF2\u9501\u95ED"};if(s==="close_roof_hatch")return this.flight.roofHatchTorn?{ok:!1,message:"\u8231\u76D6\u5DF2\u88AB\u72C2\u98CE\u6495\u98DE\u4E86\uFF01"}:(this.flight.roofHatchOpen=!1,this.flight.roofHatchOpenSec=0,this.emitEvent("click","\u5DF2\u968F\u624B\u5173\u95ED\u673A\u9876\u8231\u76D6\uFF01"),{ok:!0,message:"\u673A\u9876\u8231\u76D6\u5DF2\u5173\u95ED"});if(s==="toggle_roof")return n.zone==="cabin"?(this.flight.roofHatchOpen=!0,n.zone="roof",n.x=0,n.z=5.4,n.y=this.config.layout.roofBounds.y,this.emitEvent("whoosh","\u5DF2\u722C\u4E0A\u673A\u9876\uFF01\u6309 [F] \u968F\u624B\u5173\u8231\u76D6\uFF0C\u6309\u4F4F [C] \u8E72\u4E0B\u9632\u4FA7\u98CE\uFF01")):(n.zone="cabin",n.x=0,n.z=6,n.y=0,this.flight.roofHatchTorn||(this.flight.roofHatchOpen=!1),this.emitEvent("click","\u5DF2\u5B89\u5168\u722C\u56DE\u5BA2\u8231\u5E76\u987A\u624B\u5173\u597D\u8231\u76D6\uFF01")),{ok:!0,message:n.zone==="roof"?"\u5230\u8FBE\u673A\u9876":"\u8FD4\u56DE\u5BA2\u8231"};if(s==="microwave")return $h(this,n);if(s==="serve_passenger")return Hh(this,n,t.targetId);if(s==="buckle_passenger")return Gh(this,n,t.targetId);if(s==="tape_passenger")return Vh(this,n,t.targetId);if(s==="fix_hazard")return Yh(this,n,t.targetId);if(s==="grab"){if(n.held)return{ok:!1,message:"\u53CC\u624B\u5DF2\u7ECF\u62FF\u7740\u4E1C\u897F\u4E86"};let r=this.items.get(t.item);if(!r||r.owner!==null)return{ok:!1,message:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70"};if(r.infinite){let o=`${r.id}_${this.tick}_${e}`;this.items.set(o,{...r,id:o,infinite:!1,owner:e}),n.held=o}else r.owner=e,n.held=r.id;return this.emitEvent("pickup"),this.revision++,{ok:!0,message:`\u62FF\u8D77\u4E86 ${r.name}`}}if(s==="drop"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};let r=this.items.get(n.held);if(r){let o=n.x-Math.sin(n.yaw)*.68,a=n.z-Math.cos(n.yaw)*.68,l=null;if(n.zone==="cabin"){for(let h of this.config.layout.counters)if(Math.abs(o-h.x)<=h.width/2+.2&&Math.abs(a-h.z)<=h.depth/2+.2){l=h;break}}r.owner=null,l?(r.x=ht(o,l.x-l.width/2+.1,l.x+l.width/2-.1),r.y=l.height+.08,r.z=ht(a,l.z-l.depth/2+.1,l.z+l.depth/2-.1)):n.zone==="cabin"&&Fs(o,a,this.config.layout)?(r.x=o,r.y=.16,r.z=a):n.zone==="cabin"?(r.x=n.x,r.y=.16,r.z=n.z):(r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ);let c=Array.from(this.items.values()).filter(h=>h.category==="service"&&!h.infinite&&h.owner===null);c.length>18&&this.items.delete(c[0].id),this.emitEvent("click",`\u5DF2\u653E\u4E0B ${r.name}`,{x:r.x,y:r.y,z:r.z})}return n.held=null,this.revision++,{ok:!0,message:"\u7269\u54C1\u5DF2\u653E\u4E0B"}}if(s==="throw"){if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u53EF\u6295\u63B7\u7269\u54C1"};let r=this.items.get(n.held),o=ht(t.charge??.6,.25,1)*9.5;return n.held=null,r&&(r.owner=-1,this.projectiles.push({id:`proj_${this.tick}_${e}`,kind:r.kind,itemId:r.id,ownerId:e,zone:n.zone,x:n.x-Math.sin(n.yaw)*.45,y:n.y+1.38,z:n.z-Math.cos(n.yaw)*.45,vx:-Math.sin(n.yaw)*Math.cos(n.pitch)*o,vy:Math.sin(n.pitch)*o+2.4,vz:-Math.cos(n.yaw)*Math.cos(n.pitch)*o,age:0}),this.emitEvent("whoosh",`\u629B\u51FA\u4E86 ${r.name}\uFF01`)),{ok:!0,message:"\u5DF2\u6295\u63B7"}}if(s==="give"){let r=this.players.get(t.target);if(!n.held)return{ok:!1,message:"\u624B\u91CC\u6CA1\u6709\u7269\u54C1"};if(!r||r.id===e||r.held||r.overboard)return{ok:!1,message:"\u961F\u53CB\u6682\u65F6\u65E0\u6CD5\u63A5\u6536"};let o=this.items.get(n.held);return r.held=n.held,n.held=null,o.owner=r.id,this.transfers++,this.revision++,this.emitEvent("success",`\u5DF2\u5C06 ${o.name} \u9012\u7ED9 ${r.name}`),{ok:!0,message:`\u5DF2\u9012\u7ED9 ${r.name}`}}return{ok:!1,message:"\u672A\u77E5\u64CD\u4F5C"}}step(){this.tick++;let e=this.config.layout.step;for(let n of this.players.values())n.slapCooldown>0&&(n.slapCooldown=Math.max(0,n.slapCooldown-e)),n.slapStunTimer>0&&(n.slapStunTimer=Math.max(0,n.slapStunTimer-e)),n.toolCooldown>0&&(n.toolCooldown=Math.max(0,n.toolCooldown-e)),n.arrestedTimer>0&&(n.arrestedTimer=Math.max(0,n.arrestedTimer-e));this.aiCrewEnabled&&this.players.has(99)&&this.phase!=="briefing"&&this.phase!=="debrief"&&Kh(this,this.players.get(99),e);let t=Array.from(this.players.values());for(let n of t)Ph(n,e,this.config.layout,this.flight,t,this.tick).fellOff&&!n.overboard&&(n.overboard=!0,n.held&&this.performAction(n.id,{type:"drop"}),this.emitEvent("alarm",`\u60E8\u4E86\uFF01${n.name} \u88AB\u9AD8\u7A7A\u72C2\u98CE\u5439\u4E0B\u673A\u7FFC\uFF01\u8FDB\u5165\u5916\u90E8\u89C2\u6218\u89C6\u89D2\u76F4\u81F3\u843D\u5730\uFF01`)),n.ack=n.seq;Lh(this,e),!(this.phase==="briefing"||this.phase==="debrief")&&(Bh(this,e),this.phase!=="debrief"&&(kh(this,e),qh(this,e)))}snapshot(){let e=this.events.splice(0,this.events.length);return{type:"state",epoch:this.epoch,tick:this.tick,phase:this.phase,day:this.day,cycleFlight:this.cycleFlight,bankCash:this.bankCash,quota:this.quota,currentAirport:this.currentAirport,routeChoices:this.routeChoices,route:this.route,microwave:{...this.microwave},flight:{...this.flight},players:Array.from(this.players.values()).map(t=>({id:t.id,name:t.name,isBot:t.isBot,x:Number(t.x.toFixed(4)),y:Number(t.y.toFixed(4)),z:Number(t.z.toFixed(4)),yaw:Number(t.yaw.toFixed(4)),pitch:Number(t.pitch.toFixed(4)),crouching:t.crouching,ack:t.ack,connected:t.connected,held:t.held,colour:t.colour,zone:t.zone,piloting:t.piloting,overboard:t.overboard,arrestedTimer:Number(t.arrestedTimer.toFixed(2)),slapStunTimer:Number(t.slapStunTimer.toFixed(2)),moving:!!(t.forward||t.strafe)})),items:Array.from(this.items.values()).map(t=>({...t})),passengers:this.passengers.map(t=>({...t,need:t.need?{...t.need}:null})),hazards:this.hazards.map(t=>({...t})),projectiles:this.projectiles.map(t=>({...t})),transfers:this.transfers,revision:this.revision,events:e}}};var Wi=class{constructor(){this._stateListeners=[],this._resultListeners=[],this._statusListeners=[]}onState(e){this._stateListeners.push(e)}onResult(e){this._resultListeners.push(e)}onStatus(e){this._statusListeners.push(e)}_emitState(e){for(let t of this._stateListeners)t(e)}_emitResult(e){for(let t of this._resultListeners)t(e)}_emitStatus(e){for(let t of this._statusListeners)t(e)}};var Kr=class extends Wi{constructor(e,t="\u673A\u957F \xB7 \u4F60"){super(),this.config=e,this.selfId=1,this.world=new Yr(e),this.world.attachPlayer(this.selfId,t,!1),this._timer=null}async connect(){this._emitStatus({connected:!0,mode:"local",label:"\u672C\u5730\u5355\u673A \xB7 20Hz \u6743\u5A01\u4EFF\u771F",latencyMs:0}),this._emitState(this.world.snapshot());let e=Math.round(this.config.layout.step*1e3);return this._timer=setInterval(()=>{this.world.step(),this._emitState(this.world.snapshot())},e),{selfId:this.selfId,layout:this.config.layout}}sendInput(e){this.world.applyInput(this.selfId,e)}sendAction(e){let t=this.world.performAction(this.selfId,e);return this._emitResult(t),this._emitState(this.world.snapshot()),t}getInteractionHint(){return this.world.getBestInteraction(this.selfId)}disconnect(){this._timer&&clearInterval(this._timer),this._timer=null}};var Hf=new Set(["boarding","takeoff","cruise","approach","rollout","debrief"]),Gf=new Set(["runway","crash","water","overrun","missed_approach","timeout"]),Vf=["throttle","speedKmh","altitudeM","verticalSpeedMps","pitchDeg","rollDeg","headingOffsetKm","lateralOffsetM","distanceRemainingKm","thresholdDistanceM","totalDistanceKm","runwayLengthM","runwayPosM","brakeZoneStartM","brakeZoneEndM","hull","elapsedSec","servedCount","targetServeCount","goArounds"],Wf=["doorOpen","braking","autopilot","gearDown","flapsDown","bellyLanding","paused","serviceEnabled"],Ll=new Set(["grab","drop","give","enter_cockpit","leave_cockpit","toggle_door","toggle_autopilot","toggle_gear","restart_flight","microwave","serve_passenger"]);function Xi(i){let e=i?.flight;if(i?.protocol!==2||!/^[a-f0-9]{32}$/.test(i?.runId||"")||typeof i?.epoch!="string"||!Hf.has(i.phase)||!Number.isSafeInteger(i.tick)||i.tick<0||!Number.isSafeInteger(i.revision)||i.revision<0||!Array.isArray(i.players)||i.players.length>6||!Array.isArray(i.items)||!i.route||typeof i.route.id!="string"||!e||Vf.some(n=>typeof e[n]!="number"||!Number.isFinite(e[n]))||Wf.some(n=>typeof e[n]!="boolean")||!i.capabilities||!Array.isArray(i.capabilities.actions)||i.capabilities.actions.some(n=>!Ll.has(n))||!Array.isArray(i.passengers)||!Array.isArray(i.events)||!i.microwave||!["idle","cooking","ready"].includes(i.microwave.state)||!Number.isFinite(i.microwave.timer))throw new Error("V2 \u673A\u8231\u72B6\u6001\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762");let t=new Set;for(let n of i.players){if(!Number.isSafeInteger(n.id)||n.id<=0||t.has(n.id)||typeof n.piloting!="boolean"||![n.x,n.z,n.yaw,n.pitch].every(Number.isFinite))throw new Error("V2 \u6210\u5458\u72B6\u6001\u4E0D\u517C\u5BB9");t.add(n.id)}if(!(e.pilotId===null||t.has(e.pilotId))||i.players.some(n=>n.piloting!==(n.id===e.pilotId)))throw new Error("V2 \u9A7E\u9A76\u5E2D\u72B6\u6001\u4E0D\u517C\u5BB9");if(i.phase==="debrief"&&(!e.report||!Gf.has(e.report.outcome)||!["S","A","B","F"].includes(e.report.grade)))throw new Error("V2 \u7ED3\u7B97\u4E0D\u5B8C\u6574");return{...i,routeChoices:[],currentAirport:i.route.name,day:1,cycleFlight:1,bankCash:0,quota:0,hazards:[],projectiles:[],players:i.players.map(n=>({y:0,zone:"cabin",crouching:!1,isBot:!1,overboard:!1,arrestedTimer:0,slapStunTimer:0,...n})),items:i.items.map(n=>({category:"tool",color:"#facc15",...n})),flight:{roofHatchOpen:!1,roofHatchTorn:!1,roofHatchOpenSec:0,boost:!1,turbulence:0,skyHazard:null,powerOn:!0,seatbeltSign:!0,...e}}}var Xf="flight-coop-v1.0",tn=()=>{throw new Error("\u914D\u9910\u5B9E\u9A8C\u534F\u8BAE\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4")},Zr=i=>typeof i=="number"&&Number.isFinite(i);function Zh(i){(i?.protocol!==3||i.capabilities?.revision!==Xf||i.capabilities.meals!==!0||i.flight?.serviceEnabled!==!0||i.flight.targetServeCount!==2||!Array.isArray(i.items)||i.items.length!==6||!Array.isArray(i.passengers)||i.passengers.length!==2||!i.service||!["preflight","open","paused","closed"].includes(i.service.window)||i.service.ordersTotal!==2||!Number.isInteger(i.service.completed)||i.service.completed<0||i.service.completed>2)&&tn();let e=Xi({...i,protocol:2}),t=new Map(e.players.map(c=>[c.id,c])),n=new Set,s=[];for(let c of e.items)(typeof c.id!="string"||n.has(c.id)||!["world","held","microwave","served"].includes(c.location)||typeof c.heated!="boolean"||![c.x,c.y,c.z].every(Zr)||!(c.owner===null||t.has(c.owner))||(c.location==="held"?c.owner===null||t.get(c.owner)?.held!==c.id:c.owner!==null))&&tn(),n.add(c.id),["meal_1","meal_2"].includes(c.id)?(c.kind!==(c.heated?"hot_meal":"meal")&&tn(),s.push(c)):(["microwave","served"].includes(c.location)||c.heated)&&tn();(s.length!==2||e.players.some(c=>c.held!==null&&!e.items.some(h=>h.id===c.held&&h.owner===c.id)))&&tn();let r=i.microwave;(r.durationSec!==10||!Zr(r.timer)||r.timer<0||r.timer>10||!Zr(r.remainingSec)||r.remainingSec<0||r.remainingSec>10)&&tn();let o=s.filter(c=>c.location==="microwave");r.state==="idle"?(r.itemId!==null||r.timer!==0||r.remainingSec!==0||o.length)&&tn():((o.length!==1||o[0].id!==r.itemId)&&tn(),r.state==="cooking"&&(o[0].heated||Math.abs(r.remainingSec-(10-r.timer))>1e-6)&&tn(),r.state==="ready"&&(!o[0].heated||r.timer!==10||r.remainingSec!==0)&&tn());let a=new Set;for(let c of i.passengers)(!["pax_1","pax_2"].includes(c.id)||a.has(c.id)||typeof c.served!="boolean"||![c.x,c.y,c.z,c.reach].every(Zr)||c.reach!==1.85||(c.served?c.need!==null:c.need?.kind!=="hot_meal"))&&tn(),a.add(c.id);let l=i.passengers.filter(c=>c.served).length;return(l!==i.service.completed||l!==i.flight.servedCount||l!==s.filter(c=>c.location==="served").length)&&tn(),i.phase==="debrief"&&(i.flight.report?.servedCount!==l||i.flight.report?.targetServeCount!==2||i.flight.report?.serviceEnabled!==!0)&&tn(),{...e,protocol:3,items:e.items.map(c=>({...c,kind:c.kind==="meal"?"frozen_meal":c.kind})),passengers:i.passengers.map(c=>({...c,bounceY:0,seatX:c.x,wandering:!1,lost:!1,buckled:!0,taped:!1,slapStunTimer:0,stolenCash:0,expression:c.served?"happy":"neutral",bubbleText:c.served?`\u2705 ${c.seatLabel} \u5DF2\u9001\u8FBE`:`\u{1F371} ${c.seatLabel} \u7B49\u70ED\u9910`}))}}var Rn={revision:"flight-maintenance-v1.0",protocol:4,roomGame:"flight_maintenance",mode:"cloud-flight",releaseFlag:"HUB_FLIGHT_V4_ENABLED",defaultEnabled:!1,drivingBase:"flight-v2.0",layout:{width:5,length:15,radius:.23,speed:2.25},routeId:"flatville",routeDistanceKm:12,inputFields:["forward","pilotBrake","pilotPitch","pilotRoll","pilotThrottle","pitch","runId","seq","strafe","type","yaw"],actions:{grab:{fields:["actionId","item","runId","type"]},drop:{fields:["actionId","runId","type"]},give:{fields:["actionId","runId","target","type"]},enter_cockpit:{fields:["actionId","runId","type"]},leave_cockpit:{fields:["actionId","runId","type"]},toggle_door:{fields:["actionId","runId","type"]},toggle_autopilot:{fields:["actionId","runId","type"]},toggle_gear:{fields:["actionId","runId","type"]},restart_flight:{fields:["actionId","runId","type"]},repair_hazard:{fields:["actionId","hazardId","runId","type"]}},capabilities:{driving:!0,maintenance:!0,meals:!1,crewModels:!1,revision:"flight-maintenance-v1.0"},inventory:{coffee:"coffee",water:"bottle",meal:"meal",parcel:"parcel",pillow:"pillow",wrench:"wrench"},itemLocations:["world","held"],hazard:{id:"leak_1",kind:"cabin_leak",label:"\u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34",tool:"wrench",toolLabel:"\u6273\u624B",x:.55,y:.6,z:2.75,reach:2,hullDps:.2},triggerCruiseSec:10,hazardLimit:1,maintenanceFields:{state:"waiting|active|repaired|ended",planned:"1",spawned:"0|1",repaired:"0|1",cruiseSec:"effective unpaused cruise seconds [0,10]",triggerSec:"10"},repairPolicy:"Only connected non-pilot, in cruise or approach, unpaused, active leak_1, holding owned wrench, horizontal range <=2m, facing dot >=.25 and clear line of sight. Instant server transaction; tool retained; duplicate is ALREADY_REPAIRED.",newErrors:["MAINTENANCE_NOT_OPEN","MAINTENANCE_PAUSED","HAZARD_NOT_FOUND","WRONG_TOOL","ALREADY_REPAIRED"],lifecycle:"One fault per run. Timer and damage stop when paused or debrief. Reconnect grace 10s preserves item; expiry drops to safe recoverable world point. Restart host-only in debrief resets tool, hazard, timers, ownership and runId.",reportFields:["maintenanceEnabled","hazardsFixed","hazardsTotal","plannedHazards"],grading:"Original driving grade/outcome retained; maintenance counts reported independently; no money or meal service in this experiment.",disabled:["slap","throw","use_tool","jump","toggle_seatbelt","select_route","buy_auto_mop","microwave","serve_passenger","overboard","weather","economy"]};var qf=Rn.revision,Jr=new Set(Object.keys(Rn.actions)),xn=()=>{throw new Error("\u7EF4\u4FEE\u5B9E\u9A8C\u534F\u8BAE\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4")},jt=(i,e,t)=>typeof i=="number"&&Number.isFinite(i)&&i>=e&&i<=t,Jh=i=>Number.isInteger(i)&&i>=0&&i<=1;function Qh(i){(!i||Object.keys(Rn.layout).some(e=>i[e]!==Rn.layout[e])||!Array.isArray(i.colliders)||i.colliders.length>64||!i.stations)&&xn();for(let e of i.colliders)(!jt(e.x,-2.5,2.5)||!jt(e.z,-7.5,7.5)||!jt(e.width,.01,5)||!jt(e.depth,.01,15))&&xn();for(let e of["pilotSeat","cabinDoor","microwave"]){let t=i.stations[e];(!t||!jt(t.x,-2.5,2.5)||!jt(t.y,0,2.65)||!jt(t.z,-7.5,7.5)||!jt(t.reach,.1,3))&&xn()}return i}function jh(i){let e=i?.capabilities,t=i?.maintenance,n=i?.flight;(i?.protocol!==4||e?.revision!==qf||e.driving!==!0||e.maintenance!==!0||e.meals!==!1||e.crewModels!==!1||!Array.isArray(e.actions)||e.actions.length!==Jr.size||new Set(e.actions).size!==e.actions.length||e.actions.some(l=>!Jr.has(l))||Object.keys(e).some(l=>!["driving","maintenance","meals","crewModels","revision","actions"].includes(l))||i.route?.id!==Rn.routeId||i.route?.skyTheme!=="sunny"||i.route?.distanceKm!==12||!t||t.planned!==1||!Jh(t.spawned)||!Jh(t.repaired)||t.repaired>t.spawned||t.triggerSec!==10||!jt(t.cruiseSec,0,10)||t.spawned===1&&t.cruiseSec!==10||t.spawned===0&&t.cruiseSec>=10||!n||n.maintenanceEnabled!==!0||n.hazardsFixed!==t.repaired||n.hazardsTotal!==t.spawned||n.plannedHazards!==1||n.serviceEnabled!==!1||n.servedCount!==0||n.targetServeCount!==0||i.microwave?.state!=="idle"||i.microwave?.timer!==0||!Array.isArray(i.passengers)||i.passengers.length!==0||!Array.isArray(i.events)||i.events.length!==0||!Array.isArray(i.hazards)||i.hazards.length!==t.spawned-t.repaired||!Array.isArray(i.items)||i.items.length!==6||!Array.isArray(i.players))&&xn();let s=t.repaired?"repaired":i.phase==="debrief"?"ended":t.spawned?"active":"waiting";t.state!==s&&xn();for(let l of i.hazards)(!l||Object.keys(Rn.hazard).some(c=>l[c]!==Rn.hazard[c]))&&xn();let r=Xi({...i,protocol:2,capabilities:{...e,actions:e.actions.filter(l=>l!=="repair_hazard")}}),o=new Map(i.players.map(l=>[l.id,l])),a=new Map;for(let l of i.items)(!l||!Object.hasOwn(Rn.inventory,l.id)||a.has(l.id)||l.kind!==Rn.inventory[l.id]||typeof l.name!="string"||!l.name.length||l.name.length>80||!jt(l.x,-2.3,2.3)||!jt(l.z,-7.3,7.3)||!jt(l.y,0,2.65)||!["world","held"].includes(l.location)||!(l.owner===null||Number.isSafeInteger(l.owner)&&o.has(l.owner))||l.owner!==null!=(l.location==="held"))&&xn(),a.set(l.id,l);for(let l of i.players)(typeof l.name!="string"||l.name.length>150||typeof l.connected!="boolean"||l.y!==0||!jt(l.x,-2.3,2.3)||!jt(l.z,-7.3,7.3)||!Number.isSafeInteger(l.ack)||l.ack<0||l.ack>=2**31||!(l.held===null||a.has(l.held))||l.held!==null&&a.get(l.held).owner!==l.id)&&xn();for(let l of a.values()){let c=i.players.filter(h=>h.held===l.id);(c.length!==(l.owner===null?0:1)||l.owner!==null&&c[0]?.id!==l.owner)&&xn()}if(i.phase==="debrief"){let l=n.report;(n.paused||l?.maintenanceEnabled!==!0||l.hazardsFixed!==t.repaired||l.hazardsTotal!==t.spawned||l.plannedHazards!==1)&&xn()}else n.report!==null&&xn();return{...r,protocol:4,capabilities:e,maintenance:{...t},hazards:i.hazards.map(l=>({...l}))}}var Yf={replaced:"\u8D26\u53F7\u5DF2\u5728\u5176\u4ED6\u7A97\u53E3\u8FDB\u5165\u673A\u8231\uFF0C\u8BF7\u6BCF\u4EBA\u4F7F\u7528\u72EC\u7ACB\u8D26\u53F7",access_denied:"\u767B\u5F55\u6216\u623F\u95F4\u6743\u9650\u5DF2\u5931\u6548\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4",unavailable:"\u8BA4\u8BC1\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"},Kf=.05,Qr=class extends Wi{constructor(e,t,n={}){if(super(),this.cabinConfig=e,this.gameConfig=t,this.connectTimeoutMs=n.connectTimeoutMs??8e3,this.ticketTimeoutMs=n.ticketTimeoutMs??2e4,this.selfId=e.self,this.protocol=e.protocol??(e.mode==="cloud-flight"?2:1),[3,4].includes(this.protocol)&&e.mode!=="cloud-flight")throw new Error("\u5B9E\u9A8C\u623F\u914D\u7F6E\u4E0D\u517C\u5BB9");if(![1,2,3,4].includes(this.protocol)||e.mode&&e.mode!==(this.protocol!==1?"cloud-flight":"cloud-training"))throw new Error("\u623F\u95F4\u4E0E\u5BA2\u6237\u7AEF\u7248\u672C\u4E0D\u517C\u5BB9");this.nextActionId=1,this.pendingActions=new Map,this.ws=null,this.ended=!1,this.welcomed=!1,this.lastSnapshot=null,this.pending=[],this.predicted=null,this.rendered=new Map}_status(e,t=!1,n={}){this._emitStatus({mode:"cloud",connected:t,label:e,latencyMs:null,...n})}async connect(){if(this.ws||this.ticketController)throw new Error("\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u65B0\u8FDE\u63A5");this._status("\u6B63\u5728\u7533\u8BF7\u767B\u673A\u7968\u636E\u2026",!1,{startupStage:"ticket"}),this.ticketController=new AbortController;let e=setTimeout(()=>this.ticketController.abort(),this.ticketTimeoutMs),t;try{let n=document.querySelector("#session-form input[name=csrfmiddlewaretoken]")?.value;if(!n)throw new Error("\u7F3A\u5C11\u767B\u5F55\u9A8C\u8BC1\u4FE1\u606F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4");let s=await fetch(this.cabinConfig.ticketUrl,{method:"POST",credentials:"same-origin",redirect:"error",headers:{"X-CSRFToken":n},signal:this.ticketController.signal});if(!s.ok)throw new Error(`\u767B\u673A\u9A8C\u8BC1\u5931\u8D25 (${s.status})\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4\u91CD\u8BD5`);if(t=await s.json(),t.protocol!==this.protocol||typeof t.ticket!="string")throw new Error("\u8054\u673A\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u9875\u9762")}catch(n){this.ended=!0;let s=n.name==="AbortError"?"\u767B\u673A\u9A8C\u8BC1\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5":n.message;throw this._status(s),new Error(s)}finally{clearTimeout(e)}if(this.ended)throw new Error("\u8FDE\u63A5\u5DF2\u53D6\u6D88");return new Promise((n,s)=>{let r=!1,o=l=>{r||(r=!0,this.ended=!0,this._clearTimers(),this._status(l),this.ws?.close(),s(new Error(l)))};this.cancelConnect=()=>o("\u8FDE\u63A5\u5DF2\u53D6\u6D88"),this.connectTimer=setTimeout(()=>o("\u673A\u8231\u63E1\u624B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),this.connectTimeoutMs);let a=location.protocol==="https:"?"wss:":"ws:";this._status("\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",!1,{startupStage:"socket"}),this.ws=new WebSocket(`${a}//${location.host}${this.cabinConfig.socketPath}`),this.ws.onopen=()=>{this.ended||(this._status("\u6B63\u5728\u8FDE\u63A5\u540C\u8231\u673A\u7EC4\u2026",!1,{startupStage:"handshake"}),this.ws.send(JSON.stringify({type:"hello",protocol:this.protocol,ticket:t.ticket})))},this.ws.onmessage=({data:l})=>{let c;try{c=JSON.parse(l)}catch{return}if(!(!c||typeof c!="object"||this.ended)){if(c.type==="session_end"){this.endReason=c.reason||"ended";let h=Yf[this.endReason]||"\u672C\u6B21\u8FDE\u63A5\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u8FD4\u56DE\u673A\u7EC4\u5BA4";if(!r){o(h);return}this.ended=!0,this._clearTimers(),this.pending=[],this._status(h,!1,{terminal:!0,reason:this.endReason}),this.ws.close();return}if(c.type==="welcome"&&!r){if(c.protocol!==this.protocol||c.self!==this.selfId||!c.layout||!Array.isArray(c.state?.players)||!Array.isArray(c.state?.items)){o("\u673A\u8231\u6570\u636E\u6216\u7248\u672C\u4E0D\u517C\u5BB9\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5");return}if(this.protocol===4)try{Qh(c.layout)}catch(h){o(h.message);return}this.layout=c.layout;try{this._acceptState(c.state)}catch(h){o(h.message);return}this.welcomed=!0,r=!0,clearTimeout(this.connectTimer),this._status(this._roomLabel(),!0),this._startPing(),n({selfId:this.selfId,layout:this.layout,protocol:this.protocol});return}if(this.welcomed)if(c.type==="state"&&Array.isArray(c.players)&&Array.isArray(c.items))try{this._acceptState(c)}catch(h){this._status(h.message),this.disconnect()}else if(c.type==="result")if(this.protocol===1||c.actionId===null)this._emitResult(c);else{let h=this.pendingActions.get(c.actionId);h&&h.runId===c.runId&&h.type===c.actionType&&(this.pendingActions.delete(c.actionId),this._emitResult(c))}else c.type==="pong"&&c.time===this.pingSentAt&&this._status(this._roomLabel(),!0,{latencyMs:Math.max(0,Math.round(performance.now()-c.time))})}},this.ws.onerror=()=>{r||o("\u673A\u8231\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},this.ws.onclose=()=>{if(this._clearTimers(),!r){o("\u8FDE\u63A5\u5728\u767B\u673A\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5");return}this.ended=!0,this.pending=[],this.endReason||this._status("\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u70B9\u51FB\u91CD\u65B0\u8FDE\u63A5")}})}_clearTimers(){clearTimeout(this.connectTimer),clearInterval(this.pingTimer)}_roomLabel(){return`${this.protocol===4?"\u7EF4\u4FEE\u5B9E\u9A8C":this.protocol===3?"\u914D\u9910\u5B9E\u9A8C":this.protocol===2?"\u77ED\u9014\u822A\u73ED":"\u4E91\u7AEF\u8BAD\u7EC3"} \xB7 \u623F\u95F4 ${this.cabinConfig.code}`}_startPing(){let e=()=>{if(!this.ended){if(performance.now()-this.lastStateAt>8e3){this.endReason="stale",this._status("\u540C\u6B65\u8D85\u65F6\uFF0C\u5DF2\u6682\u505C\u64CD\u4F5C\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5"),this.disconnect();return}this.pingSentAt=performance.now(),this._send({type:"ping",time:this.pingSentAt})}};e(),this.pingTimer=setInterval(e,3e3)}_send(e){return this.ended||!this.welcomed||this.ws?.readyState!==WebSocket.OPEN||this.ws.bufferedAmount>=32768?!1:(this.ws.send(JSON.stringify(e)),!0)}canSendInput(){return!this.ended&&this.welcomed&&performance.now()-this.lastStateAt<1200}sendInput(e){if(!this.canSendInput())return!1;let t={type:"input",seq:e.seq,forward:e.forward??0,strafe:e.strafe??0,yaw:e.yaw??0,pitch:e.pitch??0};return this.protocol!==1&&Object.assign(t,{runId:this.lastSnapshot.runId,pilotThrottle:e.pilotThrottle??0,pilotPitch:e.pilotPitch??0,pilotRoll:e.pilotRoll??0,pilotBrake:e.pilotBrake??!1}),this._send(t)?(this.pending.push(t),this.pending.length>100&&this.pending.shift(),this._predict(this.predicted,t),!0):!1}sendAction(e){if(!this.canSendInput())return!1;if(this.protocol!==1){if(!(this.protocol===4?Jr:Ll).has(e.type)||!this.lastSnapshot.capabilities.actions.includes(e.type)||this.pendingActions.size>=64||this.nextActionId>=2**31)return!1;let t={type:e.type,actionId:this.nextActionId,runId:this.lastSnapshot.runId};if(e.type==="grab"){if(typeof e.item!="string")return!1;t.item=e.item}if(e.type==="give"){if(!Number.isInteger(e.target))return!1;t.target=e.target}if(e.type==="serve_passenger"){if(typeof e.targetId!="string")return!1;t.targetId=e.targetId}if(e.type==="repair_hazard"){if(typeof e.hazardId!="string"||e.hazardId.length<1||e.hazardId.length>64)return!1;t.hazardId=e.hazardId}return this._send(t)?(this.pendingActions.set(t.actionId,t),this.nextActionId++,!0):!1}return e.type==="grab"&&typeof e.item=="string"?this._send({type:"grab",item:e.item}):e.type==="drop"?this._send({type:"drop"}):e.type==="give"&&Number.isInteger(e.target)?this._send({type:"give",target:e.target}):!1}_acceptState(e){this.protocol!==1&&this.lastSnapshot&&e.runId!==this.lastSnapshot.runId&&(this.pending=[],this.rendered.clear(),this.pendingActions.clear()),this.lastStateAt=performance.now(),this.lastSnapshot=this._normalizeState(e);let t=this.lastSnapshot.players.find(n=>n.id===this.selfId);if(t){this.predicted={x:t.x,z:t.z},this.pending=this.pending.filter(n=>n.seq>t.ack);for(let n of this.pending)this._predict(this.predicted,n)}this._emitState(this.lastSnapshot)}_predict(e,t){if(!e||!this.layout||this.protocol!==1&&this.lastSnapshot?.players.find(c=>c.id===this.selfId)?.piloting)return;let n=this.layout,s=n.radius,r=(c,h)=>{if(Math.abs(c)>n.width/2-s-.06||Math.abs(h)>n.length/2-s-.16)return!1;for(let u of n.colliders){let d=Math.max(u.x-u.width/2,Math.min(c,u.x+u.width/2)),f=Math.max(u.z-u.depth/2,Math.min(h,u.z+u.depth/2));if((c-d)**2+(h-f)**2<s**2)return!1}return!this.lastSnapshot.players.some(u=>u.id!==this.selfId&&(c-u.x)**2+(h-u.z)**2<(s*2)**2)},o=n.speed*Kf/Math.max(1,Math.hypot(t.forward,t.strafe)),a=(-Math.sin(t.yaw)*t.forward+Math.cos(t.yaw)*t.strafe)*o,l=(-Math.cos(t.yaw)*t.forward-Math.sin(t.yaw)*t.strafe)*o;r(e.x+a,e.z)&&(e.x+=a),r(e.x,e.z+l)&&(e.z+=l)}getRenderState(e,t){if(!this.lastSnapshot)return null;let n=this.lastSnapshot.players.map(s=>{let r=s.id===this.selfId&&this.predicted||s,o=this.rendered.get(s.id);(!o||Math.hypot(o.x-r.x,o.z-r.z)>1.5)&&(o={x:r.x,z:r.z});let a=Math.min(1,e*18);return o.x+=(r.x-o.x)*a,o.z+=(r.z-o.z)*a,this.rendered.set(s.id,o),{...s,...o,...s.id===this.selfId&&t?{yaw:t.yaw,pitch:t.pitch}:{}}});for(let s of this.rendered.keys())n.some(r=>r.id===s)||this.rendered.delete(s);return{...this.lastSnapshot,players:n}}getInteractionHint(e=null){if(!this.canSendInput()||!this.lastSnapshot)return null;let t=this.lastSnapshot.players.find(o=>o.id===this.selfId);if(!t)return null;let n=e?.yaw??t.yaw,s=(o,a)=>{let l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c);return h<=a&&(h<.2||(-Math.sin(n)*l-Math.cos(n)*c)/h>=.25)};if(t.held){let o=this.lastSnapshot.players.filter(a=>a.id!==t.id&&a.connected&&!a.held&&s(a,1.7)).sort((a,l)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(l.x-t.x,l.z-t.z))[0];return o?{type:"give",target:o.id,label:`\u6309 [G] \u9012\u7ED9 ${o.name}`}:null}let r=this.lastSnapshot.items.filter(o=>o.owner===null&&s(o,1.85)).sort((o,a)=>Math.hypot(o.x-t.x,o.z-t.z)-Math.hypot(a.x-t.x,a.z-t.z))[0];return r?{type:"grab",item:r.id,label:`\u6309 [E] \u62FF\u8D77 ${r.name}`}:null}_normalizeState(e){if(this.protocol===4)return jh(e);if(this.protocol===3)return Zh(e);if(this.protocol===2)return Xi(e);if(!e||e.flight)return e;let t=this.gameConfig?.routes?.airports?.[0]||{id:"flatville",name:"\u4E91\u7AEF\u8054\u673A\u6D4B\u8BD5\u673A\u8231",shortName:"Cloud Cabin",skyTheme:"sunny",distanceKm:24,runwayLengthM:920,mountainHeightM:0},n=(e.items||[]).map(r=>({kind:r.kind||r.id||"pillow",category:r.category||"tool",color:r.color||"#facc15",...r})),s=(e.players||[]).map(r=>({y:0,zone:"cabin",piloting:!1,overboard:!1,crouching:!1,isBot:!1,arrestedTimer:0,slapStunTimer:0,...r}));return{type:"state",epoch:e.epoch||"",tick:e.tick||0,phase:"boarding",day:1,cycleFlight:1,bankCash:0,quota:this.gameConfig?.routes?.quotas?.[0]||1500,currentAirport:t.name,routeChoices:[],route:t,microwave:{state:"idle",timer:0},flight:{doorOpen:!1,roofHatchOpen:!1,roofHatchOpenSec:0,roofHatchTorn:!1,throttle:0,boost:!1,braking:!1,speedKmh:0,altitudeM:0,verticalSpeedMps:0,pitchDeg:0,rollDeg:0,headingOffsetKm:0,distanceRemainingKm:t.distanceKm,totalDistanceKm:t.distanceKm,runwayLengthM:t.runwayLengthM,runwayPosM:0,brakeZoneStartM:110,brakeZoneEndM:760,bellyLanding:!1,fuel:100,hull:100,autopilot:!1,gearDown:!0,flapsDown:!1,seatbeltSign:!0,powerOn:!0,turbulence:0,skyHazard:null,warning:null,elapsedSec:(e.tick||0)*.05,report:null},players:s,items:n,passengers:[],hazards:[],projectiles:[],transfers:e.transfers||0,revision:e.revision||0,events:[]}}disconnect(){this.ended=!0,this.pending=[],this.pendingActions.clear(),this._clearTimers(),this.ticketController?.abort(),this.cancelConnect?.(),this.ws&&this.ws.readyState<WebSocket.CLOSING&&this.ws.close()}};var Bu=0,xc=1,zu=2;var Fi=1,ku=2,Ts=3,xi=0,Jt=1,Qt=2,Oi=0,As=1,_c=2,yc=3,vc=4,Hu=5;var Ui=100,Gu=101,Vu=102,Wu=103,Xu=104,$u=200,qu=201,Yu=202,Ku=203,Mc=204,bc=205,Zu=206,Ju=207,Qu=208,ju=209,ed=210,td=211,nd=212,id=213,sd=214,Do=0,No=1,Fo=2,us=3,Oo=4,Uo=5,Bo=6,zo=7,Sc=0,rd=1,od=2,Bn=0,Ec=1,wc=2,Tc=3,Ac=4,Rc=5,Cc=6,Ic=7;var Pc=300,ei=301,_i=302,Cr=303,Ir=304,Kn=1e3,Pn=1001,ko=1002,Tt=1003,pa=1004;var Lc=1005;var Yt=1006,ad=1007;var Bi=1008;var en=1009,Dc=1010,Nc=1011,Rs=1012,ma=1013,En=1014,cn=1015,wn=1016,ga=1017,xa=1018,zi=1020,Fc=35902,Oc=35899,Uc=1021,Bc=1022,Tn=1023,Dn=1026,zn=1027,_a=1028,ya=1029,yi=1030,va=1031;var Ma=1033,Pr=33776,Lr=33777,Dr=33778,Nr=33779,ba=35840,Sa=35841,Ea=35842,wa=35843,Ta=36196,Aa=37492,Ra=37496,Ca=37488,Ia=37489,Fr=37490,Pa=37491,La=37808,Da=37809,Na=37810,Fa=37811,Oa=37812,Ua=37813,Ba=37814,za=37815,ka=37816,Ha=37817,Ga=37818,Va=37819,Wa=37820,Xa=37821,$a=36492,qa=36494,Ya=36495,Ka=36283,Za=36284,Or=36285,Ja=36286;var Zs=2300,Ho=2301,Po=2302,rc=2303,oc=2400,ac=2401,lc=2402;var ld=3200;var Qa=0,cd=1,ti="",Ct="srgb",Js="srgb-linear",Qs="linear",mt="srgb";var Lo=7680;var hd=519,ud=512,dd=513,fd=514,zc=515,pd=516,md=517,kc=518,Hc=519,Gc=35044;var Vc="300 es",un=2e3,ds=2001;function Zf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jf.Float16Array=Float16Array);function Qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=js("canvas");return i.style.display="block",i}var eu={},fs=null;function er(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=xd(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=xd(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ln(...i){let e=i.join(" ");e in eu||(eu[e]=!0,We(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[Do]:Do,[Fo]:Bo,[Oo]:Oo,[us]:Uo,[No]:No,[Bo]:Fo,[zo]:zo,[Uo]:us},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,$s=Math.PI/180,ps=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Wc(i,e){return(i%e+e)%e}function jf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ep(i,e,t){return i!==e?(t-i)/(e-i):0}function qs(i,e,t){return(1-t)*i+t*e}function tp(i,e,t,n){return qs(i,e,1-Math.exp(-t*n))}function np(i,e=1){return e-Math.abs(Wc(i,e*2)-e)}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function ap(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(tu=i);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cp(i){return i*$s}function hp(i){return i*ps}function up(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ur(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ja(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ja(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $c(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ja(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vi={DEG2RAD:$s,RAD2DEG:ps,generateUUID:ni,clamp:rt,euclideanModulo:Wc,mapLinear:jf,inverseLerp:ep,lerp:qs,damp:tp,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:op,randFloatSpread:ap,seededRandom:lp,degToRad:cp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:dp,floorPowerOfTwo:Ur,setQuaternionFromProperEuler:fp,normalize:$c,denormalize:Xc},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let x=1-a;if(p<.9995){let M=Math.acos(p),_=Math.sin(M);x=Math.sin(x*M)/_,a=Math.sin(a*M)/_,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+v*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new F,nu=new Fn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],x=s[6],M=s[1],_=s[4],y=s[7],T=s[2],E=s[5],g=s[8];return r[0]=o*v+a*M+l*T,r[3]=o*p+a*_+l*E,r[6]=o*x+a*y+l*g,r[1]=c*v+h*M+u*T,r[4]=c*p+h*_+u*E,r[7]=c*x+h*y+u*g,r[2]=d*v+f*M+m*T,r[5]=d*p+f*_+m*E,r[8]=d*x+f*y+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ke,iu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var lt=pp();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=js("canvas")),$i.width=e.width,$i.height=e.height;let s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mp=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fl(s[o].image)):r.push(Fl(s[o]))}else r=Fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var gp=0,Ol=new F,Kt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Yt,o=Bi,a=Tn,l=en,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ni(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Pc;Kt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,T=(x+1)/2,E=(h+d)/4,g=(u+v)/4,b=(m+p)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=g/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=b/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ai.crossVectors(n,nn),ai.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ai.crossVectors(n,nn)),ai.normalize(),jr.crossVectors(nn,ai),s[0]=ai.x,s[4]=jr.x,s[8]=nn.x,s[1]=ai.y,s[5]=jr.y,s[9]=nn.y,s[2]=ai.z,s[6]=jr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],x=n[14],M=n[3],_=n[7],y=n[11],T=n[15],E=s[0],g=s[4],b=s[8],C=s[12],A=s[1],L=s[5],B=s[9],P=s[13],U=s[2],H=s[6],X=s[10],k=s[14],ee=s[3],Y=s[7],z=s[11],ie=s[15];return r[0]=o*E+a*A+l*U+c*ee,r[4]=o*g+a*L+l*H+c*Y,r[8]=o*b+a*B+l*X+c*z,r[12]=o*C+a*P+l*k+c*ie,r[1]=h*E+u*A+d*U+f*ee,r[5]=h*g+u*L+d*H+f*Y,r[9]=h*b+u*B+d*X+f*z,r[13]=h*C+u*P+d*k+f*ie,r[2]=m*E+v*A+p*U+x*ee,r[6]=m*g+v*L+p*H+x*Y,r[10]=m*b+v*B+p*X+x*z,r[14]=m*C+v*P+p*k+x*ie,r[3]=M*E+_*A+y*U+T*ee,r[7]=M*g+_*L+y*H+T*Y,r[11]=M*b+_*B+y*X+T*z,r[15]=M*C+_*P+y*k+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],x=e[15],M=l*f-c*d,_=a*f-c*u,y=a*d-l*u,T=o*f-c*h,E=o*d-l*h,g=o*u-a*h;return t*(v*M-p*_+x*y)-n*(m*M-p*T+x*E)+s*(m*_-v*T+x*g)-r*(m*y-v*E+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],x=e[15],M=t*a-n*o,_=t*l-s*o,y=t*c-r*o,T=n*l-s*a,E=n*c-r*a,g=s*c-r*l,b=h*v-u*m,C=h*p-d*m,A=h*x-f*m,L=u*p-d*v,B=u*x-f*v,P=d*x-f*p,U=M*P-_*B+y*L+T*A-E*C+g*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return e[0]=(a*P-l*B+c*L)*H,e[1]=(s*B-n*P-r*L)*H,e[2]=(v*g-p*E+x*T)*H,e[3]=(d*E-u*g-f*T)*H,e[4]=(l*A-o*P-c*C)*H,e[5]=(t*P-s*A+r*C)*H,e[6]=(p*y-m*g-x*_)*H,e[7]=(h*g-d*y+f*_)*H,e[8]=(o*B-a*A+c*b)*H,e[9]=(n*A-t*B-r*b)*H,e[10]=(m*E-v*y+x*M)*H,e[11]=(u*y-h*E-f*M)*H,e[12]=(a*C-o*L-l*b)*H,e[13]=(t*L-n*C+s*b)*H,e[14]=(v*_-m*T-p*M)*H,e[15]=(h*T-u*_+d*M)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,p=o*u,x=a*u,M=l*c,_=l*h,y=l*u,T=n.x,E=n.y,g=n.z;return s[0]=(1-(v+x))*T,s[1]=(f+y)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+x))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(m+_)*g,s[9]=(p-M)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_n.copy(this);let c=1/o,h=1/a,u=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===un)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ds)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===un)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ds)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new F,_n=new gt,xp=new F(0,0,0),_p=new F(1,1,1),ai=new F,jr=new F,nn=new F,ru=new gt,ou=new Fn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,au=new F,Yi=new Fn,Vn=new gt,eo=new F,Os=new F,vp=new F,Mp=new Fn,lu=new F(1,0,0),cu=new F(0,1,0),hu=new F(0,0,1),uu={type:"added"},bp={type:"removed"},Ki={type:"childadded",child:null},Ul={type:"childremoved",child:null},Bl=!0,zl=!0,Ot=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Zn,n=new Fn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ke}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Os,eo,this.up):Vn.lookAt(eo,Os,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Ot.DEFAULT_UP=new F(0,1,0);var je=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),x=this._getHandJoint(c,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Wc(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kl(o,r,e+1/3),this.g=kl(o,r,e),this.b=kl(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return lt.workingToColorSpace(Gt.copy(this),e),Math.round(rt(Gt.r*255,0,255))*65536+Math.round(rt(Gt.g*255,0,255))*256+Math.round(rt(Gt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ct){lt.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(Ti),yn.s===0&&(yn.h=Ti.h),Ti.s===0&&(Ti.h=yn.h);let n=qs(yn.h,Ti.h,t),s=qs(yn.s,Ti.s,t),r=qs(yn.l,Ti.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new tt;tt.NAMES=vd;var ir=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vn=new F,Wn=new F,Hl=new F,Xn=new F,Zi=new F,Ji=new F,du=new F,Gl=new F,Vl=new F,Wl=new F,Xl=new Mt,$l=new Mt,ql=new Mt,xs=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Wn.subVectors(n,t),Hl.subVectors(e,t);let o=vn.dot(vn),a=vn.dot(Wn),l=vn.dot(Hl),c=Wn.dot(Wn),h=Wn.dot(Hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xl.setScalar(0),$l.setScalar(0),ql.setScalar(0),Xl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Wn.subVectors(e,t),vn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),vn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zi.subVectors(s,n),Ji.subVectors(r,n),Gl.subVectors(e,n);let l=Zi.dot(Gl),c=Ji.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Vl.subVectors(e,s);let h=Zi.dot(Vl),u=Ji.dot(Vl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Zi,o);Wl.subVectors(e,r);let f=Zi.dot(Wl),m=Ji.dot(Wl);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ji,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return du.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(du,a);let x=1/(p+v+d);return o=v*x,a=d*x,t.copy(n).addScaledVector(Zi,o).addScaledVector(Ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Us),no.subVectors(this.max,Us),Qi.subVectors(e.a,Us),ji.subVectors(e.b,Us),es.subVectors(e.c,Us),!Yl(Ep,Qi,ji,es,no)))return!1;li.subVectors(ji,Qi),ci.subVectors(es,ji),Ai.subVectors(Qi,es);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ai.z,Ai.y,li.z,0,-li.x,ci.z,0,-ci.x,Ai.z,0,-Ai.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ai.y,Ai.x,0];return Yl(t,Qi,ji,es,no)?(io.crossVectors(li,ci),t=[io.x,io.y,io.z],Yl(t,Qi,ji,es,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new F,new F,new F,new F,new F,new F,new F,new F],Mn=new F,to=new On,Qi=new F,ji=new F,es=new F,li=new F,ci=new F,Ai=new F,Us=new F,no=new F,io=new F,Ri=new F,Ep=[1,0,0,0,1,0,0,0,1];function Yl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pt=new F,so=new he,wp=0,dn=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?ja(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.array)}};var rr=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tp=new On,Bs=new F,Kl=new F,ui=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Kl)),this.expandByPoint(Bs.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ap=0,hn=new gt,Zl=new Ot,ts=new F,sn=new On,zs=new On,Cn=new F,ro=new F,oo=new F,Ut=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?or:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,sn.min),oo.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(ro.addVectors(sn.min,zs.min),oo.addVectors(sn.max,zs.max),sn.expandByPoint(ro),sn.expandByPoint(oo)):(sn.expandByPoint(zs.min),sn.expandByPoint(zs.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Cn.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Cn.add(ts)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,f=new he,m=new he,v=new he,p=new F,x=new F;function M(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(B),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),a[C].add(p),a[A].add(p),a[L].add(p),l[C].add(x),l[A].add(x),l[L].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let L=_[C],B=L.start,P=L.count;for(let U=B,H=Math.min(e.count,B+P);U<H;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new F,T=new F,E=new F,g=new F;function b(C){E.fromBufferAttribute(s,C),g.copy(E);let A=a[C];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,A);let B=T.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,B)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qt=new F,ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ja(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.data.array)}},Jl=new F,Rp=new F,Cp=new Ke,bn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ip=0,Jn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=As,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,ks=new F,is=new F,ss=new F,rs=new he,Hs=new he,Md=new gt,ao=new F,Gs=new F,lo=new F,pu=new he,Ql=new he,mu=new he,_s=class extends Ot{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ar(n,3,0,!1)),ns.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;co(ao.set(-.5,-.5,0),ss,o,is,s,r),co(Gs.set(.5,-.5,0),ss,o,is,s,r),co(lo.set(.5,.5,0),ss,o,is,s,r),pu.set(0,0),Ql.set(1,0),mu.set(1,1);let a=e.ray.intersectTriangle(ao,Gs,lo,!1,ks);if(a===null&&(co(Gs.set(-.5,.5,0),ss,o,is,s,r),Ql.set(0,1),a=e.ray.intersectTriangle(ao,lo,Gs,!1,ks),a===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:xs.getInterpolation(ks,ao,Gs,lo,pu,Ql,mu,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function co(i,e,t,n,s,r){rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Hs.x=r*rs.x-s*rs.y,Hs.y=s*rs.x+r*rs.y):Hs.copy(rs),i.copy(e),i.x+=Hs.x,i.y+=Hs.y,i.applyMatrix4(Md)}var qn=new F,jl=new F,ho=new F,uo=new F,$o=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jl).addScaledVector(ho,d),f}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,x=n.x-o.x,M=n.y-o.y,_=n.z-o.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h),g,b,C,A,L,B,P,U,H,X,k,ee;if(y>=T&&y>=E?(C=l,B=u,H=m,ee=x,l>=0?(g=c,b=h,A=d,L=f,P=v,U=p,X=M,k=_):(g=h,b=c,A=f,L=d,P=p,U=v,X=_,k=M)):T>=E?(C=c,B=d,H=v,ee=M,c>=0?(g=h,b=l,A=f,L=u,P=p,U=m,X=_,k=x):(g=l,b=h,A=u,L=f,P=m,U=p,X=x,k=_)):(C=h,B=f,H=p,ee=_,h>=0?(g=l,b=c,A=u,L=d,P=m,U=v,X=x,k=M):(g=c,b=l,A=d,L=u,P=v,U=m,X=M,k=x)),C===0)return null;let Y=g/C,z=b/C,ie=1/C,se=A-Y*B,Be=L-z*B,K=P-Y*H,pe=U-z*H,be=X-Y*ee,Fe=k-z*ee,ue=be*pe-Fe*K,Re=se*Fe-Be*be,ft=K*Be-pe*se;if(s){if(ue<0||Re<0||ft<0)return null}else if((ue<0||Re<0||ft<0)&&(ue>0||Re>0||ft>0))return null;let Ie=ue+Re+ft;if(Ie===0)return null;let Ce=ie*(ue*B+Re*H+ft*ee);return(Ie>0?Ce<0:Ce>0)?null:this.at(Ce/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gu=new gt,Ci=new $o,fo=new ui,xu=new F,po=new F,mo=new F,go=new F,_u=new F,yu=new F,vu=new F,xo=new he,_o=new he,yo=new he,ec=new Mt,vo=new Mt,Mu=new F,Mo=new F,O=class extends Ot{constructor(e=new Ut,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){vo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ec.fromBufferAttribute(o[c],t),a?vo.addScaledVector(ec,u):vo.addScaledVector(ec.sub(n),u))}n.add(vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(fo.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(fo,xu)===null||Ci.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(gu.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(gu),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,T=_;y<T;y+=3){let E=a.getX(y),g=a.getX(y+1),b=a.getX(y+2);s=bo(this,x,e,n,c,h,u,E,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let M=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=bo(this,o,e,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=o[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,T=_;y<T;y+=3){let E=y,g=y+1,b=y+2;s=bo(this,x,e,n,c,h,u,E,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let M=p,_=p+1,y=p+2;s=bo(this,o,e,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Pp(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,po),i.getVertexAttribute("position",l,mo),i.getVertexAttribute("position",c,go);let h=Pp(i,e,t,n,po,mo,go,Mu);if(h){let u=new F;xs.getBarycoord(Mu,po,mo,go,u),s&&(i.getVertexAttribute("uv",a,xo),i.getVertexAttribute("uv",l,_o),i.getVertexAttribute("uv",c,yo),h.uv=new he().addScaledVector(xo,u.x).addScaledVector(_o,u.y).addScaledVector(yo,u.z)),r&&(i.getVertexAttribute("uv1",a,xo),i.getVertexAttribute("uv1",l,_o),i.getVertexAttribute("uv1",c,yo),h.uv1=new he().addScaledVector(xo,u.x).addScaledVector(_o,u.y).addScaledVector(yo,u.z)),o&&(i.getVertexAttribute("normal",a,_u),i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,vu),h.normal=new F().addScaledVector(_u,u.x).addScaledVector(yu,u.y).addScaledVector(vu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};xs.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}var lr=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tt,h=Tt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new gt,bu=new gt,So=[],Su=new On,Lp=new gt,Vs=new O,Ws=new ui,ys=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Su.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Ws.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),bu.multiplyMatrices(n,os),Vs.matrixWorld=bu,Vs.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,_a,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new ui,Dp=new he(.5,.5),Eo=new F,di=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],x=r[11],M=r[12],_=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,x-m,T-M).normalize(),s[1].setComponents(c+o,f+h,x+m,T+M).normalize(),s[2].setComponents(c+a,f+u,x+v,T+_).normalize(),s[3].setComponents(c-a,f-u,x-v,T-_).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,x-p,T-y).normalize();else if(s[4].setComponents(c-l,f-d,x-p,T-y).normalize(),t===un)s[5].setComponents(c+l,f+d,x+p,T+y).normalize();else if(t===ds)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Dp.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new gt,qo=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hr=class extends Kt{constructor(e=[],t=ei,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fn=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Kt{constructor(e,t,n=En,s,r,o,a=Tt,l=Tt,c,h=Dn,u=1){if(h!==Dn&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends Qn{constructor(e,t=En,n=ei,s,r,o=Tt,a=Tt,l,c=Dn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},we=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(v,p,x,M,_,y,T,E,g,b,C){let A=y/g,L=T/b,B=y/2,P=T/2,U=E/2,H=g+1,X=b+1,k=0,ee=0,Y=new F;for(let z=0;z<X;z++){let ie=z*L-P;for(let se=0;se<H;se++){let Be=se*A-B;Y[v]=Be*M,Y[p]=ie*_,Y[x]=U,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[x]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(se/g),u.push(1-z/b),k+=1}}for(let z=0;z<b;z++)for(let ie=0;ie<g;ie++){let se=d+ie+H*z,Be=d+ie+H*(z+1),K=d+(ie+1)+H*(z+1),pe=d+(ie+1)+H*z;l.push(se,Be,pe),l.push(Be,K,pe),ee+=6}a.addGroup(f,ee,C),f+=ee,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zt=class i extends Ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,v=s+1,p=new F,x=new F;for(let M=0;M<=m;M++){let _=0,y=0,T=0,E=0;if(M<=n){let C=M/n,A=C*Math.PI/2;y=-h-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),_=C*u}else if(M<=n+r){let C=(M-n)/r;y=-h+C*t,T=e,E=0,_=u+C*d}else{let C=(M-n-r)/n,A=C*Math.PI/2;y=h+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),_=u+d+C*u}let g=Math.max(0,Math.min(1,_/f)),b=0;M===0?b=-.5/s:M===m&&(b=.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,B=Math.sin(L),P=Math.cos(L);x.x=-T*P,x.y=y,x.z=T*B,a.push(x.x,x.y,x.z),p.set(-T*P,E,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+b,g)}if(M>0){let C=(M-1)*v;for(let A=0;A<s;A++){let L=C+A,B=C+A+1,P=M*v+A,U=M*v+A+1;o.push(L,B,P),o.push(B,U,P)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},jn=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},He=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=n/2,x=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function M(){let y=new F,T=new F,E=0,g=(t-e)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,L=A*(t-e)+e;for(let B=0;B<=s;B++){let P=B/s,U=P*l+a,H=Math.sin(U),X=Math.cos(U);T.x=L*H,T.y=-A*n+p,T.z=L*X,u.push(T.x,T.y,T.z),y.set(H,g,X).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-A),C.push(m++)}v.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let A=v[C][b],L=v[C+1][b],B=v[C+1][b+1],P=v[C][b+1];(e>0||C!==0)&&(h.push(A,L,P),E+=3),(t>0||C!==r-1)&&(h.push(L,B,P),E+=3)}c.addGroup(x,E,0),x+=E}function _(y){let T=m,E=new he,g=new F,b=0,C=y===!0?e:t,A=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let U=B/s*l+a,H=Math.cos(U),X=Math.sin(U);g.x=C*X,g.y=p*A,g.z=C*H,u.push(g.x,g.y,g.z),d.push(0,A,0),E.x=H*.5+.5,E.y=X*.5*A+.5,f.push(E.x,E.y),m++}for(let B=0;B<s;B++){let P=T+B,U=L+B;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class i extends He{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new F,y=new F,T=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],_),f(t[E+1],y),f(t[E+2],T),l(_,y,T,M)}function l(M,_,y,T){let E=T+1,g=[];for(let b=0;b<=E;b++){g[b]=[];let C=M.clone().lerp(y,b/E),A=_.clone().lerp(y,b/E),L=E-b;for(let B=0;B<=L;B++)B===0&&b===E?g[b][B]=C:g[b][B]=C.clone().lerp(A,B/L)}for(let b=0;b<E;b++)for(let C=0;C<2*(E-b)-1;C++){let A=Math.floor(C/2);C%2===0?(d(g[b][A+1]),d(g[b+1][A]),d(g[b][A])):(d(g[b][A+1]),d(g[b+1][A+1]),d(g[b+1][A]))}}function c(M){let _=new F;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(M),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let M=new F;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let y=p(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],y=o[M+2],T=o[M+4],E=Math.max(_,y,T),g=Math.min(_,y,T);E>.9&&g<.1&&(_<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let M=new F,_=new F,y=new F,T=new F,E=new he,g=new he,b=new he;for(let C=0,A=0;C<r.length;C+=9,A+=6){M.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),E.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(M).add(_).add(y).divideScalar(3);let L=p(T);v(E,A+0,M,L),v(g,A+2,_,L),v(b,A+4,y,L)}}function v(M,_,y,T){T<0&&M.x===1&&(o[_]=M.x-1),y.x===0&&y.z===0&&(o[_]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Sn=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new gt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends vs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var wu=new F,Tu=new F,tc=new qc,nc=new qc,ic=new qc,Ko=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tu.subVectors(s[0],s[1]).add(s[0]),c=Tu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),ic.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(tc.calc(l),nc.calc(l),ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Np(i,e){let t=1-i;return t*t*e}function Fp(i,e){return 2*(1-i)*i*e}function Op(i,e){return i*i*e}function Ys(i,e,t,n){return Np(i,e)+Fp(i,t)+Op(i,n)}function Up(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function kp(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Up(i,e)+Bp(i,t)+zp(i,n)+kp(i,s)}var pr=class extends on{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends on{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y),Ks(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mr=class extends on{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends on{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends on{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ys(e,s.x,r.x,o.x),Ys(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends on{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ys(e,s.x,r.x,o.x),Ys(e,s.y,r.y,o.y),Ys(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Au(a,l.x,c.x,h.x,u.x),Au(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Ko,CubicBezierCurve:pr,CubicBezierCurve3:Zo,EllipseCurve:vs,LineCurve:mr,LineCurve3:Jo,QuadraticBezierCurve:gr,QuadraticBezierCurve3:Qo,SplineCurve:xr}),jo=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Di=class extends jo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mr(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new gr(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new pr(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ms=class extends Di{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Di().fromJSON(s))}return this}};function Hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$p(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _r(r,o,t,a,l,c,0),o}function bd(i,e,t,n,s){let r;if(s===im(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ru(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ru(o/n|0,i[o],i[o+1],r);return r&&bs(r,r.next)&&(vr(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||wt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vp(i,n,s,r):Gp(i)){e.push(l.i,i.i,c.i),vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wp(Ni(i),e),_r(i,e,t,n,s,r,2)):o===2&&Xp(i,e,t,n,s,r):_r(Ni(i),e,t,n,s,r,1);break}}}function Gp(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Xs(s,a,r,l,o,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),v=Math.max(a,l,c),p=Math.max(h,u,d),x=hc(f,m,e,t,n),M=hc(v,p,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=x&&y&&y.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Xs(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Xs(a,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=x;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Xs(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Xs(a,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bs(n,s)&&Ed(n,t,t.next,s)&&yr(n,s)&&yr(s,n)&&(e.push(n.i,t.i,s.i),vr(t),vr(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function Xp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=wd(o,a);o=Ni(o,o.next),l=Ni(l,l.next),_r(o,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $p(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=bd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jp(c))}s.sort(qp);for(let r=0;r<s.length;r++)t=Yp(s[r],t);return t}function qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yp(i,e){let t=Kp(i,e);if(!t)return e;let n=wd(t,i);return Ni(n,n.next),Ni(t,t.next)}function Kp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);yr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Zp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Zp(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function Jp(i,e,t,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Xs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sd(i,e,t,n,s,r,o,a)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(yr(i,e)&&yr(e,i)&&nm(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||bs(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function Ed(i,e,t,n){let s=To(wt(i,e,t)),r=To(wt(i,e,n)),o=To(wt(t,n,i)),a=To(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||o===0&&wo(t,i,n)||a===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wd(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ru(i,e,t,n){let s=uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dc=class{static triangulate(e,t,n=2){return Hp(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Iu(n,e);let o=e.length;t.forEach(Cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Iu(n,t[l]);let a=dc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Iu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mr=class i extends Ut{constructor(e=new Ms([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sm,_,y=!1,T,E,g,b;if(x){_=x.getSpacedPoints(h),y=!0,d=!1;let J=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,J),E=new F,g=new F,b=new F}d||(p=0,f=0,m=0,v=0);let C=a.extractPoints(c),A=C.shape,L=C.holes;!Pi.isClockWise(A)&&(A=A.reverse());for(let J=0,ce=L.length;J<ce;J++){let $=L[J];Pi.isClockWise($)&&(L[J]=$.reverse())}function P(J){let $=10000000000000001e-36,ne=J[0];for(let re=1;re<=J.length;re++){let ze=re%J.length,Pe=J[ze],Ze=Pe.x-ne.x,Qe=Pe.y-ne.y,st=Ze*Ze+Qe*Qe,D=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ne.x),Math.abs(ne.y)),yt=$*D*D;if(st<=yt){J.splice(ze,1),re--;continue}ne=Pe}}P(A),L.forEach(P);let U=L.length,H=A;for(let J=0;J<U;J++){let ce=L[J];A=A.concat(ce)}function X(J,ce,$){return ce||Ve("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ce,$)}let k=A.length;function ee(J,ce,$){let ne,re,ze,Pe=J.x-ce.x,Ze=J.y-ce.y,Qe=$.x-J.x,st=$.y-J.y,D=Pe*Pe+Ze*Ze,yt=Pe*st-Ze*Qe;if(Math.abs(yt)>Number.EPSILON){let Je=Math.sqrt(D),ct=Math.sqrt(Qe*Qe+st*st),me=ce.x-Ze/Je,At=ce.y+Pe/Je,Ge=$.x-st/ct,Ye=$.y+Qe/ct,R=((Ge-me)*st-(Ye-At)*Qe)/(Pe*st-Ze*Qe);ne=me+Pe*R-J.x,re=At+Ze*R-J.y;let S=ne*ne+re*re;if(S<=2)return new he(ne,re);ze=Math.sqrt(S/2)}else{let Je=!1;Pe>Number.EPSILON?Qe>Number.EPSILON&&(Je=!0):Pe<-Number.EPSILON?Qe<-Number.EPSILON&&(Je=!0):Math.sign(Ze)===Math.sign(st)&&(Je=!0),Je?(ne=-Ze,re=Pe,ze=Math.sqrt(D)):(ne=Pe,re=Ze,ze=Math.sqrt(D/2))}return new he(ne/ze,re/ze)}let Y=[];for(let J=0,ce=H.length,$=ce-1,ne=J+1;J<ce;J++,$++,ne++)$===ce&&($=0),ne===ce&&(ne=0),Y[J]=ee(H[J],H[$],H[ne]);let z=[],ie,se=Y.concat();for(let J=0,ce=U;J<ce;J++){let $=L[J];ie=[];for(let ne=0,re=$.length,ze=re-1,Pe=ne+1;ne<re;ne++,ze++,Pe++)ze===re&&(ze=0),Pe===re&&(Pe=0),ie[ne]=ee($[ne],$[ze],$[Pe]);z.push(ie),se=se.concat(ie)}let Be;if(p===0)Be=Pi.triangulateShape(H,L);else{let J=[],ce=[];for(let $=0;$<p;$++){let ne=$/p,re=f*Math.cos(ne*Math.PI/2),ze=m*Math.sin(ne*Math.PI/2)+v;for(let Pe=0,Ze=H.length;Pe<Ze;Pe++){let Qe=X(H[Pe],Y[Pe],ze);Re(Qe.x,Qe.y,-re),ne===0&&J.push(Qe)}for(let Pe=0,Ze=U;Pe<Ze;Pe++){let Qe=L[Pe];ie=z[Pe];let st=[];for(let D=0,yt=Qe.length;D<yt;D++){let Je=X(Qe[D],ie[D],ze);Re(Je.x,Je.y,-re),ne===0&&st.push(Je)}ne===0&&ce.push(st)}}Be=Pi.triangulateShape(J,ce)}let K=Be.length,pe=m+v;for(let J=0;J<k;J++){let ce=d?X(A[J],se[J],pe):A[J];y?(g.copy(T.normals[0]).multiplyScalar(ce.x),E.copy(T.binormals[0]).multiplyScalar(ce.y),b.copy(_[0]).add(g).add(E),Re(b.x,b.y,b.z)):Re(ce.x,ce.y,0)}for(let J=1;J<=h;J++)for(let ce=0;ce<k;ce++){let $=d?X(A[ce],se[ce],pe):A[ce];y?(g.copy(T.normals[J]).multiplyScalar($.x),E.copy(T.binormals[J]).multiplyScalar($.y),b.copy(_[J]).add(g).add(E),Re(b.x,b.y,b.z)):Re($.x,$.y,u/h*J)}for(let J=p-1;J>=0;J--){let ce=J/p,$=f*Math.cos(ce*Math.PI/2),ne=m*Math.sin(ce*Math.PI/2)+v;for(let re=0,ze=H.length;re<ze;re++){let Pe=X(H[re],Y[re],ne);Re(Pe.x,Pe.y,u+$)}for(let re=0,ze=L.length;re<ze;re++){let Pe=L[re];ie=z[re];for(let Ze=0,Qe=Pe.length;Ze<Qe;Ze++){let st=X(Pe[Ze],ie[Ze],ne);y?Re(st.x,st.y+_[h-1].y,_[h-1].x+$):Re(st.x,st.y,u+$)}}}be(),Fe();function be(){let J=s.length/3;if(d){let ce=0,$=k*ce;for(let ne=0;ne<K;ne++){let re=Be[ne];ft(re[2]+$,re[1]+$,re[0]+$)}ce=h+p*2,$=k*ce;for(let ne=0;ne<K;ne++){let re=Be[ne];ft(re[0]+$,re[1]+$,re[2]+$)}}else{for(let ce=0;ce<K;ce++){let $=Be[ce];ft($[2],$[1],$[0])}for(let ce=0;ce<K;ce++){let $=Be[ce];ft($[0]+k*h,$[1]+k*h,$[2]+k*h)}}n.addGroup(J,s.length/3-J,0)}function Fe(){let J=s.length/3,ce=0;ue(H,ce),ce+=H.length;for(let $=0,ne=L.length;$<ne;$++){let re=L[$];ue(re,ce),ce+=re.length}n.addGroup(J,s.length/3-J,1)}function ue(J,ce){let $=J.length;for(;--$>=0;){let ne=$,re=$-1;re<0&&(re=J.length-1);for(let ze=0,Pe=h+p*2;ze<Pe;ze++){let Ze=k*ze,Qe=k*(ze+1),st=ce+ne+Ze,D=ce+re+Ze,yt=ce+re+Qe,Je=ce+ne+Qe;Ie(st,D,yt,Je)}}}function Re(J,ce,$){l.push(J),l.push(ce),l.push($)}function ft(J,ce,$){Ce(J),Ce(ce),Ce($);let ne=s.length/3,re=M.generateTopUV(n,s,ne-3,ne-2,ne-1);$e(re[0]),$e(re[1]),$e(re[2])}function Ie(J,ce,$,ne){Ce(J),Ce(ce),Ce(ne),Ce(ce),Ce($),Ce(ne);let re=s.length/3,ze=M.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);$e(ze[0]),$e(ze[1]),$e(ze[3]),$e(ze[1]),$e(ze[2]),$e(ze[3])}function Ce(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function $e(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,e.options)}},sm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-m),new he(v,1-x)]:[new he(a,1-l),new he(h,1-u),new he(f,1-m),new he(p,1-x)]}};function rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fi=class i extends fr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],p=[];for(let x=0;x<h;x++){let M=x*d-o;for(let _=0;_<c;_++){let y=_*u-r;m.push(y,-M,0),v.push(0,0,1),p.push(_/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let _=M+c*x,y=M+c*(x+1),T=M+1+c*(x+1),E=M+1+c*x;f.push(_,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ss=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new F,m=new he;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let x=0;x<n;x++){let M=x+p,_=M,y=M+n+1,T=M+n+2,E=M+1;a.push(_,y,E),a.push(y,T,E)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bt=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],m=[],v=[],p=[];for(let x=0;x<=n;x++){let M=[],_=x/n,y=o+_*a,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let C=b/t,A=s+C*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(C+g,1-_),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let _=h[x][M+1],y=h[x][M],T=h[x+1][M],E=h[x+1][M+1];(x!==0||o>0)&&f.push(_,y,E),(x!==n-1||l<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wt=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,m=new F;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let x=(s+1)*v+p-1,M=(s+1)*(v-1)+p-1,_=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(x,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Td={clone:ki,merge:Xt},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fe=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ta=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=e,a=2*t-n;break;case lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=e,l=2*n-t;break;case lc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,x=-d*p+2*d*v-d*m,M=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-f)*p+(1.5+f)*v+.5*m,y=f*p-f*v;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+M*o[c+T]+_*o[l+T]+y*o[u+T];return r}},sa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ra=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],x=f*d+m*2,M=u[x],_=u[x+1],y=e*d+m*2,T=h[y],E=h[y+1],g=hm(n,t,M,T,s);r[m]=Ad(g,v,_,E,p)}return r}};function Ad(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ad(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=cm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ho;var mi=class extends ln{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Zs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var la=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},br=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Zs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new ua,da=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sr=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sc=new gt,Nu=new F,Fu=new F,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new F,Co=new Fn,In=new F,wr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Co,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hi=new F,Ou=new he,Uu=new he,Vt=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Uu),t.subVectors(Uu,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fc=class extends Er{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Tr=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends Er{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ls=-90,cs=1,ws=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ls,cs,e,t);r.layers=this.layers,this.add(r);let o=new Vt(ls,cs,e,t);o.layers=this.layers,this.add(o);let a=new Vt(ls,cs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",um=new RegExp("["+Kc+"]","g"),Zc="[^"+Kc+"]",dm="[^"+Kc.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",Zc),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),xm=new RegExp("^"+fm+pm+mm+gm+"$"),_m=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],mc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(t.objectIndex)||Io.includes(s)||Io.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=mc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var gc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Jc(i,e,t,n){let s=ym(n);switch(t){case Uc:return i*e;case _a:return i*e/s.components*s.byteLength;case ya:return i*e/s.components*s.byteLength;case yi:return i*e*2/s.components*s.byteLength;case va:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Ma:return i*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:case wa:return Math.max(i,16)*Math.max(e,8)/4;case ba:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case Ta:case Aa:case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Fr:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ka:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case en:case Dc:return{byteLength:1,components:1};case Rs:case Nc:case wn:return{byteLength:2,components:1};case ga:case xa:return{byteLength:2,components:4};case En:case ma:case cn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:Em,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:km,color_fragment:Hm,color_pars_fragment:Gm,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,defaultnormal_vertex:$m,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Km,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:Qm,envmap_fragment:jm,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:vg,lights_fragment_maps:Mg,lights_fragment_end:bg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Ig,map_particle_pars_fragment:Pg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Ug,morphtarget_vertex:Bg,normal_fragment_begin:zg,normal_fragment_maps:kg,normal_pars_fragment:Hg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Kg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:Qg,dithering_fragment:jg,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:v0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:E0,cube_vert:w0,cube_frag:T0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:U0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:$0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:K0,points_frag:Z0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:ex},kr=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Oi});r.uniforms.tEquirect.value=t;let o=new O(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Yt),new ws(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ws(1,10,null),this._boxMesh=new O(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ei||e.mapping===_i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,e,t){return new kr(i,{minFilter:Bi,generateMipmaps:e,type:wn,colorSpace:Js,depthBuffer:t})}function Is(i,e,t){return new Un({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Jt,blending:Oi,depthTest:!1,depthWrite:!1})}function Cd(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tx=256,Pd=256,nx=512,eh=class{constructor(e){this._cubeMapGenerator=new nl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ur(6/r),16),tx),a=Math.min(2*o,Pd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=il(o,!1,!1),n.texture.minFilter=Yt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ix());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ei||e.mapping===_i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ur(s),Pd),nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ix(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Hn={basic:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Xt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Xt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new tt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Xt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Xt([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Xt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Xt([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Xt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Xt([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Xt([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Xt([Te.lights,Te.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Hn.physical={uniforms:Xt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var el={r:0,b:0,g:0},sx=new gt,Jd=new Ke;Jd.set(-1,0,0,0,1,0,0,0,1);function rx(i,e,t,n,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function v(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ei||g===_i||g===Cr||g===Ir)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){let E=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==b){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new eh(i)),g.renderTarget=m.fromTexture(E,b,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(T){let E=!1,g=v(T);g===null?_(o,a):g&&g.isColor&&(_(g,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,E){let g=v(E);g&&g.isCubeTexture?(c===void 0&&(c=new O(new we(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:ki(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new O(new an(2,2),new Un({name:"BackgroundMaterial",uniforms:ki(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function _(T,E){T.getRGB(el,Yc(i)),t.buffers.color.setClear(el.r,el.g,el.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,_(o,a)},render:x,addToRenderList:M,dispose:y}}function ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,B,P,U,H){let X=!1,k=u(L,U,P,B);r!==k&&(r=k,c(r.object)),X=f(L,U,P,H),X&&m(L,U,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(L,B,P,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,B,P,U){let H=U.wireframe===!0,X=n[B.id];X===void 0&&(X={},n[B.id]=X);let k=L.isInstancedMesh===!0?L.id:0,ee=X[k];ee===void 0&&(ee={},X[k]=ee);let Y=ee[P.id];Y===void 0&&(Y={},ee[P.id]=Y);let z=Y[H];return z===void 0&&(z=d(l()),Y[H]=z),z}function d(L){let B=[],P=[],U=[];for(let H=0;H<t;H++)B[H]=0,P[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,B,P,U){let H=r.attributes,X=B.attributes,k=0,ee=P.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ie=H[Y],se=X[Y];if(se===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),ie===void 0||ie.attribute!==se||se&&ie.data!==se.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(L,B,P,U){let H={},X=B.attributes,k=0,ee=P.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ie=X[Y];ie===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let se={};se.attribute=ie,ie&&ie.data&&(se.data=ie.data),H[Y]=se,k++}r.attributes=H,r.attributesNum=k,r.index=U}function v(){let L=r.newAttributes;for(let B=0,P=L.length;B<P;B++)L[B]=0}function p(L){x(L,0)}function x(L,B){let P=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;P[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),H[L]!==B&&(i.vertexAttribDivisor(L,B),H[L]=B)}function M(){let L=r.newAttributes,B=r.enabledAttributes;for(let P=0,U=B.length;P<U;P++)B[P]!==L[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function _(L,B,P,U,H,X,k){k===!0?i.vertexAttribIPointer(L,B,P,H,X):i.vertexAttribPointer(L,B,P,U,H,X)}function y(L,B,P,U){v();let H=U.attributes,X=P.getAttributes(),k=B.defaultAttributeValues;for(let ee in X){let Y=X[ee];if(Y.location>=0){let z=H[ee];if(z===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),z!==void 0){let ie=z.normalized,se=z.itemSize,Be=e.get(z);if(Be===void 0)continue;let K=Be.buffer,pe=Be.type,be=Be.bytesPerElement,Fe=pe===i.INT||pe===i.UNSIGNED_INT||z.gpuType===ma;if(z.isInterleavedBufferAttribute){let ue=z.data,Re=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ft=z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ie=0;Ie<Y.locationSize;Ie++)x(Y.location+Ie,ue.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ie=0;Ie<Y.locationSize;Ie++)p(Y.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ie=0;Ie<Y.locationSize;Ie++)_(Y.location+Ie,se/Y.locationSize,pe,ie,Re*be,(ft+se/Y.locationSize*Ie)*be,Fe)}else{if(z.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue,z.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<Y.locationSize;ue++)p(Y.location+ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ue=0;ue<Y.locationSize;ue++)_(Y.location+ue,se/Y.locationSize,pe,ie,se*be,se/Y.locationSize*ue*be,Fe)}}else if(k!==void 0){let ie=k[ee];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}M()}function T(){C();for(let L in n){let B=n[L];for(let P in B){let U=B[P];for(let H in U){let X=U[H];for(let k in X)h(X[k].object),delete X[k];delete U[H]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let P in B){let U=B[P];for(let H in U){let X=U[H];for(let k in X)h(X[k].object),delete X[k];delete U[H]}}delete n[L.id]}function g(L){for(let B in n){let P=n[B];for(let U in P){let H=P[U];if(H[L.id]===void 0)continue;let X=H[L.id];for(let k in X)h(X[k].object),delete X[k];delete H[L.id]}}}function b(L){for(let B in n){let P=n[B],U=L.isInstancedMesh===!0?L.id:0,H=P[U];if(H!==void 0){for(let X in H){let k=H[X];for(let ee in k)h(k[ee].object),delete k[ee];delete H[X]}delete P[U],Object.keys(P).length===0&&delete n[B]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function ax(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Tn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==en&&g!==cn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:E}}function cx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,_=M*4,y=x.clippingState||null;l.value=y,y=h(m,d,_,f);for(let T=0;T!==_;++T)y[T]=t[T];x.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let x=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<x)&&(p=new Float32Array(x));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Ld=256,hx=3,ux=20,Qd=256,jd=16,dx=3,fx=new F,px=new tt,sl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(px));let p=new ws(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ld,Ur(e))}_fromTexture(e,t){e.mapping===ei||e.mapping===_i?this._setSize(e.image.length===0?Ld:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=il(e,!1,!1),n=Math.log2(e)-hx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function mx(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function gx(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function xx(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ux}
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
	`)}function _x(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Cr||f===Ir)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new kr(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Cr||f===Ir,v=f===ei||f===_i;if(m||v){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new sl(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new sl(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Cr?d.mapping=ei:f===Ir&&(d.mapping=_i),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,_=p.count>=65535?or:rr,y=new _(Math.ceil(M/3)*6,1),T=y.array;if(v!==null){let g=v.array;x=v.version;for(let b=0,C=0;b<M;b+=3){let A=g[b+0],L=g[b+1],B=g[b+2];T[C++]=A,T[C++]=L,T[C++]=L,T[C++]=B,T[C++]=B,T[C++]=A}}else{x=p.version;for(let g=0,b=0;g<M;g+=3){let C=g+0,A=g+1,L=g+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=L,T[b++]=L,T[b++]=C}}y.version=x;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Mx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*u),g=new tr(E,y,T,u);g.type=cn,g.needsUpdate=!0;let b=_*4;for(let A=0;A<u;A++){let L=p[A],B=x[A],P=M[A],U=y*T*4*A;for(let H=0;H<L.count;H++){let X=H*b;f===!0&&(s.fromBufferAttribute(L,H),E[U+X+0]=s.x,E[U+X+1]=s.y,E[U+X+2]=s.z,E[U+X+3]=0),m===!0&&(s.fromBufferAttribute(B,H),E[U+X+4]=s.x,E[U+X+5]=s.y,E[U+X+6]=s.z,E[U+X+7]=0),v===!0&&(s.fromBufferAttribute(P,H),E[U+X+8]=s.x,E[U+X+9]=s.y,E[U+X+10]=s.z,E[U+X+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new he(y,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ex(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var wx={[Ec]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Tx(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ut;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new O(h,u),f=new Ar(-1,1,1,-1,0,1),m=null,v=null,p=!1,x,M=null,_=[],y=!1,T=performance.now();this.setSize=function(E,g){o.setSize(E,g),a!==null&&a.setSize(E,g),l!==null&&l.setSize(E,g);for(let b=0;b<_.length;b++){let C=_[b];C.setSize&&C.setSize(E,g)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;let g=o.width,b=o.height;_.length>0&&a===null&&(a=new rn(g,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(g,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Qn(g,b),r===!0&&(c.format=zn,c.type=zi)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<_.length;A++){let L=_[A];L.setSize&&L.setSize(g,b),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===Bn&&_.length===0)return!1;if(M=g,g!==null){let b=g.width,C=g.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return y===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=Bn,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=x,p=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let C=o,A=a;for(let L=0;L<_.length;L++){let B=_[L];B.enabled!==!1&&(B.render(E,A,C,b),B.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,u.defines={},lt.getTransfer(m)===mt&&(u.defines.SRGB_TRANSFER="");let L=wx[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(M),E.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ef=new Kt,tf=new Qn(1,1),nf=new ur(1),sf=new tr,rf=new Wo,of=new hr,Dd=[],Nd=[],Fd=new Float32Array(16),Od=new Float32Array(9),Ud=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Nt(t,n)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Nt(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Nt(t,n)}}function Nx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(tf):r=ef,t.setTexture2D(e||r,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rf,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(nf):r=of,t.setTextureCube(e||r,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sf,s)}function $x(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Ux;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function qx(i,e){i.uniform1fv(this.addr,e)}function Yx(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Kx(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qx(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jx(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e_(i,e){i.uniform1iv(this.addr,e)}function t_(i,e){i.uniform2iv(this.addr,e)}function n_(i,e){i.uniform3iv(this.addr,e)}function i_(i,e){i.uniform4iv(this.addr,e)}function s_(i,e){i.uniform1uiv(this.addr,e)}function r_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function a_(i,e){i.uniform4uiv(this.addr,e)}function l_(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(tf):o=ef;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c_(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rf,r[o])}function h_(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(nf):o=of;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sf,r[o])}function d_(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Kx;case 35666:return Zx;case 35674:return Jx;case 35675:return Qx;case 35676:return jx;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function f_(i,e,t){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),o=Qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),Bd(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);f_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p_=37297,m_=0;function g_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kd=new Ke;function x_(i){lt._getMatrix(kd,lt.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+g_(i.getShaderSource(e),a)}else return r}function __(i,e){let t=x_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[Ec]:"Linear",[wc]:"Reinhard",[Tc]:"Cineon",[Ac]:"ACESFilmic",[Cc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function v_(i,e){let t=y_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new F;function M_(){lt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function S_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zr(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(w_,T_)}function T_(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(A_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var C_={[Fi]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function I_(i){return C_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P_={[_i]:"ENVMAP_MODE_REFRACTION"};function L_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D_={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function N_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L_(t),u=N_(t),d=b_(t),f=S_(r),m=s.createProgram(),v,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(v=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?it.tonemapping_pars_fragment:"",t.toneMapping!==Bn?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=sh(o),o=Gd(o,t),o=Vd(o,t),a=sh(a),a=Gd(a,t),a=Vd(a,t),o=Wd(o),a=Wd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+v+o,_=x+p+a,y=zd(s,s.VERTEX_SHADER,M),T=zd(s,s.FRAGMENT_SHADER,_);s.attachShader(m,y),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",U=L.trim(),H=B.trim(),X=P.trim(),k=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,T);else{let Y=Hd(s,y,"vertex"),z=Hd(s,T,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+Y+`
`+z)}else U!==""?We("WebGLProgram: Program Info Log:",U):(H===""||X==="")&&(ee=!1);ee&&(A.diagnostics={runnable:k,programLog:U,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:p}})}s.deleteShader(y),s.deleteShader(T),g=new Cs(s,m),b=E_(s,m)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,p_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var O_=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function U_(i){return i===yi||i===Fr||i===Or}function B_(i,e,t,n,s,r){let o=new nr,a=new rh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,b,C,A,L,B){let P=A.fog,U=L.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||H,X),ee=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ie=z!==void 0?z.length:0,se=0;U.morphAttributes.position!==void 0&&(se=1),U.morphAttributes.normal!==void 0&&(se=2),U.morphAttributes.color!==void 0&&(se=3);let Be,K,pe,be;if(ee){let Ee=Hn[ee];Be=Ee.vertexShader,K=Ee.fragmentShader}else{Be=g.vertexShader,K=g.fragmentShader;let Ee=a.getVertexShaderStage(g),nt=a.getFragmentShaderStage(g);a.update(g,Ee,nt),pe=Ee.id,be=nt.id}let Fe=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Re=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,Ie=!!g.map,Ce=!!g.matcap,$e=!!k,J=$e&&k.isPMREMTexture===!0,ce=!!g.aoMap,$=!!g.lightMap,ne=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,ze=!!g.displacementMap,Pe=!!g.emissiveMap,Ze=!!g.metalnessMap,Qe=!!g.roughnessMap,st=g.anisotropy>0,D=g.clearcoat>0,yt=g.diffuseRoughness>0,Je=g.dispersion>0,ct=g.retroreflectivity>0,me=g.iridescence>0,At=g.sheen>0,Ge=g.transmission>0,Ye=st&&!!g.anisotropyMap,R=D&&!!g.clearcoatMap,S=D&&!!g.clearcoatNormalMap,G=D&&!!g.clearcoatRoughnessMap,oe=yt&&!!g.diffuseRoughnessMap,te=me&&!!g.iridescenceMap,ge=me&&!!g.iridescenceThicknessMap,_e=At&&!!g.sheenColorMap,Q=At&&!!g.sheenRoughnessMap,j=!!g.specularMap,xe=!!g.specularColorMap,Le=!!g.specularIntensityMap,I=Ge&&!!g.transmissionMap,Z=Ge&&!!g.thicknessMap,ae=!!g.gradientMap,de=!!g.alphaMap,Me=g.alphaTest>0,Se=!!g.alphaHash,Xe=!!g.extensions,le=Bn;g.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(le=i.toneMapping);let et=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Be,fragmentShader:K,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ce,envMap:$e,envMapMode:$e&&k.mapping,envMapPMREM:J,envMapMaxLod:J?et.length-1:null,envMapSize:J?et[0].width:null,aoMap:ce,lightMap:$,bumpMap:ne,normalMap:re,displacementMap:ze,emissiveMap:Pe,normalMapObjectSpace:re&&g.normalMapType===cd,normalMapTangentSpace:re&&g.normalMapType===Qa,packedNormalMap:re&&g.normalMapType===Qa&&U_(g.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:st,anisotropyMap:Ye,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:yt,diffuseRoughnessMap:oe,dispersion:Je,retroreflection:ct,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:At,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:j,specularColorMap:xe,specularIntensityMap:Le,transmission:Ge,transmissionMap:I,thicknessMap:Z,gradientMap:ae,opaque:g.transparent===!1&&g.blending===As&&g.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:Se,combine:g.combine,mapUv:Ie&&f(g.map.channel),aoMapUv:ce&&f(g.aoMap.channel),lightMapUv:$&&f(g.lightMap.channel),bumpMapUv:ne&&f(g.bumpMap.channel),normalMapUv:re&&f(g.normalMap.channel),displacementMapUv:ze&&f(g.displacementMap.channel),emissiveMapUv:Pe&&f(g.emissiveMap.channel),metalnessMapUv:Ze&&f(g.metalnessMap.channel),roughnessMapUv:Qe&&f(g.roughnessMap.channel),anisotropyMapUv:Ye&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:xe&&f(g.specularColorMap.channel),specularIntensityMapUv:Le&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:de&&f(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(re||st),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Ie||de),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qt,flipSided:g.side===Jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)b.push(C),b.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=d[g.type],C;if(b){let A=Hn[b];C=Td.clone(A.uniforms)}else C=g.uniforms;return C}function _(g,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new F_(i,b,g,s),c.push(C),h.set(b,C)),C}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function z_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,v,p,x){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:x},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=o(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=p,M.group=x),e++,M}function l(d,f,m,v,p,x,M){M.reversedDepth===!0&&(p=-p);let _=a(d,f,m,v,p,x);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(d,f,m,v,p,x){let M=a(d,f,m,v,p,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||k_),n.length>1&&n.sort(f||$d),s.length>1&&s.sort(f||$d)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new tt};break;case"SpotLight":t={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W_=0;function X_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $_(i){let e=new G_,t=V_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new gt,o=new gt;function a(c){let h=0,u=0,d=0,f=0,m=0,v=0,p=0,x=0,M=0,_=0,y=0,T=0,E=0,g=0,b=0,C=0;c.sort(X_);for(let L=0,B=c.length;L<B;L++){let P=c[L],U=P.color,H=P.intensity,X=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yi?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*H,u+=U.g*H,d+=U.b*H;else if(P.isSunLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=k;let ie=Y.getViewportCount();for(let se=0;se<ie;se++)n.sunShadowMatrix[v+se]=Y.getMatrix(se),n.sunShadowCascade[v+se]=Y._cascadeData[se];v+=ie,m++}n.sun[f]=ee,f++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=ee,p++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(U).multiplyScalar(H),ee.distance=X,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,n.spot[M]=ee;let Y=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Y.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[M]=Y.matrix,P.castShadow){let z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=k,g++}M++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(U).multiplyScalar(H),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=ee,_++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let Y=P.shadow,z=t.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=P.shadow.matrix,E++}n.point[x]=ee,x++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(H),ee.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[y]=ee,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==E||A.numSpotShadows!==g||A.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=_,n.point.length=x,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=p,A.pointLength=x,A.spotLength=M,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=E,A.numSpotShadows=g,A.numSpotMaps=b,n.version=W_++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,p=0,x=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(y.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function Yd(i){let e=new $_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function q_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yd(i),e.set(s,[a])):r>=o.length?(a=new Yd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,Z_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],J_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Kd=new gt,Br=new F,jc=new F;function Q_(i,e,t){let n=new di,s=new he,r=new he,o=new Mt,a=new ta,l=new na,c={},h=t.maxTextureSize,u={[xi]:Jt,[Jt]:xi,[Qt]:Qt},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Y_,fragmentShader:K_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ut;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new O(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let x=this.type;this.render=function(E,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===ku&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fi);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Oi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=x!==this.type;P&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=E.length;U<H;U++){let X=E[U],k=X.shadow;if(k===void 0){We("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ee=k.getFrameExtents();s.multiply(ee),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,k.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ts){if(X.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new rn(s.x,s.y,{format:yi,type:wn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Qn(s.x,s.y,cn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Dn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt}else X.isPointLight?(k.map=new kr(s.x),k.map.depthTexture=new ur(s.x,En)):(k.map=new rn(s.x,s.y),k.map.depthTexture=new Qn(s.x,s.y,En)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Dn,this.type===Fi?(k.map.depthTexture.compareFunction=Y?kc:zc,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);let ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let se=0;se<z;se++){let Be=k.getCamera(se);if(X.isPointLight){let K=k.camera,pe=k.matrix,be=X.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),Br.setFromMatrixPosition(X.matrixWorld),K.position.copy(Br),jc.copy(K.position),jc.add(Z_[se]),K.up.copy(J_[se]),K.lookAt(jc),K.updateMatrixWorld(),pe.makeTranslation(-Br.x,-Br.y,-Br.z),Kd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Kd,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(se);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(o)}n=k.getFrustum(se),y(g,b,Be,X,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Ts&&M(k,b),k.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,L)};function M(E,g){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new rn(s.x,s.y,{format:yi,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,b,f,v,null)}function _(E,g,b,C){let A=null,L=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=A.uuid,P=g.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let H=U[P];H===void 0&&(H=A.clone(),U[P]=H,g.addEventListener("dispose",T)),A=H}if(A.visible=g.visible,A.wireframe=g.wireframe,C===Ts?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=b}return A}function y(E,g,b,C,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ts)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let U=e.update(E),H=E.material;if(Array.isArray(H)){let X=U.groups;for(let k=0,ee=X.length;k<ee;k++){let Y=X[k],z=H[Y.materialIndex];if(z&&z.visible){let ie=_(E,z,C,L);E.onBeforeShadow(i,E,g,b,U,ie,Y),i.renderBufferDirect(b,null,U,ie,E,Y),E.onAfterShadow(i,E,g,b,U,ie,Y)}}}else if(H.visible){let X=_(E,H,C,L);E.onBeforeShadow(i,E,g,b,U,X,null),i.renderBufferDirect(b,null,U,X,E,null),E.onAfterShadow(i,E,g,b,U,X,null)}}let P=E.children;for(let U=0,H=P.length;U<H;U++)y(P[U],g,b,C,A,L)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function j_(i,e){function t(){let I=!1,Z=new Mt,ae=null,de=new Mt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!I&&(i.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){I=Me},setClear:function(Me,Se,Xe,le,et){et===!0&&(Me*=le,Se*=le,Xe*=le),Z.set(Me,Se,Xe,le),de.equals(Z)===!1&&(i.clearColor(Me,Se,Xe,le),de.copy(Z))},reset:function(){I=!1,ae=null,de.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,ae=null,de=null,Me=null;return{setReversed:function(Se){if(Z!==Se){let Xe=e.get("EXT_clip_control");Se?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Z=Se;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return Z},setTest:function(Se){Se?ue(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!I&&(i.depthMask(Se),ae=Se)},setFunc:function(Se){if(Z&&(Se=yd[Se]),de!==Se){switch(Se){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Se}},setLocked:function(Se){I=Se},setClear:function(Se){Me!==Se&&(Me=Se,Z&&(Se=1-Se),i.clearDepth(Se))},reset:function(){I=!1,ae=null,de=null,Me=null,Z=!1}}}function s(){let I=!1,Z=null,ae=null,de=null,Me=null,Se=null,Xe=null,le=null,et=null;return{setTest:function(Ue){I||(Ue?ue(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Ue){Z!==Ue&&!I&&(i.stencilMask(Ue),Z=Ue)},setFunc:function(Ue,Ee,nt){(ae!==Ue||de!==Ee||Me!==nt)&&(i.stencilFunc(Ue,Ee,nt),ae=Ue,de=Ee,Me=nt)},setOp:function(Ue,Ee,nt){(Se!==Ue||Xe!==Ee||le!==nt)&&(i.stencilOp(Ue,Ee,nt),Se=Ue,Xe=Ee,le=nt)},setLocked:function(Ue){I=Ue},setClear:function(Ue){et!==Ue&&(i.clearStencil(Ue),et=Ue)},reset:function(){I=!1,Z=null,ae=null,de=null,Me=null,Se=null,Xe=null,le=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,x=null,M=null,_=null,y=null,T=null,E=null,g=null,b=new tt(0,0,0),C=0,A=!1,L=null,B=null,P=null,U=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=ee>=2);let z=null,ie={},se=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),K=new Mt().fromArray(se),pe=new Mt().fromArray(Be);function be(I,Z,ae,de){let Me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(I,Se),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ae;Xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Z+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Se}let Fe={};Fe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(us),re(!1),ze(xc),ue(i.CULL_FACE),$(Oi);function ue(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Re(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ft(I,Z){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[I]===Z?!1:(i.bindFramebuffer(I,Z),d[I]=Z,!0)}function Ie(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Ce(I,Z){let ae=m,de=!1;if(I){ae=f.get(Z),ae===void 0&&(ae=[],f.set(Z,ae));let Me=I.textures;if(ae.length!==Me.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Xe=Me.length;Se<Xe;Se++)ae[Se]=i.COLOR_ATTACHMENT0+Se;ae.length=Me.length,de=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,de=!0);de&&i.drawBuffers(ae)}function $e(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let J={[Ui]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};J[Wu]=i.MIN,J[Xu]=i.MAX;let ce={[$u]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function $(I,Z,ae,de,Me,Se,Xe,le,et,Ue){if(I===Oi){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),I!==Hu){if(I!==x||Ue!==A){if((M!==Ui||T!==Ui)&&(i.blendEquation(i.FUNC_ADD),M=Ui,T=Ui),Ue)switch(I){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}_=null,y=null,E=null,g=null,b.set(0,0,0),C=0,x=I,A=Ue}return}Me=Me||Z,Se=Se||ae,Xe=Xe||de,(Z!==M||Me!==T)&&(i.blendEquationSeparate(J[Z],J[Me]),M=Z,T=Me),(ae!==_||de!==y||Se!==E||Xe!==g)&&(i.blendFuncSeparate(ce[ae],ce[de],ce[Se],ce[Xe]),_=ae,y=de,E=Se,g=Xe),(le.equals(b)===!1||et!==C)&&(i.blendColor(le.r,le.g,le.b,et),b.copy(le),C=et),x=I,A=!1}function ne(I,Z){I.side===Qt?Re(i.CULL_FACE):ue(i.CULL_FACE);let ae=I.side===Jt;Z&&(ae=!ae),re(ae),I.blending===As&&I.transparent===!1?$(Oi):$(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let de=I.stencilWrite;a.setTest(de),de&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ze(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function ze(I){I!==Bu?(ue(i.CULL_FACE),I!==B&&(I===xc?i.cullFace(i.BACK):I===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),B=I}function Pe(I){I!==P&&(k&&i.lineWidth(I),P=I)}function Ze(I,Z,ae){I?(ue(i.POLYGON_OFFSET_FILL),(U!==Z||H!==ae)&&(U=Z,H=ae,o.getReversed()&&(Z=-Z,ae=-ae),i.polygonOffset(Z,ae))):Re(i.POLYGON_OFFSET_FILL)}function Qe(I){I?ue(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function st(I){I===void 0&&(I=i.TEXTURE0+X-1),z!==I&&(i.activeTexture(I),z=I)}function D(I,Z,ae){ae===void 0&&(z===null?ae=i.TEXTURE0+X-1:ae=z);let de=ie[ae];de===void 0&&(de={type:void 0,texture:void 0},ie[ae]=de),(de.type!==I||de.texture!==Z)&&(z!==ae&&(i.activeTexture(ae),z=ae),i.bindTexture(I,Z||Fe[I]),de.type=I,de.texture=Z)}function yt(){let I=ie[z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function me(){try{i.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function At(){try{i.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function oe(){try{i.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function te(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ge(I,Z){u[I]!==Z&&(i.pixelStorei(I,Z),u[I]=Z)}function _e(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Q(I){pe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function j(I,Z){let ae=c.get(Z);ae===void 0&&(ae=new WeakMap,c.set(Z,ae));let de=ae.get(I);de===void 0&&(de=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,de,de),ae.set(I,de))}function xe(I,Z,ae){let Me=c.get(Z).get(I);l[Me]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,ie={},d={},l={},f=new WeakMap,m=[],v=null,p=!1,x=null,M=null,_=null,y=null,T=null,E=null,g=null,b=new tt(0,0,0),C=0,A=!1,L=null,B=null,P=null,U=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Re,bindFramebuffer:ft,getBoundFramebuffer:Ie,drawBuffers:Ce,useProgram:$e,setBlending:$,setMaterial:ne,setFlipSided:re,setCullFace:ze,setLineWidth:Pe,setPolygonOffset:Ze,setScissorTest:Qe,activeTexture:st,bindTexture:D,unbindTexture:yt,compressedTexImage2D:Je,compressedTexImage3D:ct,texImage2D:G,texImage3D:oe,pixelStorei:ge,getParameter:te,updateUBOMapping:j,uniformBlockBinding:xe,texStorage2D:R,texStorage3D:S,texSubImage2D:me,texSubImage3D:At,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ye,scissor:_e,viewport:Q,reset:Le}}function ey(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return p?new OffscreenCanvas(R,S):js("canvas")}function M(R,S,G){let oe=1,te=Ye(R);if((te.width>G||te.height>G)&&(oe=G/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(oe*te.width),_e=Math.floor(oe*te.height);d===void 0&&(d=x(ge,_e));let Q=S?x(ge,_e):d;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(R,0,0,ge,_e),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function _(R){return R.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,S,G,oe,te,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===i.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===i.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===i.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let j=ge?Qs:lt.getTransfer(te);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=j===mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===i.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(R,S){let G;return R?S===null||S===En||S===zi?G=i.DEPTH24_STENCIL8:S===cn?G=i.DEPTH32F_STENCIL8:S===Rs&&(G=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===En||S===zi?G=i.DEPTH_COMPONENT24:S===cn?G=i.DEPTH_COMPONENT32F:S===Rs&&(G=i.DEPTH_COMPONENT16),G}function b(R,S){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==Yt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),v.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function L(R){P(R.target)}function B(R){U(R.target)}function P(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function U(R){R.removeEventListener("dispose",B),A(R),ee(R)}function H(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):P(S))}m.clear(),u.clear()}function X(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,oe=f.get(G);if(oe){let te=oe[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(R),Object.keys(oe).length===0&&f.delete(G)}n.remove(R)}function k(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let G=R.source,oe=f.get(G);delete oe[S.__cacheKey],o.memory.textures--}function ee(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&P(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ge=0;ge<S.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let oe=R.textures;for(let te=0,ge=oe.length;te<ge;te++){let _e=n.get(oe[te]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(oe[te])}n.remove(R)}let Y=0;function z(){Y=0}function ie(){return Y}function se(R){Y=R}function Be(){let R=Y;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function pe(R,S){let G=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let oe=R.image;if(oe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function be(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Fe(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function ue(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){ne(G,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Re={[Kn]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},ft={[Tt]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Ie={[ud]:i.NEVER,[Hc]:i.ALWAYS,[dd]:i.LESS,[zc]:i.LEQUAL,[fd]:i.EQUAL,[kc]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function Ce(R,S){let G=S.magFilter,oe=S.minFilter;if(S.type===cn&&S.format!==Dn&&S.format!==zn&&e.has("OES_texture_float_linear")===!1&&((G!==Tt||oe!==Tt&&oe!==pa)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Tt,oe=oe!==Tt&&oe!==Yt&&S.mipmaps.length>0?pa:Tt),i.texParameteri(R,i.TEXTURE_WRAP_S,Re[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Re[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Re[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ft[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ft[oe]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tt||S.minFilter!==Lc&&S.minFilter!==Bi||S.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $e(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),C(S));let oe=S.source,te=f.get(oe);te===void 0&&(te={},f.set(oe,te));let ge=K(S);if(ge!==R.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[ge].usedTimes++;let _e=te[R.__cacheKey];_e!==void 0&&(te[R.__cacheKey].usedTimes--,_e.usedTimes===0&&k(S)),R.__cacheKey=ge,R.__webglTexture=te[ge].texture}return G}function J(R,S,G){return Math.floor(Math.floor(R/G)/S)}function ce(R,S,G,oe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,oe,S.data);else{ge.sort((Le,I)=>Le.start-I.start);let _e=0;for(let Le=1;Le<ge.length;Le++){let I=ge[_e],Z=ge[Le],ae=I.start+I.count,de=J(Z.start,S.width,4),Me=J(I.start,S.width,4);Z.start<=ae+1&&de===Me&&J(Z.start+Z.count-1,S.width,4)===de?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++_e,ge[_e]=Z)}ge.length=_e+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Le=0,I=ge.length;Le<I;Le++){let Z=ge[Le],ae=Math.floor(Z.start/4),de=Math.ceil(Z.count/4),Me=ae%S.width,Se=Math.floor(ae/S.width),Xe=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,Me,Se,Xe,le,G,oe,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function $(R,S,G){let oe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=i.TEXTURE_3D);let te=$e(R,S),ge=S.source;t.bindTexture(oe,R.__webglTexture,i.TEXTURE0+G);let _e=n.get(ge);if(ge.version!==_e.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let le=lt.getPrimaries(lt.workingColorSpace),et=S.colorSpace===ti?null:lt.getPrimaries(S.colorSpace),Ue=S.colorSpace===ti||le===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=M(S.image,!1,s.maxTextureSize);j=Ge(S,j);let xe=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),I=E(S.internalFormat,xe,Le,S.normalized,S.colorSpace,S.isVideoTexture);Ce(oe,S);let Z,ae=S.mipmaps,de=S.isVideoTexture!==!0,Me=_e.__version===void 0||te===!0,Se=ge.dataReady,Xe=b(S,j);if(S.isDepthTexture)I=g(S.format===zn,S.type),Me&&(de?t.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,xe,Le,null));else if(S.isDataTexture)if(ae.length>0){de&&Me&&t.texStorage2D(i.TEXTURE_2D,Xe,I,ae[0].width,ae[0].height);for(let le=0,et=ae.length;le<et;le++)Z=ae[le],de?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Le,Z.data):t.texImage2D(i.TEXTURE_2D,le,I,Z.width,Z.height,0,xe,Le,Z.data);S.generateMipmaps=!1}else de?(Me&&t.texStorage2D(i.TEXTURE_2D,Xe,I,j.width,j.height),Se&&ce(S,j,xe,Le)):t.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,xe,Le,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,I,ae[0].width,ae[0].height,j.depth);for(let le=0,et=ae.length;le<et;le++)if(Z=ae[le],S.format!==Tn)if(xe!==null)if(de){if(Se)if(S.layerUpdates.size>0){let Ue=Jc(Z.width,Z.height,S.format,S.type);for(let Ee of S.layerUpdates){let nt=Z.data.subarray(Ee*Ue/Z.data.BYTES_PER_ELEMENT,(Ee+1)*Ue/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ee,Z.width,Z.height,1,xe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,Z.width,Z.height,j.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,xe,Le,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,Z.width,Z.height,j.depth,0,xe,Le,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{de&&Me&&t.texStorage2D(i.TEXTURE_2D,Xe,I,ae[0].width,ae[0].height);for(let le=0,et=ae.length;le<et;le++)Z=ae[le],S.format!==Tn?xe!==null?de?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Le,Z.data):t.texImage2D(i.TEXTURE_2D,le,I,Z.width,Z.height,0,xe,Le,Z.data)}else if(S.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,I,j.width,j.height,j.depth),Se)if(S.layerUpdates.size>0){let le=Jc(j.width,j.height,S.format,S.type);for(let et of S.layerUpdates){let Ue=j.data.subarray(et*le/j.data.BYTES_PER_ELEMENT,(et+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,xe,Le,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xe,Le,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,xe,Le,j.data);else if(S.isData3DTexture)de?(Me&&t.texStorage3D(i.TEXTURE_3D,Xe,I,j.width,j.height,j.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xe,Le,j.data)):t.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,xe,Le,j.data);else if(S.isFramebufferTexture){if(Me)if(de)t.texStorage2D(i.TEXTURE_2D,Xe,I,j.width,j.height);else{let le=j.width,et=j.height;for(let Ue=0;Ue<Xe;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,I,le,et,0,xe,Le,null),le>>=1,et>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==le){le.appendChild(j),u.add(S),le.onpaint=nt=>{let It=nt.changedElements;for(let pn of u)It.includes(pn.image)&&(pn.needsUpdate=!0)},le.requestPaint();return}let et;try{et=le.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;le.requestPaint();return}let Ue=Math.ceil(et.width),Ee=Math.ceil(et.height);if(Ue===0||Ee===0)return;(Me||R.__width!==Ue||R.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ue,R.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ue,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(de&&Me){let le=Ye(ae[0]);t.texStorage2D(i.TEXTURE_2D,Xe,I,le.width,le.height)}for(let le=0,et=ae.length;le<et;le++)Z=ae[le],de?Se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,Le,Z):t.texImage2D(i.TEXTURE_2D,le,I,xe,Le,Z);S.generateMipmaps=!1}else if(de){if(Me){let le=Ye(j);t.texStorage2D(i.TEXTURE_2D,Xe,I,le.width,le.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Le,j)}else t.texImage2D(i.TEXTURE_2D,0,I,xe,Le,j);_(S)&&S.mipmapsAutoUpdate===!0&&y(oe),_e.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ne(R,S,G){if(S.image.length!==6)return;let oe=$e(R,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ge=n.get(te);if(te.version!==ge.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let _e=lt.getPrimaries(lt.workingColorSpace),Q=S.colorSpace===ti?null:lt.getPrimaries(S.colorSpace),j=S.colorSpace===ti||_e===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,Le=S.image[0]&&S.image[0].isDataTexture,I=[];for(let Ee=0;Ee<6;Ee++)!xe&&!Le?I[Ee]=M(S.image[Ee],!0,s.maxCubemapSize):I[Ee]=Le?S.image[Ee].image:S.image[Ee],I[Ee]=Ge(S,I[Ee]);let Z=I[0],ae=r.convert(S.format,S.colorSpace),de=r.convert(S.type),Me=E(S.internalFormat,ae,de,S.normalized,S.colorSpace),Se=S.isVideoTexture!==!0,Xe=ge.__version===void 0||oe===!0,le=te.dataReady,et=b(S,Z);Ce(i.TEXTURE_CUBE_MAP,S);let Ue;if(S.isDepthTexture){if(Me=g(S.format===zn,S.type),Xe)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,Z.width,Z.height,0,ae,de,null)}else if(xe){Se&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Me,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){Ue=I[Ee].mipmaps;for(let nt=0;nt<Ue.length;nt++){let It=Ue[nt];S.format!==Tn?ae!==null?Se?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,It.width,It.height,ae,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,Me,It.width,It.height,0,It.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,It.width,It.height,ae,de,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,Me,It.width,It.height,0,ae,de,It.data)}}}else{if(Ue=S.mipmaps,Se&&Xe){Ue.length>0&&et++;let Ee=Ye(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Le){Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,I[Ee].width,I[Ee].height,ae,de,I[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,I[Ee].width,I[Ee].height,0,ae,de,I[Ee].data);for(let nt=0;nt<Ue.length;nt++){let pn=Ue[nt].image[Ee].image;Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,pn.width,pn.height,ae,de,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,Me,pn.width,pn.height,0,ae,de,pn.data)}}else{Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,de,I[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,ae,de,I[Ee]);for(let nt=0;nt<Ue.length;nt++){let It=Ue[nt];Se?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,ae,de,It.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,Me,ae,de,It.image[Ee])}}}_(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=te.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function re(R,S,G,oe,te,ge){let _e=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),j=E(G.internalFormat,_e,Q,G.normalized,G.colorSpace),xe=n.get(S),Le=n.get(G);if(Le.__renderTarget=S,!xe.__hasExternalTextures){let I=Math.max(1,S.width>>ge),Z=Math.max(1,S.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,j,I,Z,S.depth,0,_e,Q,null):t.texImage2D(te,ge,j,I,Z,0,_e,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,Le.__webglTexture,0,ct(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,Le.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let oe=S.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,ge=g(S.stencilBuffer,te),_e=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(S),ge,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let oe=S.textures;for(let te=0;te<oe.length;te++){let ge=oe[te],_e=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),j=E(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);me(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(S),j,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,S,G){let oe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(S.depthTexture);te.__renderTarget=S;let ge=oe?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),oe?ue(S.depthTexture,0):pe(S.depthTexture,0);let _e=te.__webglTexture,Q=ct(S),j=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xe=S.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Dn)me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,j,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,j,_e,0);else if(S.depthTexture.format===zn)me(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,j,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),oe){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=oe}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Pe(S.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Pe(S.__webglFramebuffer[0],R,0):Pe(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]===void 0)S.__webglDepthbuffer[oe]=i.createRenderbuffer(),ze(S.__webglDepthbuffer[oe],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ze(S.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,S,G){let oe=n.get(R);S!==void 0&&re(oe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ze(R)}function st(R){let S=R.texture,G=n.get(R),oe=n.get(S);R.addEventListener("dispose",B),C(R);let te=R.textures,ge=R.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=S.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<S.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Q=0,j=te.length;Q<j;Q++){let xe=n.get(te[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let j=te[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=r.convert(j.format,j.colorSpace),Le=r.convert(j.type),I=E(j.internalFormat,xe,Le,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=ct(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)re(G.__webglFramebuffer[Q][j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else re(G.__webglFramebuffer[Q],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,j=te.length;Q<j;Q++){let xe=te[Q],Le=n.get(xe),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Le.__webglTexture),Ce(I,xe),re(G.__webglFramebuffer,R,xe,i.COLOR_ATTACHMENT0+Q,I,0),_(xe)&&y(I)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Ce(Q,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)re(G.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,Q,j);else re(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Q,0);_(S)?y(Q):S.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ze(R)}function D(R){let S=R.textures;for(let G=0,oe=S.length;G<oe;G++){let te=S[G];if(_(te)&&te.mipmapsAutoUpdate===!0){let ge=T(R),_e=n.get(te).__webglTexture;t.bindTexture(ge,_e),y(ge),t.unbindTexture()}}}let yt=[];function Je(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,G=R.width,oe=R.height,te=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),Q=S.length>1;if(Q)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Le=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,te,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Le=n.get(S[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function me(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ge(R,S){let G=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Js&&G!==ti&&(lt.getTransfer(G)===mt?(oe!==Tn||te!==en)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",G)),S}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=z,this.getTextureUnits=ie,this.setTextureUnits=se,this.setTexture2D=pe,this.setTexture2DArray=be,this.setTexture3D=Fe,this.setTextureCube=ue,this.rebindTextures=Qe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=me,this.dispose=H}function ty(i,e){function t(n,s=ti){let r,o=lt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Dn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===_a)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Nr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===Sa||n===Ea||n===wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Fr||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Aa)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ca)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===La||n===Da||n===Na||n===Fa||n===Oa||n===Ua||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===qa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Za||n===Or||n===Ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new ah,x={},M=t.getContextAttributes(),_=null,y=null,T=[],E=[],g=new he,b=null,C=null,A=new Vt;A.viewport=new Mt;let L=new Vt;L.viewport=new Mt;let B=[A,L],P=new fa,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=T[K];return pe===void 0&&(pe=new gs,T[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=T[K];return pe===void 0&&(pe=new gs,T[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=T[K];return pe===void 0&&(pe=new gs,T[K]=pe),pe.getHandSpace()};function X(K){let pe=E.indexOf(K.inputSource);if(pe===-1)return;let be=T[pe];be!==void 0&&(be.update(K.inputSource,K.frame,c||o),be.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ee);for(let K=0;K<T.length;K++){let pe=E[K];pe!==null&&(E[K]=null,T[K].disconnect(pe))}U=null,H=null,p.reset();for(let K in x)delete x[K];if(e.setRenderTarget(_),f=null,d=null,u=null,s=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Fe=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?zn:Dn,Fe=M.stencil?zi:En);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:Tn,type:en,depthTexture:new Qn(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(K){for(let pe=0;pe<K.removed.length;pe++){let be=K.removed[pe],Fe=E.indexOf(be);Fe>=0&&(E[Fe]=null,T[Fe].disconnect(be))}for(let pe=0;pe<K.added.length;pe++){let be=K.added[pe],Fe=E.indexOf(be);if(Fe===-1){for(let Re=0;Re<T.length;Re++)if(Re>=E.length){E.push(be),Fe=Re;break}else if(E[Re]===null){E[Re]=be,Fe=Re;break}if(Fe===-1)break}let ue=T[Fe];ue&&ue.connect(be)}}function Y(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pe=K.near,be=K.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(be=p.depthFar)),P.near=L.near=A.near=pe,P.far=L.far=A.far=be,(U!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,H=P.far),P.layers.mask=K.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Fe=K.parent,ue=P.cameras;Y(P,Fe);for(let Re=0;Re<ue.length;Re++)Y(ue[Re],Fe);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),z(K,P,Fe)};function z(K,pe,be){be===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ps*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return x[K]};let ie=null;function se(K,pe){if(h=pe.getViewerPose(c||o),m=pe,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Fe=!1;be.length!==P.cameras.length&&(P.cameras.length=0,Fe=!0);for(let Ie=0;Ie<be.length;Ie++){let Ce=be[Ie],$e=null;if(f!==null)$e=f.getViewport(Ce);else{let ce=u.getViewSubImage(d,Ce);$e=ce.viewport,Ie===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let J=B[Ie];J===void 0&&(J=new Vt,J.layers.enable(Ie),J.viewport=new Mt,B[Ie]=J),J.matrix.fromArray(Ce.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ce.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(P.matrix.copy(J.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Fe===!0&&P.cameras.push(J)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ie=u.getDepthInformation(be[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<be.length;Ie++){let Ce=be[Ie].camera;if(Ce){let $e=x[Ce];$e||($e=new dr,x[Ce]=$e);let J=u.getCameraImage(Ce);$e.sourceTexture=J}}}}for(let be=0;be<T.length;be++){let Fe=E[be],ue=T[be];Fe!==null&&ue!==void 0&&ue.update(Fe,pe,c||o)}ie&&ie(K,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Be=new Zd;Be.setAnimationLoop(se),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},sy=new gt,af=new Ke;af.set(-1,0,0,0,1,0,0,0,1);function ry(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Yc(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,M,_,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,y)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,M,_):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Jt&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Jt&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let M=e.get(x),_=M.envMap,y=M.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(af),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,M,_){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*M,p.scale.value=_*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,M){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jt&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let M=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,e,t,n){let s={},r={};function o(M,_){let y=_.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,_){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let T=_.program;n.updateUBOMapping(M,T);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let _=i.createBuffer(),y=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(M){let _=s[M.id],y=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,g=y.length;E<g;E++){let b=y[E];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],E,C,T);else h(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,_,y,T){if(d(M,_,y,T)===!0){let E=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let C=0;C<g.length;C++){let A=g[C],L=v(A,!0);u(A,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function u(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function d(M,_,y,T){let E=M.value,g=_+"_"+y;if(Array.isArray(E)){T[g]===void 0&&(T[g]=[]);let b=T[g],C=!1;for(let A=0;A<E.length;A++)f(E[A],b,A)===!0&&(C=!0);return C}return f(E,T,g)}function f(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{let T=_[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let _=M.uniforms,y=0,T=16;for(let g=0,b=_.length;g<b;g++){let C=Array.isArray(_[g])?_[g]:[_[g]];for(let A=0,L=C.length;A<L;A++){let B=C[A],P=Array.isArray(B.value)?B.value:[B.value],U=Array.isArray(_[g])||Array.isArray(B.value),H=y;for(let k=0,ee=P.length;k<ee;k++){let Y=P[k],z=v(Y,U),ie=y%T,se=ie%z.boundary,Be=ie+se;y+=se,Be!==0&&T-Be<z.storage&&(y+=T-Be),k===0&&(H=y),y+=z.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let E=y%T;return E>0&&(y+=T-E),M.__size=y,M.__cache={},this}function v(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):We("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let _=M.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function ly(){return kn===null&&(kn=new lr(ay,16,16,yi,wn),kn.name="DFG_LUT",kn.minFilter=Yt,kn.magFilter=Yt,kn.wrapS=Pn,kn.wrapT=Pn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var rl=class{constructor(e={}){let{canvas:t=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=f,p=new Set([Ma,va,ya]),x=new Set([en,En,Rs,zi,ga,xa]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,g=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,B=null,P=null,U=null,H=null;this._outputColorSpace=Ct;let X=0,k=0,ee=null,Y=-1,z=null,ie=new Mt,se=new Mt,Be=null,K=new tt(0),pe=0,be=t.width,Fe=t.height,ue=1,Re=null,ft=null,Ie=new Mt(0,0,be,Fe),Ce=new Mt(0,0,be,Fe),$e=!1,J=new di,ce=new qo,$=!1,ne=!1,re=new gt,ze=new F,Pe=new Mt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function st(){return ee===null?ue:1}let D=n;function yt(w,N){return t.getContext(w,N)}let Je,ct,me,At,Ge,Ye,R,S,G,oe,te,ge,_e,Q,j,xe,Le,I,Z,ae,de,Me,Se;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),D===null){let N="webgl2";if(D=yt(N,w),D===null)throw yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(w){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ve("WebGLRenderer: "+w.message),w}function Xe(){Je=new yx(D),Je.init(),de=new ty(D,Je),ct=new lx(D,Je,e,de),me=new j_(D,Je),ct.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),P=D.createFramebuffer(),U=D.createFramebuffer(),H=D.createFramebuffer(),At=new bx(D),Ge=new z_,Ye=new ey(D,Je,me,Ge,ct,de,At),R=new _x(A),S=new Mm(D),Me=new ox(D,S),G=new vx(D,S,At,Me),oe=new Ex(D,G,S,Me,At),I=new Sx(D,ct,Ye),j=new cx(Ge),te=new B_(A,R,Je,ct,Me,j),ge=new ry(A,Ge),_e=new H_,Q=new q_(Je),Le=new rx(A,R,me,oe,m,l),xe=new Q_(A,oe,ct),Se=new oy(D,At,ct,me),Z=new ax(D,Je,At),ae=new Mx(D,Je,At),At.programs=te.programs,A.capabilities=ct,A.extensions=Je,A.properties=Ge,A.renderLists=_e,A.shadowMap=xe,A.state=me,A.info=At}v!==en&&(C=new Tx(v,t.width,t.height,a,s,r));let le=new lh(A,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Je.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Je.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w===void 0||w===ue||(ue=w,this.setSize(be,Fe,!1))},this.getSize=function(w){return w.set(be,Fe)},this.setSize=function(w,N,q=!0){if(le.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,Fe=N,t.width=Math.floor(w*ue),t.height=Math.floor(N*ue),q===!0&&(t.style.width=w+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(be*ue,Fe*ue).floor()},this.setDrawingBufferSize=function(w,N,q){be=w,Fe=N,ue=q,t.width=Math.floor(w*q),t.height=Math.floor(N*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===en){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,N,q,V){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,N,q,V),me.viewport(ie.copy(Ie).multiplyScalar(st()).round())},this.getScissor=function(w){return w.copy(Ce)},this.setScissor=function(w,N,q,V){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,N,q,V),me.scissor(se.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){me.setScissorTest($e=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let V=0;if(w){let W=!1;if(ee!==null){let ye=ee.texture.format;W=p.has(ye)}if(W){let ye=ee.texture.type,De=x.has(ye),ve=Le.getClearColor(),Ae=Le.getClearAlpha(),ke=ve.r,qe=ve.g,at=ve.b;De?(M[0]=ke,M[1]=qe,M[2]=at,M[3]=Ae,D.clearBufferuiv(D.COLOR,0,M)):(_[0]=ke,_[1]=qe,_[2]=at,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),C!==null&&C.dispose(),Le.dispose(),_e.dispose(),Q.dispose(),Ye.dispose(),Ge.dispose(),R.dispose(),oe.dispose(),G.dispose(),Me.dispose(),Se.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",_h),le.removeEventListener("sessionend",yh),Si.stop()};function et(w){w.preventDefault(),er("WebGLRenderer: Context Lost."),L=!0}function Ue(){er("WebGLRenderer: Context Restored."),L=!1;let w=At.autoReset,N=xe.enabled,q=xe.autoUpdate,V=xe.needsUpdate,W=xe.type;Xe(),At.autoReset=w,xe.enabled=N,xe.autoUpdate=q,xe.needsUpdate=V,xe.type=W}function Ee(w){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function nt(w){let N=w.target;N.removeEventListener("dispose",nt),It(N)}function It(w){pn(w),Ge.remove(w)}function pn(w){let N=Ge.get(w).programs;N!==void 0&&(N.forEach(function(q){te.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,V,W,ye){N===null&&(N=Ze);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=Lf(w,N,q,V,W);me.setMaterial(V,De);let Ae=q.index,ke=1;if(V.wireframe===!0){if(Ae=G.getWireframeAttribute(q),Ae===void 0)return;ke=2}let qe=q.drawRange,at=q.attributes.position,Oe=qe.start*ke,ot=(qe.start+qe.count)*ke;ye!==null&&(Oe=Math.max(Oe,ye.start*ke),ot=Math.min(ot,(ye.start+ye.count)*ke)),Ae!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Ae.count)):at!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,at.count));let Rt=ot-Oe;if(Rt<0||Rt===1/0)return;Me.setup(W,V,ve,q,Ae);let vt,_t=Z;if(Ae!==null&&(vt=S.get(Ae),_t=ae,_t.setIndex(vt)),W.isMesh)V.wireframe===!0?(me.setLineWidth(V.wireframeLinewidth*st()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(W.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),me.setLineWidth(zt*st()),W.isLineSegments?_t.setMode(D.LINES):W.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else W.isPoints?_t.setMode(D.POINTS):W.isSprite&&_t.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zt=W._multiDrawStarts,Ne=W._multiDrawCounts,$t=W._multiDrawCount,pt=Ae?S.get(Ae).bytesPerElement:1,Ei=Ge.get(V).currentProgram.getUniforms();for(let kt=0;kt<$t;kt++)Ei.setValue(D,"_gl_DrawID",kt),_t.render(zt[kt]/pt,Ne[kt])}else if(W.isInstancedMesh)_t.renderInstances(Oe,Rt,W.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,zt);_t.renderInstances(Oe,Rt,Ne)}else _t.render(Oe,Rt)};function xh(w,N,q,V){B!==null&&w.isNodeMaterial&&B.setObject(V,w),$===!0&&j.setState(w,q,!1),w.transparent===!0&&w.side===Qt&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,Ns(w,N,V),w.side=xi,w.needsUpdate=!0,Ns(w,N,V),w.side=Qt):Ns(w,N,V)}this.compile=function(w,N,q=null){q===null&&(q=w),B!==null&&B.renderStart(w,N,q),E=Q.get(q),E.init(N),b.push(E),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,$=j.init(this.clippingPlanes,ne),$===!0&&j.setGlobalState(this.clippingPlanes,N),B!==null&&xe.render(E.state.shadowsArray,q,N);let V=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let ve=ye[De];xh(ve,q,N,W),V.add(ve)}else xh(ye,q,N,W),V.add(ye)}),E=b.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(w,N,q=null){let V=this.compile(w,N,q);return new Promise(W=>{function ye(){if(V.forEach(function(De){let Ae=Ge.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(De)}),V.size===0){W(w);return}setTimeout(ye,10)}Je.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let bl=null;function If(w){bl&&bl(w)}function _h(){Si.stop()}function yh(){Si.start()}let Si=new Zd;Si.setAnimationLoop(If),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){bl=w,le.setAnimationLoop(w),w===null?Si.stop():Si.start()},le.addEventListener("sessionstart",_h),le.addEventListener("sessionend",yh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(w,N);let q=le.enabled===!0&&le.isPresenting===!0,V=C!==null&&(ee===null||q)&&C.begin(A,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,ee),E=Q.get(w,b.length),E.init(N),E.state.textureUnits=Ye.getTextureUnits(),b.push(E),re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ce.setFromArrayCamera(N):J.setFromProjectionMatrix(re,un,N.reversedDepth),ne=this.localClippingEnabled,$=j.init(this.clippingPlanes,ne),T=_e.get(w,g.length),T.init(),g.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&Sl(De,N,-1/0,A.sortObjects)}Sl(w,N,0,A.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Re,ft),Qe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Qe&&Le.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),$===!0&&j.beginShadows();let W=E.state.shadowsArray;if(xe.render(W,w,N),$===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){let De=T.opaque,ve=T.transmissive;if(E.setupLights(),N.isArrayCamera){let Ae=N.cameras;if(ve.length>0)for(let ke=0,qe=Ae.length;ke<qe;ke++){let at=Ae[ke];Mh(De,ve,w,at)}Qe&&Le.render(w);for(let ke=0,qe=Ae.length;ke<qe;ke++){let at=Ae[ke];vh(T,w,at,at.viewport)}}else ve.length>0&&Mh(De,ve,w,N),Qe&&Le.render(w),vh(T,w,N)}ee!==null&&k===0&&(Ye.updateMultisampleRenderTarget(ee),Ye.updateRenderTargetMipmap(ee)),V&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),Me.resetDefaultState(),Y=-1,z=null,b.pop(),b.length>0?(E=b[b.length-1],Ye.setTextureUnits(E.state.textureUnits),$===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,B!==null&&B.renderEnd()};function Sl(w,N,q,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let De=N.isArrayCamera?ce:J;if(!w.frustumCulled||w.intersectsFrustum(De)){V&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(re);let ve=oe.update(w),Ae=w.material;Ae.visible&&T.push(w,ve,Ae,q,Pe.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let De=N.isArrayCamera?ce:J;if(!w.frustumCulled||w.intersectsFrustum(De)){let ve=oe.update(w),Ae=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Pe.copy(ve.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(re)),Array.isArray(Ae)){let ke=ve.groups;for(let qe=0,at=ke.length;qe<at;qe++){let Oe=ke[qe],ot=Ae[Oe.materialIndex];ot&&ot.visible&&T.push(w,ve,ot,q,Pe.z,Oe,N)}}else Ae.visible&&T.push(w,ve,Ae,q,Pe.z,null,N)}}}let ye=w.children;for(let De=0,ve=ye.length;De<ve;De++)Sl(ye[De],N,q,V)}function vh(w,N,q,V){let{opaque:W,transmissive:ye,transparent:De}=w;E.setupLightsView(q),$===!0&&j.setGlobalState(A.clippingPlanes,q),V&&me.viewport(ie.copy(V)),W.length>0&&Xr(W,N,q),ye.length>0&&Xr(ye,N,q),De.length>0&&Xr(De,N,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Mh(w,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Oe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new rn(1,1,{generateMipmaps:!0,type:Oe?wn:en,minFilter:Bi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ye=E.state.transmissionRenderTarget[V.id],De=V.viewport||ie;ye.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Ae=A.getActiveCubeFace(),ke=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(K),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Qe&&Le.render(q);let qe=A.toneMapping;A.toneMapping=Bn;let at=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),$===!0&&j.setGlobalState(A.clippingPlanes,V),Xr(w,q,V),Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Rt=N.length;ot<Rt;ot++){let vt=N[ot],{object:_t,geometry:zt,material:Ne,group:$t}=vt;if(Ne.side===Qt&&_t.layers.test(V.layers)){let pt=Ne.side;Ne.side=Jt,Ne.needsUpdate=!0,bh(_t,q,V,zt,Ne,$t),Ne.side=pt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye))}A.setRenderTarget(ve,Ae,ke),A.setClearColor(K,pe),at!==void 0&&(V.viewport=at),A.toneMapping=qe}function Xr(w,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ye=w.length;W<ye;W++){let De=w[W],{object:ve,geometry:Ae,group:ke}=De,qe=De.material;qe.allowOverride===!0&&V!==null&&(qe=V),ve.layers.test(q.layers)&&bh(ve,N,q,Ae,qe,ke)}}function bh(w,N,q,V,W,ye){B!==null&&W.isNodeMaterial&&B.setObject(w,W),w.onBeforeRender(A,N,q,V,W,ye),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,N,q,V,w,ye),W.transparent===!0&&W.side===Qt&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,A.renderBufferDirect(q,N,V,W,w,ye),W.side=xi,W.needsUpdate=!0,A.renderBufferDirect(q,N,V,W,w,ye),W.side=Qt):A.renderBufferDirect(q,N,V,W,w,ye),w.onAfterRender(A,N,q,V,W,ye)}function Sh(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function Ns(w,N,q){N.isScene!==!0&&(N=Ze);let V=Ge.get(w),W=E.state.lights,ye=E.state.shadowsArray,De=W.state.version,ve=te.getParameters(w,W.state,ye,N,q,E.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ve),ke=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,qe),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",nt),ke=new Map,V.programs=ke,V.programVariants=new Map);let at=ke.get(Ae);if(at!==void 0){if(V.currentProgram===at&&V.lightsStateVersion===De)return wh(w,ve),at}else ve.uniforms=te.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,q,ve),w.onBeforeCompile(ve,A),at=te.acquireProgram(ve,Ae),ke.set(Ae,at),V.uniforms=ve.uniforms;let Oe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=j.uniform),wh(w,ve),V.needsLights=Nf(w),V.lightsStateVersion=De,V.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.sunLights.value=W.state.sun,Oe.sunLightShadows.value=W.state.sunShadow,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.sunShadowMatrix.value=W.state.sunShadowMatrix,Oe.sunShadowCascade.value=W.state.sunShadowCascade,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Sh(E.state.lightProbeGridArray),V.currentProgram=at,V.uniformsList=null,at}function Pf(w,N,q,V,W){let ye=Ge.get(w),De=ye.currentProgram.id+","+V+","+W,ve=ye.programVariants.get(De);return ve===void 0?(ve=Ns(w,N,q),ye.programVariants.set(De,ve)):(ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),ve}function Eh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Cs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function wh(w,N){let q=Ge.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Lf(w,N,q,V,W){N.isScene!==!0&&(N=Ze),Ye.resetTextureUnits();let ye=N.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ve=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=R.get(V.envMap||De,Ae),qe=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,at=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,Rt=!!q.morphAttributes.color,vt=Bn;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(vt=A.toneMapping);let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=_t!==void 0?_t.length:0,Ne=Ge.get(V),$t=E.state.lights;if($===!0&&(ne===!0||w!==z)){let St=w===z&&V.id===Y;j.setState(V,w,St)}let pt=!1,Ei=!1;V.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==$t.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==ke||V.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==at||Ne.morphTargets!==Oe||Ne.morphNormals!==ot||Ne.morphColors!==Rt||Ne.morphTargetsCount!==zt||Ne.numLightProbeGrids!==Sh(E.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==vt)&&(Ei=!0):(pt=!0,Ne.__version=V.version);let kt=Ne.currentProgram;(pt===!0||Ei===!0)&&(kt=Ei===!0?Pf(V,N,W,ve,vt):Ns(V,N,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,kt,Ne));let $r=!1,ri=!1,wi=!1,dt=kt.getUniforms(),Ft=Ne.uniforms;if(me.useProgram(kt.program)&&($r=!0,ri=!0,wi=!0),V.id!==Y&&(Y=V.id,ri=!0),$r||z!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",w.projectionMatrix),dt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Lt=dt.map.cameraPosition;Lt!==void 0&&Lt.setValue(D,ze.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),z!==w&&(z=w,ri=!0,wi=!0)}if(Ne.needsLights&&($t.state.sunShadowMap.length>0&&dt.setValue(D,"sunShadowMap",$t.state.sunShadowMap,Ye),$t.state.directionalShadowMap.length>0&&dt.setValue(D,"directionalShadowMap",$t.state.directionalShadowMap,Ye),$t.state.spotShadowMap.length>0&&dt.setValue(D,"spotShadowMap",$t.state.spotShadowMap,Ye),$t.state.pointShadowMap.length>0&&dt.setValue(D,"pointShadowMap",$t.state.pointShadowMap,Ye)),W.isSkinnedMesh){dt.setOptional(D,W,"bindMatrix"),dt.setOptional(D,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),dt.setValue(D,"boneTexture",St.boneTexture,Ye))}W.isBatchedMesh&&(dt.setOptional(D,W,"batchingTexture"),dt.setValue(D,"batchingTexture",W._matricesTexture,Ye),dt.setOptional(D,W,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",W._indirectTexture,Ye),dt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",W._colorsTexture,Ye));let mn=q.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&I.update(W,q,kt),(ri||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,dt.setValue(D,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ft.envMapIntensity.value=N.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=ly()),ri){if(dt.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Df(Ft,wi),ye&&V.fog===!0&&ge.refreshFogUniforms(Ft,ye),ge.refreshMaterialUniforms(Ft,V,ue,Fe,E.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let St=y,Lt=0;for(let An of E.state.lightProbeGridArray)An.texture!==null&&(St.textures[Lt]=An.texture,St.min[Lt]=An.boundingBox.min,St.max[Lt]=An.boundingBox.max,St.resolution[Lt]=An.resolution,St.intensity[Lt]=An.intensity,Lt++);for(let An in St)St[An].length=Lt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution,Ft.probesIntensity.value=St.intensity}Cs.upload(D,Eh(Ne),Ft,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Cs.upload(D,Eh(Ne),Ft,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(D,"center",W.center),dt.setValue(D,"modelViewMatrix",W.modelViewMatrix),dt.setValue(D,"normalMatrix",W.normalMatrix),dt.setValue(D,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let St=V.uniformsGroups;for(let Lt=0,An=St.length;Lt<An;Lt++){let Ah=St[Lt];Se.update(Ah,kt),Se.bind(Ah,kt)}}return kt}function Df(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Nf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,N,q){let V=Ge.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=N,Ge.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=Ge.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){ee=w,X=N,k=q;let V=null,W=!1,ye=!1;if(w){let ve=Ge.get(w);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(w.viewport),se.copy(w.scissor),Be=w.scissorTest,me.viewport(ie),me.scissor(se),me.setScissorTest(Be),Y=-1;return}else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(ve.__hasExternalTextures)Ye.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(ve.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let Ae=w.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let ke=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?V=ke[N][q]:V=ke[N],W=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?V=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[q]:V=ke,ie.copy(w.viewport),se.copy(w.scissor),Be=w.scissorTest}else ie.copy(Ie).multiplyScalar(ue).round(),se.copy(Ce).multiplyScalar(ue).round(),Be=$e;if(q!==0&&(V=P),me.bindFramebuffer(D.FRAMEBUFFER,V)&&me.drawBuffers(w,V),me.viewport(ie),me.scissor(se),me.setScissorTest(Be),W){let ve=Ge.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,q)}else if(ye){let ve=N;for(let Ae=0;Ae<w.textures.length;Ae++){let ke=Ge.get(w.textures[Ae]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ae,ke.__webglTexture,q,ve)}}else if(w!==null&&q!==0){let ve=Ge.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,q)}Y=-1};function Th(w){let N=Ge.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=ct.textureFormatReadable(w.format),N.__typeReadable=ct.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,V,W,ye,De,ve=0){if(!(w&&w.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let ke=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);try{let qe=w.textures[ve],at=qe.format,Oe=qe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ot=Th(qe);if(ot.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&q>=0&&q<=w.height-W&&D.readPixels(N,q,V,W,de.convert(at),de.convert(Oe),ye)}finally{me.bindFramebuffer(D.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,V,W,ye,De,ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(N>=0&&N<=w.width-V&&q>=0&&q<=w.height-W){let ke=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);let qe=w.textures[ve],at=qe.format,Oe=qe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ot=Th(qe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,ye.byteLength,D.STREAM_READ),D.readPixels(N,q,V,W,de.convert(at),de.convert(Oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(D.READ_FRAMEBUFFER,ke);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _d(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ye),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Rt),D.deleteSync(vt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let V=Math.pow(2,-q),W=Math.floor(w.image.width*V),ye=Math.floor(w.image.height*V),De=N!==null?N.x:0,ve=N!==null?N.y:0;Ye.setTexture2D(w,0),me.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,De,ve,W,ye),me.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,V=null,W=0,ye=0){let De,ve,Ae,ke,qe,at,Oe,ot,Rt,vt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(q!==null)De=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,qe=q.min.y,at=q.isBox3?q.min.z:0;else{let dt=Math.pow(2,-W);De=Math.floor(w.width*dt),ve=Math.floor(w.height*dt),w.isDataArrayTexture?Ae=vt.depth:w.isData3DTexture?Ae=Math.floor(vt.depth*dt):Ae=1,ke=0,qe=0,at=0}V!==null?(Oe=V.x,ot=V.y,Rt=V.z):(Oe=0,ot=0,Rt=0);let _t=de.convert(N.format),zt=de.convert(N.type),Ne;N.isData3DTexture?(Ye.setTexture3D(N,0),Ne=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),Ne=D.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),Ne=D.TEXTURE_2D),me.activeTexture(D.TEXTURE0),me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let $t=me.getParameter(D.UNPACK_ROW_LENGTH),pt=me.getParameter(D.UNPACK_IMAGE_HEIGHT),Ei=me.getParameter(D.UNPACK_SKIP_PIXELS),kt=me.getParameter(D.UNPACK_SKIP_ROWS),$r=me.getParameter(D.UNPACK_SKIP_IMAGES);me.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),me.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),me.pixelStorei(D.UNPACK_SKIP_ROWS,qe),me.pixelStorei(D.UNPACK_SKIP_IMAGES,at);let ri=w.isDataArrayTexture||w.isData3DTexture,wi=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let dt=Ge.get(w),Ft=Ge.get(N),mn=Ge.get(dt.__renderTarget),St=Ge.get(Ft.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Ae;Lt++)ri&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,W,at+Lt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ye,Rt+Lt)),D.blitFramebuffer(ke,qe,ke+De,qe+ve,Oe,ot,Oe+De,ot+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ge.has(w)){let dt=Ge.get(w),Ft=Ge.get(N);me.bindFramebuffer(D.READ_FRAMEBUFFER,U),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let mn=0;mn<Ae;mn++)ri?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.__webglTexture,W,at+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,W),wi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,ye,Rt+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,ye),W!==0?D.blitFramebuffer(ke,qe,ke+De,qe+ve,Oe,ot,Oe+De,ot+ve,D.COLOR_BUFFER_BIT,D.NEAREST):wi?D.copyTexSubImage3D(Ne,ye,Oe,ot,Rt+mn,ke,qe,De,ve):D.copyTexSubImage2D(Ne,ye,Oe,ot,ke,qe,De,ve);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else wi?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ne,ye,Oe,ot,Rt,De,ve,Ae,_t,zt,vt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ne,ye,Oe,ot,Rt,vt.width,vt.height,Ae,_t,vt.data):D.texSubImage3D(Ne,ye,Oe,ot,Rt,De,ve,Ae,_t,zt,vt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ye,Oe,ot,De,ve,_t,zt,vt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ye,Oe,ot,vt.width,vt.height,_t,vt.data):D.texSubImage2D(D.TEXTURE_2D,ye,Oe,ot,De,ve,_t,zt,vt);me.pixelStorei(D.UNPACK_ROW_LENGTH,$t),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Ei),me.pixelStorei(D.UNPACK_SKIP_ROWS,kt),me.pixelStorei(D.UNPACK_SKIP_IMAGES,$r),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){X=0,k=0,ee=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ch=new Map;function lf(i="solid",e="#2563eb"){let t=`${i}_${e}`;if(ch.has(t))return ch.get(t);let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");if(s.fillStyle=e,s.fillRect(0,0,256,256),i==="hawaiian"){let o=["#fde047","#38bdf8","#ffffff","#4ade80"];for(let a=0;a<28;a++){let l=a*67%240+8,c=a*93%240+8;s.fillStyle=o[a%o.length];for(let h=0;h<5;h++){let u=h/5*Math.PI*2;s.beginPath(),s.arc(l+Math.cos(u)*9,c+Math.sin(u)*9,6,0,Math.PI*2),s.fill()}s.fillStyle="#f97316",s.beginPath(),s.arc(l,c,4,0,Math.PI*2),s.fill()}}else if(i==="knit"){s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=3;for(let o=0;o<256;o+=32)for(let a=0;a<256;a+=32)s.beginPath(),s.moveTo(a+16,o),s.lineTo(a+32,o+16),s.lineTo(a+16,o+32),s.lineTo(a,o+16),s.closePath(),s.stroke()}else i==="uniform"&&(s.strokeStyle="rgba(255,255,255,0.16)",s.lineWidth=4,s.beginPath(),s.moveTo(128,0),s.lineTo(128,256),s.stroke());let r=new fn(n);return r.colorSpace=Ct,r.userData.shared=!0,ch.set(t,r),r}function ll(){let i=document.createElement("canvas");i.width=320,i.height=128;let e=i.getContext("2d"),t=new fn(i);t.colorSpace=Ct;let n=new Li({map:t,transparent:!0,depthTest:!1}),s=new _s(n);return s.scale.set(1.15,.46,1),s.userData={canvas:i,ctx:e,tex:t,lastKey:""},s}function ii(i,e,t,n="#38bdf8",s=null){let{canvas:r,ctx:o,tex:a}=i.userData,l=`${e}|${t}|${n}|${s!==null?Math.round(s*20):-1}`;if(i.userData.lastKey!==l){if(i.userData.lastKey=l,o.clearRect(0,0,r.width,r.height),!e){i.visible=!1;return}i.visible=!0,o.fillStyle="rgba(15, 23, 42, 0.9)",o.strokeStyle=n,o.lineWidth=6,o.beginPath(),o.roundRect(10,10,300,96,22),o.fill(),o.stroke(),o.fillStyle=n,o.beginPath(),o.moveTo(148,106),o.lineTo(172,106),o.lineTo(160,124),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.font="bold 28px -apple-system, BlinkMacSystemFont, sans-serif",o.textAlign="center",o.fillText(e.slice(0,14),160,50),t&&(o.fillStyle="#cbd5e1",o.font="20px -apple-system, BlinkMacSystemFont, sans-serif",o.fillText(t.slice(0,18),160,80)),s!==null&&(o.fillStyle="rgba(255,255,255,0.16)",o.fillRect(28,88,264,10),o.fillStyle=s<.3?"#ef4444":n,o.fillRect(28,88,Math.max(0,Math.min(264,264*s)),10)),a.needsUpdate=!0}}function Hi(i,e="rgba(15,23,42,0.85)",t="#facc15"){let n=document.createElement("canvas");n.width=220,n.height=64;let s=n.getContext("2d");s.fillStyle=e,s.strokeStyle=t,s.lineWidth=4,s.beginPath(),s.roundRect(6,6,208,52,14),s.fill(),s.stroke(),s.fillStyle="#f8fafc",s.font="bold 26px -apple-system, BlinkMacSystemFont, sans-serif",s.textAlign="center",s.fillText(i,110,41);let r=new fn(n);r.colorSpace=Ct;let o=new _s(new Li({map:r,transparent:!0}));return o.scale.set(.56,.16,1),o}function cf(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#1c545b",e.fillRect(0,0,256,256),e.fillStyle="#205f66";for(let n=0;n<256;n+=16)for(let s=0;s<256;s+=16)(s+n)/16%2===0&&e.fillRect(s,n,8,8);e.fillStyle="rgba(241, 245, 249, 0.85)",e.fillRect(82,0,3,256),e.fillRect(89,0,3,256),e.fillRect(164,0,3,256),e.fillRect(171,0,3,256);let t=new fn(i);return t.wrapS=Kn,t.wrapT=Kn,t.repeat.set(1,5),e.closePath?.(),t.colorSpace=Ct,t}function hf(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#2b303a",e.fillRect(0,0,256,256),e.strokeStyle="rgba(226, 232, 240, 0.42)",e.lineWidth=3,e.lineCap="round";for(let n=16;n<256;n+=32)for(let s=16;s<256;s+=32){let r=(s+n)/32%2===0;e.beginPath(),r?(e.moveTo(s-7,n-7),e.lineTo(s+7,n+7)):(e.moveTo(s+7,n-7),e.lineTo(s-7,n+7)),e.stroke()}let t=new fn(i);return t.wrapS=Kn,t.wrapT=Kn,t.repeat.set(3,3),t.colorSpace=Ct,t}function uf(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=new fn(i);return t.colorSpace=Ct,{canvas:i,ctx:e,tex:t}}function df(i,e){let{ctx:t,tex:n}=i;if(t.fillStyle="#090f1d",t.fillRect(0,0,512,256),!e.powerOn){t.fillStyle="#ef4444",t.font="bold 30px monospace",t.textAlign="center",t.fillText("NO POWER / CHECK BREAKER",256,134),n.needsUpdate=!0;return}t.save(),t.beginPath(),t.rect(14,16,224,224),t.clip(),t.translate(126,128),t.rotate(-e.rollDeg*Math.PI/180);let s=e.pitchDeg*4.5;t.fillStyle="#0284c7",t.fillRect(-200,-220+s,400,220),t.fillStyle="#92400e",t.fillRect(-200,s,400,220),t.strokeStyle="#ffffff",t.lineWidth=3,t.beginPath(),t.moveTo(-180,s),t.lineTo(180,s),t.stroke(),t.restore(),t.strokeStyle="#facc15",t.lineWidth=4,t.beginPath(),t.moveTo(94,128),t.lineTo(118,128),t.moveTo(134,128),t.lineTo(158,128),t.stroke(),t.strokeStyle="#334155",t.lineWidth=2,t.strokeRect(256,16,242,224),t.strokeStyle="#22c55e",t.setLineDash([8,6]),t.beginPath(),t.moveTo(377,26),t.lineTo(377,154),t.stroke(),t.setLineDash([]);let r=Math.max(-90,Math.min(90,Number.isFinite(e.lateralOffsetM)?e.lateralOffsetM/25*90:e.headingOffsetKm*18));t.fillStyle=(Number.isFinite(e.lateralOffsetM)?Math.abs(e.lateralOffsetM)>25:Math.abs(e.headingOffsetKm)>2.2)?"#ef4444":"#38bdf8",t.beginPath(),t.moveTo(377+r,95),t.lineTo(366+r,118),t.lineTo(388+r,118),t.closePath(),t.fill(),t.fillStyle="#e2e8f0",t.font="bold 20px monospace",t.textAlign="left",t.fillText(`SPD ${Math.round(e.speedKmh)} km/h`,270,184),t.fillText(`ALT ${Math.round(e.altitudeM)} m`,270,210),t.fillStyle=e.autopilot?"#4ade80":"#facc15",t.fillText(`AP:${e.autopilot?"ON":"OFF"}  DST:${e.distanceRemainingKm.toFixed(1)}km`,270,234),n.needsUpdate=!0}function ff(){let i=document.createElement("canvas");i.width=768,i.height=72;let e=i.getContext("2d"),t=new fn(i);return t.colorSpace=Ct,{canvas:i,ctx:e,tex:t,lastKey:""}}function pf(i,e,t){let n=t.some(u=>u.kind.includes("fire")),r=[{label:"STALL",on:e.warning==="STALL",color:"#ef4444"},{label:"FIRE",on:n,color:"#ef4444"},{label:"GEAR",on:e.gearDown,color:"#22c55e"},{label:"AUTO",on:e.autopilot,color:"#38bdf8"},{label:"BELTS",on:e.seatbeltSign,color:"#facc15"},{label:"FLAPS",on:e.flapsDown,color:"#facc15"},{label:"BRAKE",on:e.braking,color:"#f97316"},{label:"POWER",on:e.powerOn,color:"#22c55e"},{label:"DOOR",on:e.doorOpen,color:"#ef4444"}],o=r.map(u=>u.on?"1":"0").join("");if(i.lastKey===o)return;i.lastKey=o;let{ctx:a,tex:l}=i;a.fillStyle="#0b1220",a.fillRect(0,0,768,72);let c=78,h=6;r.forEach((u,d)=>{let f=10+d*(c+h);a.fillStyle=u.on?u.color:"#1e293b",a.beginPath(),a.roundRect(f,12,c,48,8),a.fill(),a.fillStyle=u.on?"#090f1d":"#475569",a.font="bold 17px monospace",a.textAlign="center",a.fillText(u.label,f+c/2,42)}),l.needsUpdate=!0}function hh(i,e){let t=document.createElement("canvas");t.width=160,t.height=160;let n=t.getContext("2d"),s=new fn(t);return s.colorSpace=Ct,{canvas:t,ctx:n,tex:s,title:i,maxVal:e,lastVal:-999}}function uh(i,e){let t=Math.round(e);if(Math.abs(t-i.lastVal)<2)return;i.lastVal=t;let{ctx:n,tex:s,title:r,maxVal:o}=i;n.clearRect(0,0,160,160),n.fillStyle="#0f172a",n.beginPath(),n.arc(80,80,74,0,Math.PI*2),n.fill(),n.strokeStyle="#facc15",n.lineWidth=6,n.stroke();let a=(h,u,d)=>{n.strokeStyle=d,n.lineWidth=10,n.beginPath(),n.arc(80,80,56,h,u),n.stroke()};a(Math.PI*.75,Math.PI*1.45,"#22c55e"),a(Math.PI*1.45,Math.PI*1.9,"#facc15"),a(Math.PI*1.9,Math.PI*2.25,"#ef4444"),n.fillStyle="#cbd5e1",n.font="bold 16px monospace",n.textAlign="center",n.fillText(r,80,56),n.fillStyle="#f8fafc",n.font="bold 20px monospace",n.fillText(String(t),80,128);let l=Math.max(0,Math.min(1,e/o)),c=Math.PI*.75+l*Math.PI*1.5;n.strokeStyle="#f97316",n.lineWidth=5,n.beginPath(),n.moveTo(80,80),n.lineTo(80+Math.cos(c)*52,80+Math.sin(c)*52),n.stroke(),n.fillStyle="#f8fafc",n.beginPath(),n.arc(80,80,7,0,Math.PI*2),n.fill(),s.needsUpdate=!0}function Gi(i,e="#ffffff"){let t=new je,n=new fe({color:e,roughness:.42,metalness:.12}),s=new fe({color:"#f8fafc",roughness:.48}),r=new fe({color:"#fef3c7",roughness:.55}),o=new fe({color:"#1e293b",roughness:.38,metalness:.3}),a=new fe({color:"#cbd5e1",roughness:.22,metalness:.78}),l=new fe({color:"#b45309",roughness:.72}),c=new fe({color:"#f59e0b",roughness:.28,metalness:.65});if(i==="coffee"){let h=new O(new He(.068,.048,.16,16),r);h.position.y=.085;let u=new O(new He(.066,.058,.065,16),n);u.position.y=.085;let d=new O(new Wt(.068,.009,8,18),s);d.rotation.x=Math.PI/2,d.position.y=.165;let f=new O(new He(.072,.074,.022,16),o);f.position.y=.175,t.add(h,u,d,f)}else if(i==="soda"){let h=new O(new He(.048,.048,.145,16),n);h.position.y=.078;let u=new O(new He(.0495,.0495,.036,16),s);u.position.y=.08;let d=new O(new He(.042,.048,.018,16),a);d.position.y=.156;let f=new O(new He(.048,.042,.014,16),a);f.position.y=.007,t.add(h,u,d,f)}else if(i==="frozen_meal"||i==="hot_meal"){let h=i==="hot_meal",u=new O(new we(.32,.045,.22),o);u.position.y=.025;let d=new O(new we(.28,.025,.18),new fe({color:h?"#fbbf24":"#93c5fd",roughness:.35,metalness:h?.2:.4,emissive:h?"#ea580c":"#000000",emissiveIntensity:h?.28:0}));d.position.y=.05;let f=new O(new we(.11,.035,.09),new fe({color:h?"#9a3412":"#60a5fa",roughness:.6}));f.position.set(-.06,.072,0);let m=new O(new Sn(.038,0),new fe({color:"#16a34a",roughness:.7}));m.position.set(.07,.075,-.03);let v=new O(new bt(.036,10,8),new fe({color:"#f59e0b",roughness:.65}));v.scale.set(1.1,.7,1),v.position.set(.07,.072,.045),t.add(u,d,f,m,v)}else if(i==="pillow"){let h=new O(new bt(.18,16,12),n);h.scale.set(1.15,.45,.9),h.position.y=.085;let u=new O(new Wt(.17,.012,8,20),s);u.rotation.x=Math.PI/2,u.scale.set(1.12,.88,1),u.position.y=.085,t.add(h,u)}else if(i==="extinguisher"){let h=new O(new He(.09,.09,.36,18),n);h.position.y=.19;let u=new O(new bt(.09,16,10),n);u.position.y=.37;let d=new O(new He(.092,.092,.1,18),s);d.position.y=.22;let f=new O(new He(.03,.035,.07,10),a);f.position.y=.46;let m=new O(new we(.12,.02,.035),o);m.position.set(-.05,.49,0),m.rotation.z=.22;let v=new O(new Bt(.048,.14,12),o);v.position.set(.11,.41,0),v.rotation.z=-1.1;let p=new O(new He(.024,.024,.02,12),c);p.rotation.x=Math.PI/2,p.position.set(0,.45,.045),t.add(h,u,d,f,m,v,p)}else if(i==="mop"){let h=new O(new He(.02,.02,.88,12),l);h.position.y=.48;let u=new O(new He(.024,.024,.14,12),n);u.position.y=.86;let d=new O(new we(.18,.05,.07),a);d.position.y=.09,t.add(h,u,d);let f=new fe({color:"#38bdf8",roughness:.85});for(let m=-3;m<=3;m++){let v=new O(new Zt(.026,.08,5,8),f);v.position.set(m*.036,.04,m%2*.035),v.rotation.z=m*.12,t.add(v)}}else if(i==="ice_hammer"){let h=new O(new He(.022,.025,.42,12),l);h.position.y=.21;let u=new O(new He(.028,.028,.14,12),n);u.position.y=.08;let d=new O(new we(.08,.07,.07),a);d.position.y=.41;let f=new O(new Bt(.035,.16,8),a);f.rotation.z=-Math.PI/2-.18,f.position.set(.1,.4,0);let m=new O(new we(.09,.06,.06),a);m.position.set(-.08,.41,0),t.add(h,u,d,f,m)}else if(i==="duct_tape"){let h=new O(new Wt(.095,.04,14,24),a);h.rotation.x=Math.PI/2,h.position.y=.045;let u=new O(new He(.058,.058,.075,18,1,!0),l);u.position.y=.045,t.add(h,u)}else if(i==="cork_blaster"){let h=new O(new He(.042,.052,.34,14),c);h.rotation.x=Math.PI/2,h.position.set(0,.17,-.06);let u=new O(new we(.055,.15,.075),l);u.position.set(0,.075,.04),u.rotation.x=.2;let d=new O(new He(.038,.03,.07,12),l);d.rotation.x=Math.PI/2,d.position.set(0,.17,-.25),t.add(h,u,d)}else if(i==="megaphone"){let h=new O(new Bt(.14,.3,18,1,!0),n);h.rotation.x=-Math.PI/2,h.position.set(0,.17,-.06);let u=new O(new Wt(.14,.015,8,20),s);u.position.set(0,.17,-.21);let d=new O(new He(.05,.05,.12,12),o);d.rotation.x=Math.PI/2,d.position.set(0,.17,.1);let f=new O(new we(.045,.14,.055),o);f.position.set(0,.07,.08),f.rotation.x=.2,t.add(h,u,d,f)}else{let h=new O(new we(.18,.18,.18),n);h.position.y=.09,t.add(h)}return t}function mf(i,e,t){if(!(!i||e.has(i))&&(e.add(i),!i.userData?.shared)){for(let n of Object.values(i))n&&typeof n=="object"&&n.isTexture&&!t.has(n)&&(t.add(n),n.userData?.shared||n.dispose());i.dispose()}}function bi(i,e={geoms:new Set,mats:new Set,texs:new Set}){if(!i)return;let{geoms:t,mats:n,texs:s}=e;i.traverse(r=>{if(!r.isSprite&&r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.userData?.shared||r.geometry.dispose()),r.material)if(Array.isArray(r.material))for(let o of r.material)mf(o,n,s);else mf(r.material,n,s)})}function cl(i){if(!i)return;let e={geoms:new Set,mats:new Set,texs:new Set};for(;i.children.length>0;){let t=i.children[i.children.length-1];i.remove(t),bi(t,e)}}var hl=["#f97316","#22c55e","#7c3aed","#0ea5e9","#ec4899","#eab308"];function cy(i,e,t){let n=new fe({color:"#0f172a",roughness:.32}),s=new fe({color:"#1d7874",roughness:.42}),r=new fe({color:"#fef3c7",roughness:.45}),o=new fe({color:"#facc15",roughness:.25,metalness:.78}),a=new fe({color:"#f97316",roughness:.38});if(e==="captain"||t){let l=new O(new He(.27,.215,.17,22),s);l.position.set(0,.29,-.01),l.rotation.x=-.08;let c=new O(new He(.222,.222,.045,22),r);c.position.set(0,.215,0);let h=new O(new He(.25,.26,.024,18,1,!1,-.9,1.8),n);h.position.set(0,.195,.11),h.rotation.x=.16;let u=new O(new He(.052,.052,.022,16),a);u.rotation.x=Math.PI/2,u.position.set(0,.295,.235);let d=new O(new we(.11,.025,.018),o);d.position.set(-.08,.295,.23),d.rotation.z=.18;let f=d.clone();f.position.x=.08,f.rotation.z=-.18,i.add(l,c,h,u,d,f);return}if(e==="glasses"){for(let c of[-.095,.095]){let h=new O(new Wt(.082,.012,8,20),n);h.position.set(c,.04,.265),i.add(h)}let l=new O(new we(.05,.014,.014),n);l.position.set(0,.04,.265),i.add(l)}else if(e==="shades"){for(let c of[-.095,.095]){let h=new O(new we(.15,.095,.03),n);h.position.set(c,.04,.27),i.add(h)}let l=new O(new we(.32,.02,.025),o);l.position.set(0,.08,.27),i.add(l)}else if(e==="tinfoil"){let l=new fe({color:"#e2e8f0",roughness:.16,metalness:.92}),c=new O(new Bt(.22,.36,9),l);c.position.set(0,.34,0);let h=new O(new Wt(.22,.028,7,14),l);h.rotation.x=Math.PI/2,h.position.set(0,.18,0);let u=new O(new He(.008,.008,.14,6),l);u.position.set(0,.54,0),i.add(c,h,u)}else if(e==="fedora"){let l=new O(new He(.32,.32,.026,20),n);l.position.set(0,.2,0);let c=new O(new He(.17,.21,.16,16),n);c.position.set(0,.28,0);let h=new O(new He(.2,.205,.036,16),new fe({color:"#dc2626"}));h.position.set(0,.225,0),i.add(l,c,h)}else if(e==="cap"){let l=new fe({color:"#a855f7",roughness:.48}),c=new O(new bt(.245,18,12,0,Math.PI*2,0,Math.PI/2),l);c.position.set(0,.12,0);let h=new O(new we(.28,.028,.2),l);h.position.set(0,.13,.22),h.rotation.x=.14,i.add(c,h)}else if(e==="headband"){let l=new O(new Wt(.245,.032,8,22),new fe({color:"#ef4444",roughness:.65}));l.rotation.x=Math.PI/2,l.position.set(0,.15,0),i.add(l)}}function dh({shirt:i="#1d7874",skin:e=null,hair:t="#1e293b",accessory:n=null,archetype:s=null,isCrew:r=!1,colourIndex:o=0,bulky:a=!1}){let l=new je,c=new je;l.add(c);let h=r?hl[o%hl.length]:e||hl[(o+2)%hl.length],u=new fe({color:h,roughness:.45,metalness:.04}),d=new fe({color:"#f8fafc",roughness:.48}),f=new fe({color:"#ea580c",roughness:.42}),m=new fe({color:"#facc15",roughness:.28,metalness:.72}),v=new fe({color:"#0f172a",roughness:.35}),p=new fe({color:"#1e293b",roughness:.7}),x=r?"uniform":"solid";s==="sunburnt_tourist"?x="hawaiian":s==="nervous_flyer"&&(x="knit");let M=r?"#1d7874":i,_=new fe({map:lf(x,M),roughness:.56}),y=a?.265:.23,T=new O(new Zt(y,.72,14,24),u);T.position.y=.96,T.castShadow=!0,c.add(T);let E=new O(new He(y*1.03,y*1.01,.48,22),_);E.position.y=.68,c.add(E);let g=new O(new we(.13,.09,.04),d);g.position.set(-.075,.91,y*.95),g.rotation.z=-.45;let b=g.clone();if(b.position.x=.075,b.rotation.z=.45,c.add(g,b),r||s==="air_marshal"){let Ie=new O(new we(.065,.26,.032),f);Ie.position.set(0,.77,y*1.01);let Ce=new O(new fi(.042,0),f);Ce.position.set(0,.9,y*1.02),c.add(Ie,Ce);for(let $e of[-1,1]){let J=new O(new we(.12,.028,.07),m);J.position.set($e*(y*.95),.93,0),J.rotation.z=-$e*.22,c.add(J)}}let C=new je;C.position.set(0,1.24,0),c.add(C);let A=new fe({color:"#ffffff",roughness:.18}),L=new fe({color:"#0f172a",roughness:.12,metalness:.1}),B=new fe({color:h,roughness:.45}),P=new fe({color:t,roughness:.7}),U=Ie=>{let Ce=new je;Ce.position.set(Ie*.095,.04,y*.86);let $e=new O(new bt(.088,18,16),A),J=new O(new bt(.036,12,12),L);J.position.set(0,0,.072);let ce=new O(new bt(.013,8,8),new xt({color:"#ffffff"}));ce.position.set(.014,.018,.098);let $=new O(new bt(.093,16,12,0,Math.PI*2,0,Math.PI*.52),B);$.rotation.x=-.75;let ne=new O(new Zt(.018,.085,5,8),P);return ne.rotation.z=Math.PI/2,ne.position.set(0,.115,.02),Ce.add($e,J,ce,$,ne),C.add(Ce),{eyePivot:Ce,pupil:J,lid:$,brow:ne}},H=U(-1),X=U(1),k=new je;k.position.set(0,-.11,y*.96);let ee=new O(new bt(.055,14,12),new fe({color:"#7f1d1d",roughness:.7}));ee.scale.set(1.25,.65,.45);let Y=new O(new bt(.034,10,8),new fe({color:"#fb7185",roughness:.5}));if(Y.position.set(0,-.02,.012),k.add(ee,Y),C.add(k),s==="shifty_character"||r&&o===2)for(let Ie of[-1,1]){let Ce=new O(new Zt(.022,.075,5,8),v);Ce.rotation.z=Ie*1.15,Ce.position.set(Ie*.055,-.055,y*1.02),C.add(Ce)}cy(C,n,r);let z=Ie=>{let Ce=new je;Ce.position.set(Ie*(y+.04),.88,0);let $e=new O(new He(.068,.062,.14,12),_);$e.position.y=-.06;let J=new O(new Zt(.052,.24,8,12),u);J.position.y=-.22;let ce=new O(new bt(.072,12,10),u);return ce.position.y=-.38,Ce.add($e,J,ce),c.add(Ce),Ce},ie=z(-1),se=z(1),Be=Ie=>{let Ce=new je;Ce.position.set(Ie*.11,.42,0);let $e=new O(new Zt(.072,.2,6,10),p);$e.position.y=-.15;let J=new O(new we(.12,.09,.21),v);return J.position.set(0,-.34,.045),Ce.add($e,J),c.add(Ce),Ce},K=Be(-1),pe=Be(1),be=new je,Fe=new fe({color:"#cbd5e1",roughness:.2,metalness:.82});for(let Ie of[.64,.78,.92]){let Ce=new O(new Wt(y+.035,.026,8,22),Fe);Ce.rotation.x=Math.PI/2,Ce.position.y=Ie,be.add(Ce)}be.visible=!1,c.add(be);let ue=new O(new we(y*2.2,.055,.06),new fe({color:"#facc15",roughness:.4}));ue.position.set(0,.62,y*.88),ue.visible=!1,c.add(ue);let Re=new je;Re.position.set(0,.82,.42),c.add(Re);let ft=ll();return ft.position.set(0,2.02,0),l.add(ft),{root:l,bodyGroup:c,headGroup:C,leftEye:H,rightEye:X,mouthGroup:k,leftArm:ie,rightArm:se,leftLeg:K,rightLeg:pe,tapeGroup:be,beltMesh:ue,heldMount:Re,bubble:ft,blinkPhase:Math.random()*5,currentHeldKind:null}}function gf(i,e,t){let n=(t+i.blinkPhase)%3.8>3.65;if(e==="panic")i.leftEye.lid.rotation.x=-1.2,i.rightEye.lid.rotation.x=-1.2,i.leftEye.pupil.scale.setScalar(.65),i.rightEye.pupil.scale.setScalar(.65),i.leftEye.brow.rotation.z=Math.PI/2+.35,i.rightEye.brow.rotation.z=Math.PI/2-.35,i.mouthGroup.scale.set(1.3,1.9+Math.sin(t*24)*.25,1);else if(e==="angry")i.leftEye.lid.rotation.x=-.35,i.rightEye.lid.rotation.x=-.35,i.leftEye.pupil.scale.setScalar(.95),i.rightEye.pupil.scale.setScalar(.95),i.leftEye.brow.rotation.z=Math.PI/2-.42,i.rightEye.brow.rotation.z=Math.PI/2+.42,i.mouthGroup.scale.set(1.2,.5,1);else if(e==="sick")i.leftEye.lid.rotation.x=-.2,i.rightEye.lid.rotation.x=-.2,i.leftEye.pupil.position.x=Math.sin(t*8)*.025,i.rightEye.pupil.position.x=-Math.sin(t*8)*.025,i.mouthGroup.scale.set(.8,1.2,1);else{let s=n?.35:e==="waiting"?-.45:-.82;i.leftEye.lid.rotation.x=s,i.rightEye.lid.rotation.x=s,i.leftEye.pupil.scale.setScalar(1),i.rightEye.pupil.scale.setScalar(1),i.leftEye.pupil.position.x=0,i.rightEye.pupil.position.x=0,i.leftEye.brow.rotation.z=Math.PI/2,i.rightEye.brow.rotation.z=Math.PI/2,i.mouthGroup.scale.set(e==="thrilled"?1.35:.95,e==="thrilled"?1.25:.65,1)}}function xf(i,e,t){if(e.lost){i.root.visible=!1;return}i.root.visible=!0;let n=e.wandering?0:-.22;if(i.root.position.set(e.x,n+e.bounceY,e.z),i.root.rotation.y=e.wandering?Math.atan2(e.aisleX-e.x,1):Math.PI,i.bodyGroup.scale.y=1+Math.sin(t*2.8+i.blinkPhase)*.018,gf(i,e.expression||"happy",t),i.tapeGroup.visible=!!e.taped,i.beltMesh.visible=!!(e.buckled&&!e.wandering&&!e.taped),e.slapStunTimer>0?(i.headGroup.rotation.z=Math.sin(t*38)*.45,i.headGroup.rotation.y=Math.cos(t*30)*.55):(i.headGroup.rotation.z=Math.sin(t*1.4+i.blinkPhase)*.04,i.headGroup.rotation.y=Math.sin(t*1.5+e.seatX)*.16),e.bounceY>.08||e.expression==="panic")i.leftArm.rotation.x=-2.55+Math.sin(t*19)*.52,i.rightArm.rotation.x=-2.55-Math.sin(t*19)*.52;else if(e.wandering){let s=Math.sin(t*9.5);i.leftArm.rotation.x=s*.72,i.rightArm.rotation.x=-s*.72,i.leftLeg.rotation.x=-s*.62,i.rightLeg.rotation.x=s*.62}else i.leftArm.rotation.x=-.52,i.rightArm.rotation.x=-.52,i.leftLeg.rotation.x=-1.25,i.rightLeg.rotation.x=-1.25;if(e.bubbleText)ii(i.bubble,e.bubbleText,`${e.seatLabel} ${e.name}`,"#f43f5e",null);else if(e.need){let s=Math.max(0,e.need.timer/e.need.maxTimer);ii(i.bubble,`${e.need.icon} ${e.need.label}`,`${e.seatLabel} ${e.name} (+$${e.need.reward})`,"#38bdf8",s)}else e.stolenCash>0?ii(i.bubble,`\u{1F4B0} \u5077\u4E86 $${e.stolenCash}!`,"\u6309 [R] \u6247\u5DF4\u638C\u8FFD\u56DE","#f59e0b",null):!e.buckled&&!e.taped?ii(i.bubble,"\u{1F513} \u672A\u7CFB\u5B89\u5168\u5E26",`${e.seatLabel} \u6309 [E] \u6263\u7D27`,"#facc15",null):ii(i.bubble,"","","#38bdf8",null)}function _f(i,e,t,n){if(i.root.visible=e.connected&&!e.overboard,!i.root.visible)return;i.root.position.set(e.x,e.y+(e.crouching?-.25:0),e.z),i.root.rotation.y=e.yaw+Math.PI,i.bodyGroup.scale.y=1+Math.sin(n*3+i.blinkPhase)*.018,gf(i,e.slapStunTimer>0?"panic":"happy",n);let s=e.moving?Math.sin(n*12)*.68:0;i.leftLeg.rotation.x=s,i.rightLeg.rotation.x=-s,e.held?(i.leftArm.rotation.x=-1.2,i.rightArm.rotation.x=-1.2):(i.leftArm.rotation.x=-s*.8,i.rightArm.rotation.x=s*.8),e.slapStunTimer>0?i.headGroup.rotation.z=Math.sin(n*36)*.45:i.headGroup.rotation.z=0;let r=t?t.kind:null;i.currentHeldKind!==r&&(i.currentHeldKind=r,cl(i.heldMount),t&&i.heldMount.add(Gi(t.kind,t.color))),ii(i.bubble,e.name,e.isBot?"AI \u526F\u4E58\u961F\u53CB":"\u673A\u7EC4\u961F\u53CB","#22c55e",null)}function hy(i){if(!(i?.protocol===3&&i?.capabilities?.meals===!0&&i?.flight?.serviceEnabled===!0))return{visible:!1,title:"",sub:"",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1};let t=i.microwave||{state:"idle",remainingSec:0},n=i.service?.window||"preflight",s=Number.isFinite(t.remainingSec)?Math.max(0,Math.ceil(t.remainingSec)):null,r=i.flight?.paused===!0||n==="paused";return t.state==="ready"&&!r&&i.phase!=="debrief"?{visible:!0,title:"\u{1F514} \u70ED\u9910\u5C31\u7EEA",sub:"\u7A7A\u624B\u6309 [E] \u53D6\u51FA",accent:"#22c55e",emissiveHex:2278750,emissiveIntensity:.78,pulse:!1}:r?{visible:!0,title:"\u23F8 \u914D\u9910\u5DF2\u6682\u505C",sub:t.state==="cooking"?`\u5269\u4F59 ${s!==null?`${s}s`:"\u2014"} \xB7 \u6682\u505C\u4E2D`:t.state==="ready"?"\u70ED\u9910\u5C31\u7EEA \xB7 \u6062\u590D\u540E\u53D6\u51FA":"\u968F\u822A\u73ED\u6682\u505C",accent:"#f59e0b",emissiveHex:t.state==="cooking"||t.state==="ready"?9584654:0,emissiveIntensity:t.state==="cooking"||t.state==="ready"?.35:0,pulse:!1}:n==="closed"?{visible:!0,title:"\u914D\u9910\u7A97\u53E3\u7ED3\u675F",sub:"\u51C6\u5907\u8FDB\u8FD1\u964D\u843D",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1}:n==="preflight"?{visible:!0,title:"\u914D\u9910\u5FAE\u6CE2\u7089",sub:"\u5DE1\u822A\u540E\u5F00\u653E\u52A0\u70ED",accent:"#94a3b8",emissiveHex:0,emissiveIntensity:0,pulse:!1}:t.state==="cooking"?{visible:!0,title:"\u{1F525} \u52A0\u70ED\u4E2D",sub:s!==null?`\u670D\u52A1\u5668\u5269\u4F59 ${s}s`:"\u670D\u52A1\u5668\u52A0\u70ED\u4E2D",accent:"#f97316",emissiveHex:16347926,emissiveIntensity:.58,pulse:!0}:{visible:!0,title:"\u914D\u9910\u5FAE\u6CE2\u7089",sub:"\u6301\u51B7\u9910\u6309 [E] \u52A0\u70ED (10s)",accent:"#38bdf8",emissiveHex:0,emissiveIntensity:0,pulse:!1}}function yf(i,e,t=0){let n=hy(e);if(!n.visible)return i.coopMicrowaveStatus&&(i.coopMicrowaveStatus.visible=!1),n;if(!i.coopMicrowaveStatus){let s=i.config.layout.stations.microwave;i.coopMicrowaveStatus=ll(),i.coopMicrowaveStatus.scale.set(.76,.3,1),i.coopMicrowaveStatus.position.set(s.x-.08,s.y+.44,s.z),i.scene.add(i.coopMicrowaveStatus)}if(ii(i.coopMicrowaveStatus,n.title,n.sub,n.accent),i.mwDoorMat&&(i.mwDoorMat.emissive.setHex(n.emissiveHex),i.mwDoorMat.emissiveIntensity=n.pulse?n.emissiveIntensity+Math.sin((i.timeSec||0)*6)*.18:n.emissiveIntensity),i.quality!=="low"&&i.particles&&e.phase!=="debrief"&&t>0)for(let s of e.items||[])s.location==="world"&&s.heated===!0&&Math.random()<Math.min(.35,t*4.2)&&i.particles.spawnBurst(s.x,s.y+.14,s.z,16317180,1,.32,-.8);return n}function fh(i,e={}){return{origin:{x:-.42+Math.max(-.08,Math.min(.08,(e.rollDeg||0)/35*.06)),y:1.56,z:-6.1},yaw:Math.max(-.85,Math.min(.85,i.yaw*.72)),pitch:Math.max(-1.15,Math.min(.45,i.pitch))}}function vf(i,e,{wallMat:t,chromeMat:n,glassMat:s}){let r=new je;r.name=e<0?"porthole-wall-left":"porthole-wall-right";let o=e*(i.width/2+.06),a=-5.6,l=i.length/2,c=1.4,h=1.04,u=.3,d=i.stations.cabinDoor.z,f=1.05/2,m=e<0?[[a,d-f],[d+f,l]]:[[a,l]],v=[];for(let T=-4.6;T<=Math.min(4.6,l-.5);T+=1.52)v.push(T);for(let[T,E]of m){if(E<=T)continue;let g=E-T,b=new Ms;b.moveTo(0,0),b.lineTo(g,0),b.lineTo(g,h),b.lineTo(0,h),b.closePath();for(let P of v.filter(U=>U>T+u&&U<E-u)){let U=new Di;U.absarc(P-T,h/2,u,0,Math.PI*2,!0),b.holes.push(U)}let C=new Mr(b,{depth:.14,bevelEnabled:!1,curveSegments:20,steps:1});C.rotateY(-Math.PI/2);let A=new O(C,t);A.position.set(o+.07,c-h/2,T),A.name="porthole-panel",r.add(A);let L=new O(new we(.14,.9,g),t);L.position.set(o,.45,(T+E)/2);let B=new O(new we(.16,.06,g),n);B.position.set(o,.9,(T+E)/2),r.add(L,B)}let p=new O(new we(.14,.78,l-a),t);p.position.set(o,2.28,(a+l)/2),r.add(p);let x=new fe({color:1976635,roughness:.35,metalness:.68}),M=[[new Wt(u+.055,.048,10,24),x,-e*.065,"porthole-bezels"],[new Wt(u+.012,.024,8,24),n,-e*.075,"porthole-rings"],[new jn(u-.01,20),s,0,"porthole-glass"]],_=new Ot;for(let[T,E,g,b]of M){let C=new ys(T,E,v.length);C.name=b,v.forEach((A,L)=>{_.position.set(o+g,c,A),_.rotation.set(0,Math.PI/2,0),_.updateMatrix(),C.setMatrixAt(L,_.matrix)}),C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere(),r.add(C)}let y=new ys(new bt(.012,6,6),n,v.length*8);return y.name="porthole-rivets",v.forEach((T,E)=>{for(let g=0;g<8;g++){let b=g/8*Math.PI*2;_.position.set(o-e*.105,c+Math.sin(b)*(u+.055),T+Math.cos(b)*(u+.055)),_.rotation.set(0,0,0),_.updateMatrix(),y.setMatrixAt(E*8+g,_.matrix)}}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),r.add(y),r.userData.detailMeshes=[y],r.userData.windowCenters=v.map(T=>({x:o,y:c,z:T})),r.userData.authoritativeWidth=i.width,r}var ul=class{constructor(e){this.group=new je,e.add(this.group),this.itemMount=new je,this.itemMount.position.set(.32,-.28,-.52),this.group.add(this.itemMount);let t=new fe({color:"#38bdf8",roughness:.4}),n=new fe({color:"#1d7874",roughness:.5});this.holdHand=new je;let s=new O(new bt(.068,12,10),t),r=new O(new Zt(.048,.24,6,10),t);r.position.set(.05,-.16,.08),r.rotation.set(.45,0,-.25);let o=new O(new He(.058,.064,.12,10),n);o.position.set(.08,-.26,.15),o.rotation.set(.45,0,-.25),this.holdHand.add(s,r,o),this.holdHand.position.set(.04,-.06,.05),this.holdHand.visible=!1,this.itemMount.add(this.holdHand),this.itemSlot=new je,this.itemMount.add(this.itemSlot);let a=new fe({color:"#38bdf8",roughness:.4});this.slapHand=new je;let l=new O(new we(.14,.16,.045),a),c=new O(new He(.055,.06,.14,10),n);c.position.y=-.14,this.slapHand.add(l,c),this.slapHand.position.set(.45,-.35,-.46),this.slapHand.visible=!1,this.group.add(this.slapHand),this.currentKind=null,this.slapAnim=0,this.useAnim=0,this.equipAnim=0,this.smoothX=.32,this.smoothY=-.28,this.smoothZ=-.52}triggerSlap(){this.slapAnim=1}triggerUse(){this.useAnim=1}update(e,t,n,s,r,o){if(this.group.visible=!s,s)return;let a=e?e.kind:null;if(a!==this.currentKind)if(this.currentKind=a,cl(this.itemSlot),e){let M=Gi(e.kind,e.color);M.scale.setScalar(1.06),this.itemSlot.add(M),this.holdHand.visible=!0,this.equipAnim=1}else this.holdHand.visible=!1;this.equipAnim>0&&(this.equipAnim=Math.max(0,this.equipAnim-r*4.8));let l=-Math.pow(this.equipAnim,2)*.36,c=Math.pow(this.equipAnim,2)*.75,h=t?Math.cos(o*9.5)*.02:0,u=t?Math.abs(Math.sin(o*9.5))*.022:Math.sin(o*2.2)*.005;this.useAnim>0&&(this.useAnim=Math.max(0,this.useAnim-r*4.6));let d=Math.sin(this.useAnim*Math.PI)*-.15,f=n*.19,m=.32+h,v=-.28+u+l+n*.06,p=-.52+d+f,x=Math.min(1,r*16);if(this.smoothX+=(m-this.smoothX)*x,this.smoothY+=(v-this.smoothY)*x,this.smoothZ+=(p-this.smoothZ)*x,this.itemMount.position.set(this.smoothX,this.smoothY,this.smoothZ),this.itemMount.rotation.set(n*.55-this.useAnim*.32-c,.24+h*.8,-h*1.1),this.slapAnim>0){this.slapAnim=Math.max(0,this.slapAnim-r*4.2),this.slapHand.visible=!0;let M=1-this.slapAnim;this.slapHand.position.set(.45-Math.sin(M*Math.PI)*.85,-.16,-.48),this.slapHand.rotation.set(.15,-.5+M*1.4,.4-M*.9)}else this.slapHand.visible=!1}};var Mf={sunny:{sky:6333946,fog:9684477,sun:16776171,ambient:.72},sunset:{sky:16347926,fog:16628340,sun:16707722,ambient:.65},storm:{sky:3359061,fog:4674921,sun:13358561,ambient:.48},arctic:{sky:9741240,fog:13358561,sun:14742270,ambient:.68},night_storm:{sky:988970,fog:1976635,sun:6583435,ambient:.36}},dl=class{constructor(e){this.scene=e,this.worldPivot=new je,e.add(this.worldPivot),this.clouds=[],this.mountains=[],this.currentTheme=null,this.lowQuality=!1,this._buildClouds(),this._buildMountains(),this._buildRunway(),this._buildSkyHazardMeshes()}setLowQuality(e){this.lowQuality=!!e;for(let t of this.clouds)t.visible=!this.lowQuality;for(let t of this.mountains)this.lowQuality&&(t.visible=!1)}_buildClouds(){let e=new fe({color:16777215,roughness:.95});for(let t=0;t<36;t++){let n=new je,s=new O(new Sn(3.5+t%4,1),e),r=new O(new Sn(2.6,1),e);r.position.set(2.8,-.6,.5);let o=new O(new Sn(2.4,1),e);o.position.set(-2.6,-.4,-.4),n.add(s,r,o);let l=(t%2===0?-1:1)*(12+t*17%65),c=-8+t*13%34,h=-260+t*15;n.position.set(l,c,h),this.worldPivot.add(n),this.clouds.push(n)}}_buildMountains(){let e=new fe({color:4674921,roughness:.9}),t=new fe({color:16317180,roughness:.8});for(let n=0;n<16;n++){let s=new je,r=34+n%5*14,o=new O(new Bt(24,r,7),e);o.position.y=r/2;let a=new O(new Bt(8.5,r*.34,7),t);a.position.y=r*.84,s.add(o,a);let l=n%2===0?-1:1;s.position.set(l*(35+n%4*26),-62,-280+n*32),this.worldPivot.add(s),this.mountains.push(s)}}_buildRunway(){this.runwayGroup=new je;let e=new O(new an(520,560),new fe({color:4153874,roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(0,-2.25,-110),this.runwayGroup.add(e);let t=new O(new we(24,.25,240),new fe({color:1976635,roughness:.85}));t.position.set(0,-2.1,-110),this.runwayGroup.add(t);let n=new xt({color:16317180});for(let u=-9;u<=9;u+=3){let d=new O(new we(1.4,.09,7.5),n);d.position.set(u,-1.94,-4),this.runwayGroup.add(d)}let s=new O(new an(21,150),new xt({color:2278750,transparent:!0,opacity:.32}));s.rotation.x=-Math.PI/2,s.position.set(0,-1.93,-108),this.greenZone=s,this.runwayGroup.add(s);let r=new O(new an(22,34),new xt({color:15680580,transparent:!0,opacity:.48}));r.rotation.x=-Math.PI/2,r.position.set(0,-1.93,-203),this.runwayGroup.add(r);let o=new fe({color:15680580,roughness:.45}),a=new fe({color:16317180,roughness:.45});for(let u=0;u<8;u++){let d=new O(new we(3,2.2,1.4),u%2===0?o:a);d.position.set(-10.5+u*3,-.9,-221),this.runwayGroup.add(d)}let l=new xt({color:16436245}),c=new xt({color:4906624}),h=new xt({color:15680580});for(let u=-216;u<=0;u+=14){let d=new O(new we(.9,.08,6.5),n);d.position.set(0,-1.92,u),this.runwayGroup.add(d);let f=u<-185?h:u<-30?c:l;for(let m of[-11.5,11.5]){let v=new O(new bt(.48,8,8),f);v.position.set(m,-1.65,u),this.runwayGroup.add(v)}}this.worldPivot.add(this.runwayGroup)}_buildSkyHazardMeshes(){this.balloon=new je;let e=new O(new bt(3.4,16,14),new fe({color:15680580,roughness:.5})),t=new O(new we(1.4,1.1,1.4),new fe({color:9584654}));t.position.y=-4.6,this.balloon.add(e,t),this.balloon.visible=!1,this.worldPivot.add(this.balloon),this.birds=new je;let n=new fe({color:988970});for(let s=0;s<8;s++){let r=new O(new Bt(.35,1.2,5),n);r.rotation.x=Math.PI/2,r.position.set((s-3.5)*1.4,Math.sin(s)*1.2,s%3*1.5),this.birds.add(r)}this.birds.visible=!1,this.worldPivot.add(this.birds)}applyTheme(e,t,n){if(this.currentTheme===e)return;this.currentTheme=e;let s=Mf[e]||Mf.sunny;this.scene.background=new tt(s.sky),this.scene.fog=new ir(s.fog,e.includes("storm")?.0085:.0042),t&&(t.intensity=s.ambient),n&&n.color.setHex(s.sun)}update(e,t){let n=e.flight,s=n.speedKmh/3.6*.65;if(this.worldPivot.rotation.z=vi.degToRad(-n.rollDeg*.65),this.worldPivot.rotation.x=vi.degToRad(-n.pitchDeg*.65),!this.lowQuality)for(let o of this.clouds)o.position.z+=Math.max(3,s)*t,o.position.z>60&&(o.position.z=-260);let r=!this.lowQuality&&(e.route?.mountainHeightM||0)>0;for(let o of this.mountains)o.visible=r&&n.altitudeM>80,o.visible&&(o.position.z+=Math.max(5,s*.7)*t,o.position.y=-20-n.altitudeM*.035,o.position.z>80&&(o.position.z=-290));if([2,3,4].includes(e.protocol)){let o=220/n.runwayLengthM,a=e.route.runwayWidthM*o/24;this.runwayGroup.scale.set(a,1,1);let l=n.brakeZoneStartM*o,c=n.brakeZoneEndM*o;this.greenZone.scale.y=(c-l)/150,this.greenZone.position.z=-(l+c)/2,this.runwayGroup.visible=e.phase!=="cruise"&&e.phase!=="debrief";let u=e.phase==="boarding"||e.phase==="takeoff"?n.runwayPosM*o+15:-n.thresholdDistanceM*o;this.runwayGroup.position.set(-n.lateralOffsetM*o,-n.altitudeM*o,u)}else if(e.phase==="boarding"||e.phase==="takeoff")this.runwayGroup.visible=!0,this.runwayGroup.position.set(0,-n.altitudeM*.2,20+n.elapsedSec*s%28);else if(e.phase==="rollout"){this.runwayGroup.visible=!0;let a=n.runwayPosM/Math.max(1,n.runwayLengthM)*220,l=-n.headingOffsetKm*9;this.runwayGroup.position.set(l,0,a)}else if(e.phase==="approach"||n.distanceRemainingKm<=9){this.runwayGroup.visible=!0;let o=-n.distanceRemainingKm*28,a=-n.headingOffsetKm*12;this.runwayGroup.position.set(a,-n.altitudeM*.09,o)}else this.runwayGroup.visible=!1;if(n.skyHazard){let a=-130+(1-n.skyHazard.timer/n.skyHazard.maxTimer)*125;this.birds.visible=n.skyHazard.kind==="BIRDS",this.balloon.visible=n.skyHazard.kind==="BALLOON",this.birds.position.set(0,1.5,a),this.balloon.position.set(2.5,2,a)}else this.birds.visible=!1,this.balloon.visible=!1}};var fl=class{constructor(e,t=140){this.particles=[];let n=new Sn(.08,0);for(let s=0;s<t;s++){let r=new xt({color:16777215,transparent:!0,opacity:.9}),o=new O(n,r);o.visible=!1,e.add(o),this.particles.push({mesh:o,active:!1,vx:0,vy:0,vz:0,life:0,maxLife:1,gravity:0})}}spawnBurst(e,t,n,s,r=12,o=2.4,a=5){let l=0;for(let c of this.particles){if(c.active)continue;c.active=!0,c.mesh.visible=!0,c.mesh.position.set(e,t,n),c.mesh.material.color.setHex(s),c.mesh.material.opacity=.95,c.mesh.scale.setScalar(.6+Math.random()*.9);let h=Math.random()*Math.PI*2,u=(.35+Math.random()*.65)*o;if(c.vx=Math.cos(h)*u,c.vy=(.4+Math.random()*.9)*o,c.vz=Math.sin(h)*u,c.life=0,c.maxLife=.45+Math.random()*.45,c.gravity=a,++l>=r)break}}update(e){for(let t of this.particles)if(t.active){if(t.life+=e,t.life>=t.maxLife){t.active=!1,t.mesh.visible=!1;continue}t.vy-=t.gravity*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.material.opacity=1-t.life/t.maxLife}}};function Hr(i=0,e=0){let t=Math.cos(e);return{x:-Math.sin(i)*t,y:Math.sin(e),z:-Math.cos(i)*t}}function Gr(i,e,t,n={}){if(!i||!e||!Array.isArray(t)||t.length===0)return null;let s=n.maxReach??2.65,r=n.maxAngleRad??.26,o=n.defaultRadius??.22,a=Math.hypot(e.x,e.y,e.z)||1,l=e.x/a,c=e.y/a,h=e.z/a,u=null,d=1/0;for(let f of t){if(!f)continue;let m=f.x-i.x,v=f.y-i.y,p=f.z-i.z,x=Math.hypot(m,v,p);if(x>s||x<1e-4)continue;let M=m*l+v*c+p*h;if(M<=.02)continue;let _=m-l*M,y=v-c*M,T=p-h*M,E=Math.hypot(_,y,T),g=f.radius??o,b=Math.atan2(E,M),C=E<=g*1.15;if(!C&&b>r)continue;let A=b+(C?0:.08)+x*.012;A<d&&(d=A,u=f)}return u}var pl=[{id:"btn_gear",actionType:"toggle_gear",shortLabel:"GEAR",title:"\u8D77\u843D\u67B6",x:-.74,y:.815,z:-6.7,radius:.085,accentHex:2278750},{id:"btn_flaps",actionType:"toggle_flaps",shortLabel:"FLAPS",title:"\u895F\u7FFC",x:-.53,y:.815,z:-6.7,radius:.085,accentHex:3718648},{id:"btn_autopilot",actionType:"toggle_autopilot",shortLabel:"AUTO",title:"\u81EA\u52A8\u9A7E\u9A76",x:-.32,y:.815,z:-6.7,radius:.085,accentHex:16436245},{id:"btn_pa",actionType:"pa_announce",shortLabel:"PA",title:"\u673A\u957F\u5E7F\u64AD",x:-.11,y:.815,z:-6.7,radius:.085,accentHex:16347926}];function bf(i=null){if(!i)return pl;let e=i instanceof Set?i:new Set(i);return pl.filter(t=>e.has(t.actionType))}function Sf(i,e=null){if(!i)return null;if(i.actionType==="toggle_gear"){let t=e?!!e.gearDown:!0;return{type:"toggle_gear",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u8D77\u8D77\u843D\u67B6 (GEAR UP)":"\u6309 [E / \u5DE6\u952E] \u653E\u4E0B\u8D77\u843D\u67B6 (GEAR DOWN)"}}if(i.actionType==="toggle_flaps"){let t=e?!!e.flapsDown:!0;return{type:"toggle_flaps",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u6536\u56DE\u895F\u7FFC (FLAPS OFF)":"\u6309 [E / \u5DE6\u952E] \u5C55\u5F00\u895F\u7FFC (FLAPS ON)"}}if(i.actionType==="toggle_autopilot"){let t=e?!!e.autopilot:!1;return{type:"toggle_autopilot",buttonId:i.id,label:t?"\u6309 [E / \u5DE6\u952E] \u5173\u95ED\u81EA\u52A8\u9A7E\u9A76 (AP OFF)":"\u6309 [E / \u5DE6\u952E] \u5F00\u542F\u81EA\u52A8\u9A7E\u9A76 (AP ON)"}}if(i.actionType==="pa_announce"){let t=e?.paCooldown>0?` (\u51B7\u5374 ${Math.ceil(e.paCooldown)}s)`:"";return{type:"pa_announce",buttonId:i.id,label:`\u6309 [E / \u5DE6\u952E] \u53D1\u8D77\u673A\u957F\u5E7F\u64AD (PA)${t}`}}return null}var ml=class{constructor(e,t){this.canvas=e,this.config=t,this.renderer=new rl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fi,this.scene=new sr,this.camera=new Vt(72,window.innerWidth/window.innerHeight,.08,450),this.scene.add(this.camera),this.viewModel=new ul(this.camera),this.sky=new dl(this.scene),this.particles=new fl(this.scene,160),this.passengerRigs=new Map,this.crewRigs=new Map,this.itemMeshes=new Map,this.hazardMeshes=new Map,this.projectileMeshes=new Map,this.cockpitScreen=uf(),this.annunciatorBar=ff(),this.speedDial=hh("SPD",500),this.altDial=hh("ALT",3e3),this.engineBlades=[],this.portholeDetails=[],this._pilotRollVis=0,this.cabinLights=[],this.oxygenMasks=[],this.timeSec=0,this.quality="high",this._tmpScaleVec=new F,this.cockpitButtons=[],this._hoveredCockpitButtonId=null,this.allowedCockpitActions=null,this._setupLights(),this._buildAircraft(),this._buildTargetHighlight(),window.addEventListener("resize",()=>this._onResize()),window.addEventListener("cabin:quality",n=>{n?.detail?.level&&this.setQuality(n.detail.level)});try{window.localStorage?.getItem("cabin_quality_mode")==="low"&&this.setQuality("low")}catch{}}getQuality(){return this.quality}setQuality(e){this.quality=e==="low"?"low":"high";let t=this.quality==="low";this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!t,this.sunLight&&(this.sunLight.castShadow=!t),this.sky.setLowQuality(t),this.portholeDetails.forEach(n=>{n.visible=!t}),this.cabinLights.forEach((n,s)=>{n.visible=!t||s===1||s===3})}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}_setupLights(){this.hemiLight=new Sr(16317180,3359061,.78),this.scene.add(this.hemiLight),this.sunLight=new Rr(16776171,1.08),this.sunLight.position.set(16,26,12),this.sunLight.castShadow=!0,this.scene.add(this.sunLight);for(let e of[-4.2,-.8,2.4,5.2]){let t=new Tr(16775149,1.48,7.8);t.position.set(0,2.38,e),this.scene.add(t),this.cabinLights.push(t)}}_buildTargetHighlight(){this.targetRing=new O(new Ss(.18,.27,24),new xt({color:16436245,side:Qt,transparent:!0,opacity:.9})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.visible=!1,this.scene.add(this.targetRing)}_buildAircraft(){let e=this.config.layout,t=e.width,n=t/2,s=new fe({color:14410732,roughness:.34,metalness:.46}),r=new fe({color:1986134,roughness:.32,metalness:.56}),o=new fe({color:1929082,roughness:.4,metalness:.22}),a=new fe({color:1976635,roughness:.38,metalness:.42}),l=new fe({color:12248829,roughness:.08,metalness:.2,transparent:!0,opacity:.16,side:Qt}),c=new fe({color:9741240,roughness:.52}),h=new fe({color:12131356,roughness:.55}),u=new fe({color:10115890,roughness:.62}),d=new fe({color:16317180,roughness:.35}),f=new fe({color:14870768,roughness:.2,metalness:.88}),m=new fe({color:14870768,roughness:.32,metalness:.42}),v=new fe({color:1931380,roughness:.34,metalness:.38}),p=new fe({color:16347926,roughness:.36}),x=new fe({color:16436245,roughness:.4}),M=new xt({color:16775133}),_=new O(new we(t,.14,e.length),new fe({map:cf(),roughness:.78}));_.name="cabin-floor",_.position.set(0,-.07,0),_.receiveShadow=!0,this.scene.add(_);let y=new O(new we(t,.18,e.length),m);y.position.set(0,e.height+.04,0),this.scene.add(y);for(let $=-5.4;$<=6.2;$+=1.52){let ne=new O(new we(t-.12,.08,.11),r);ne.position.set(0,e.height-.04,$),this.scene.add(ne)}for(let $=-4.2;$<=5.4;$+=1.9){let ne=new O(new He(.24,.24,.04,16),M);ne.scale.set(.85,1,1.8),ne.position.set(0,e.height-.06,$),this.scene.add(ne)}let T=new fe({color:16317180,roughness:.6});for(let $ of[-1,1])for(let ne of[-3.5,-1.6,.3,2.2]){let re=new je,ze=new O(new He(.008,.008,.62,6),T);ze.position.y=-.31;let Pe=new O(new Bt(.065,.11,10),x);Pe.rotation.x=Math.PI,Pe.position.y=-.64,re.add(ze,Pe),re.position.set($*(n-.85),e.height-.08,ne),re.visible=!1,this.scene.add(re),this.oxygenMasks.push(re)}let E=new O(new we(.95,.03,12.2),a);E.position.set(0,e.roofBounds.y-.02,.5),this.scene.add(E);for(let $ of[-1,1]){let ne=$*(n+.06),re=vf(e,$,{wallMat:s,chromeMat:f,glassMat:l});this.scene.add(re),this.portholeDetails.push(...re.userData.detailMeshes);let ze=.56,Pe=$*(n-ze*.5),Ze=new O(new we(ze,.06,9.2),s);Ze.position.set(Pe,2.16,-.5),Ze.rotation.z=$*.16;let Qe=new O(new we(.05,.04,9),M);Qe.position.set($*(n-ze+.04),2.24,-.5);let st=new O(new He(.02,.02,9.2,8),f);st.rotation.x=Math.PI/2,st.position.set($*(n-ze-.02),2.26,-.5),this.scene.add(Ze,Qe,st);let D=new O(new we(4.4,.16,2.85),v);D.position.set($*3.8,e.roofBounds.y-.12,-.7);let yt=new O(new we(.16,.72,1.6),p);yt.position.set($*5.95,e.roofBounds.y+.2,-.9),this.scene.add(D,yt);let Je=new O(new He(.56,.48,1.85,18),p);Je.rotation.x=Math.PI/2,Je.position.set($*3.85,e.roofBounds.y-.55,-.8),this.scene.add(Je);let ct=new O(new He(.45,.45,.08,8),a);ct.rotation.x=Math.PI/2,ct.position.set($*3.85,e.roofBounds.y-.55,-1.72),this.scene.add(ct),this.engineBlades.push(ct)}let g=new O(new we(t,e.height,.16),s);g.position.set(0,e.height/2,e.length/2),this.scene.add(g);for(let $ of e.bulkheadWalls){let ne=new O(new we($.width,e.height,$.depth),r);ne.position.set($.x,e.height/2,$.z),this.scene.add(ne)}let b=new O(new we(t,.76,.2),a);b.name="cockpit-nose-lower",b.position.set(0,.38,-7.45);let C=new O(new we(t,.36,.2),a);C.name="cockpit-nose-header",C.position.set(0,2.48,-7.45);let A=new O(new we(.08,1.56,.1),a);A.position.set(.28,1.54,-7.42),this.scene.add(b,C,A);let L=new O(new we(Math.min(t-.3,3.6),.74,.66),o);L.name="cockpit-console",L.position.set(0,.37,-6.98);let B=new O(new we(Math.min(t-.26,3.64),.06,.7),p);B.position.set(0,.76,-6.96),this.scene.add(L,B);let P=new O(new an(1.86,.14),new xt({map:this.annunciatorBar.tex}));P.name="cockpit-annunciator",P.position.set(0,.94,-6.82),P.rotation.x=-.22,this.scene.add(P);let U=new O(new an(1.16,.54),new xt({map:this.cockpitScreen.tex}));U.name="cockpit-screen",U.position.set(0,.74,-6.68),U.rotation.x=-.32,this.scene.add(U);let H=new O(new jn(.145,20),new xt({map:this.speedDial.tex}));H.position.set(-.84,.78,-6.69),H.rotation.x=-.28;let X=new O(new jn(.145,20),new xt({map:this.altDial.tex}));X.position.set(.84,.78,-6.69),X.rotation.x=-.28,this.scene.add(H,X),this.yokeGroup=new je,this.yokeGroup.position.set(-.42,.76,-6.54);let k=new O(new He(.032,.038,.34,10),a);k.rotation.x=Math.PI/2,k.position.z=-.15;let ee=new fe({color:9584654,roughness:.55}),Y=new O(new we(.38,.048,.048),a);this.yokeGroup.add(k,Y);for(let $ of[-1,1]){let ne=new O(new He(.03,.032,.22,10),ee);ne.position.set($*.17,.08,0),ne.rotation.z=$*.18;let re=new O(new He(.036,.034,.025,10),p);re.position.set($*.19,.19,0),re.rotation.z=$*.18,this.yokeGroup.add(ne,re)}this.pilotHands=new je;let z=new fe({color:3718648,roughness:.38});for(let $ of[-1,1]){let ne=new O(new bt(.055,10,10),z);ne.position.set($*.17,.08,.03);let re=new O(new Zt(.038,.28,6,8),z);re.position.set($*.25,-.04,.18),re.rotation.set(.75,0,$*.35),this.pilotHands.add(ne,re)}this.yokeGroup.add(this.pilotHands),this.scene.add(this.yokeGroup),this._buildCockpitButtons(a);let ie=new O(new we(.58,.88,.56),r);ie.position.set(-.42,.44,-6.12),this.scene.add(ie);let se=new fe({color:13358561,roughness:.42,metalness:.14}),Be=new fe({color:14244646,roughness:.58}),K=new fe({color:14870768,roughness:.46});for(let $ of e.seats){let ne=new je,re=new O(new we(.58,.24,.56),se);re.position.set(0,.14,0);let ze=new O(new we(.5,.18,.5),Be);ze.position.set(0,.31,-.02);let Pe=new O(new we(.58,.74,.15),se);Pe.position.set(0,.68,.23);let Ze=new O(new we(.46,.6,.08),Be);Ze.position.set(0,.68,.16);let Qe=new O(new we(.54,.22,.16),K);Qe.position.set(0,1.06,.21);let st=new O(new we(.55,.045,.165),Be);st.position.set(0,.96,.21);let D=new O(new we(.38,.28,.025),d);D.position.set(0,.68,.31);let yt=new O(new we(.08,.025,.03),a);yt.position.set(0,.84,.315),ne.add(re,ze,Pe,Ze,Qe,st,D,yt);for(let Je of[-.28,.28]){let ct=new O(new we(.075,.11,.5),a);ct.position.set(Je,.49,.02),ne.add(ct)}ne.scale.set(.91,1,.93),ne.position.set($.x,0,$.z),this.scene.add(ne)}let pe=Hi("\u4EC5\u9650\u673A\u7EC4 (\u4E00\u822C\u60C5\u51B5\u4E0B)","rgba(30,41,59,0.88)","#e2e8f0");pe.scale.set(.95,.24,1),pe.position.set(0,2.28,-5.22),this.scene.add(pe);let be=Hi("CARGO \xB7 \u8D27\u8231","rgba(30,41,59,0.9)","#94a3b8");be.scale.set(.72,.19,1),be.position.set(0,2.34,4.95),this.scene.add(be);let Fe=new O(new an(t-.16,2.6),new fe({map:hf(),roughness:.42,metalness:.62}));Fe.rotation.x=-Math.PI/2,Fe.position.set(0,.008,5.8),this.scene.add(Fe);let ue=Hi("\u51FA\u53E3 EXIT","rgba(20,83,45,0.92)","#4ade80");ue.scale.set(.54,.18,1),ue.position.set(0,2.34,e.length/2-.18),this.scene.add(ue);for(let $ of e.counters){let ne=new O(new we($.width,$.height,$.depth),r);ne.position.set($.x,$.height/2,$.z);let re=new O(new we($.width+.04,.06,$.depth+.04),s);re.position.set($.x,$.height+.02,$.z),this.scene.add(ne,re)}let Re=e.stations.microwave,ft=new O(new we(.52,.36,.42),a);ft.position.set(Re.x,Re.y,Re.z),this.mwDoorMat=new fe({color:3718648,emissive:0,emissiveIntensity:.6});let Ie=new O(new we(.04,.22,.28),this.mwDoorMat);Ie.position.set(Re.x-.26,Re.y,Re.z),this.scene.add(ft,Ie);let Ce=e.stations.fuseBox,$e=new O(new we(.14,.46,.36),x);$e.position.set(Ce.x,Ce.y,Ce.z),this.scene.add($e);let J=-(n+.02);this.cabinDoorMesh=new O(new we(.14,1.98,1.05),p),this.cabinDoorMesh.position.set(J,1,6.08),this.scene.add(this.cabinDoorMesh);let ce=new je;for(let $ of[-.22,.22]){let ne=new O(new He(.025,.025,2.55,8),x);ne.position.set($,1.28,7.18),ce.add(ne)}for(let $=.35;$<=2.35;$+=.38){let ne=new O(new He(.02,.02,.44,8),x);ne.rotation.z=Math.PI/2,ne.position.set(0,$,7.18),ce.add(ne)}this.scene.add(ce),this.roofHatchLid=new O(new we(.92,.08,.92),x),this.roofHatchLid.position.set(0,e.roofBounds.y+.02,6.4),this.scene.add(this.roofHatchLid),this.roofAntenna=new O(new He(.03,.05,.85,8),x),this.roofAntenna.position.set(0,e.roofBounds.y+.42,-3.8),this.scene.add(this.roofAntenna)}triggerSlapAnim(){this.viewModel.triggerSlap()}_buildCockpitButtons(e){let t=new xt({color:16436245,side:Qt});for(let n of pl){let s=new je;s.position.set(n.x,n.y,n.z),s.rotation.x=.24;let r=new O(new we(.145,.042,.115),e),o=new fe({color:n.accentHex,emissive:n.accentHex,emissiveIntensity:.35,roughness:.32}),a=new O(new we(.112,.036,.084),o);a.position.y=.026;let l=new O(new Ss(.068,.086,20),t);l.rotation.x=-Math.PI/2,l.position.y=.048,l.visible=!1;let c=Hi(n.shortLabel,"rgba(15,23,42,0.92)","#f8fafc");c.scale.set(.24,.075,1),c.position.set(0,.095,-.02),s.add(r,a,l,c),this.scene.add(s),this.cockpitButtons.push({spec:n,group:s,cap:a,capMat:o,hoverRing:l,pressAnim:0})}}setCockpitButtonWhitelist(e=null){this.allowedCockpitActions=e?new Set(e):null;for(let t of this.cockpitButtons){let n=!this.allowedCockpitActions||this.allowedCockpitActions.has(t.spec.actionType);t.group.visible=n,n||(t.hoverRing.visible=!1)}}pressCockpitButtonVisual(e){if(this.allowedCockpitActions&&!this.allowedCockpitActions.has(e))return;let t=this.cockpitButtons.find(n=>n.spec.actionType===e);t&&(t.pressAnim=1)}getCenterAimedItem(e,t,n=2.65,s=null){let r=e?.players?.find(u=>u.id===t);if(!r||r.piloting||r.overboard||r.held||r.zone!=="cabin")return null;let o=s?s instanceof Set?s:new Set(s):null,a={x:r.x,y:r.y+(r.crouching?1.05:1.56),z:r.z},l=Hr(r.yaw,r.pitch),c=[];for(let u of e.items||[])u.owner===null&&(o&&!o.has(u.id)||c.push({id:u.id,item:u,x:u.x,y:u.y+.08,z:u.z,radius:.21}));let h=Gr(a,l,c,{maxReach:n,maxAngleRad:.24});return h?h.item:null}getCenterAimedCockpitButton(e,t){let n=e?.players?.find(c=>c.id===t);if(!n||!n.piloting||n.overboard)return this._hoveredCockpitButtonId=null,null;let s=bf(this.allowedCockpitActions),r=fh(n,e.flight),o=r.origin,a=Hr(r.yaw,r.pitch),l=Gr(o,a,s,{maxReach:1.35,maxAngleRad:.2,defaultRadius:.085});return this._hoveredCockpitButtonId=l?l.id:null,l?Sf(l,e?.flight):null}triggerUseAnim(){this.viewModel.triggerUse()}handleEvents(e){for(let t of e)t.pos&&(t.sound==="slap"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16436245,14,2.8,6):t.sound==="spray"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16317180,22,3.2,1.5):t.sound==="hammer"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,8246268,18,3.4,7.5):t.sound==="boing"||t.sound==="bonk"?this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,16347926,10,2.5,5):t.sound==="click"&&this.particles.spawnBurst(t.pos.x,t.pos.y,t.pos.z,14870768,6,1.4,4))}render(e,t,n,s,r=null){this.timeSec+=s;let o=e.flight;this.sky.applyTheme(e.route?.skyTheme||"sunny",this.hemiLight,this.sunLight),this.sky.update(e,s);let a=this.quality==="low"?1.95:1.48;for(let _ of this.cabinLights)o.powerOn?(_.color.setHex(16775149),_.intensity=a):(_.color.setHex(15680580),_.intensity=.65+Math.sin(this.timeSec*8)*.35);let l=o.turbulence>.45||e.hazards.some(_=>_.kind==="hull_breach");for(let _=0;_<this.oxygenMasks.length;_++){let y=this.oxygenMasks[_];y.visible=l,l&&(y.rotation.z=Math.sin(this.timeSec*4.5+_)*.22,y.rotation.x=Math.cos(this.timeSec*3.8+_)*.14)}let c=o.doorOpen?7.05:6.08;this.cabinDoorMesh.position.z+=(c-this.cabinDoorMesh.position.z)*.18,o.roofHatchTorn?this.roofHatchLid.visible=!1:(this.roofHatchLid.visible=!0,this.roofHatchLid.rotation.x=o.roofHatchOpen?-1.35:0);let h=e.hazards.some(_=>_.kind==="antenna_broken");this.roofAntenna.rotation.z=h?1.15:0,e.microwave.state==="cooking"?this.mwDoorMat.emissive.setHex(16347926):e.microwave.state==="ready"?this.mwDoorMat.emissive.setHex(2278750):e.microwave.state==="burned"?this.mwDoorMat.emissive.setHex(15680580):this.mwDoorMat.emissive.setHex(0),yf(this,e,s),df(this.cockpitScreen,o),pf(this.annunciatorBar,o,e.hazards),uh(this.speedDial,o.speedKmh),uh(this.altDial,o.altitudeM),this.yokeGroup.rotation.z=vi.degToRad(-o.rollDeg*1.4),this.yokeGroup.rotation.x=vi.degToRad(o.pitchDeg*.8);for(let _ of this.cockpitButtons){let{actionType:y,accentHex:T}=_.spec,E=!1;y==="toggle_gear"?E=!!o.gearDown:y==="toggle_flaps"?E=!!o.flapsDown:y==="toggle_autopilot"?E=!!o.autopilot:y==="pa_announce"&&(E=(o.paCooldown||0)<=0);let g=_.spec.id===this._hoveredCockpitButtonId;_.hoverRing.visible=g,_.pressAnim>0&&(_.pressAnim=Math.max(0,_.pressAnim-s*5.5));let b=Math.sin(_.pressAnim*Math.PI)*.016;_.cap.position.y=.026+(g?.006:0)-b,_.capMat.color.setHex(E?T:4674921),_.capMat.emissive.setHex(g?16436245:E?T:988970),_.capMat.emissiveIntensity=g?.95:E?.55:.12}for(let _ of this.engineBlades)_.rotation.z+=(4+o.throttle*28)*s;let u=new Set;for(let _ of e.passengers){u.add(_.id);let y=this.passengerRigs.get(_.id);if(!y){let T=typeof _.id=="number"?_.id:String(_.id).split("").reduce((E,g)=>E+g.charCodeAt(0),0);y=dh({shirt:_.shirt,skin:_.skin,hair:_.hair,accessory:_.accessory,archetype:_.archetype,colourIndex:T,bulky:_.archetype==="bulk_bro"}),this.scene.add(y.root),this.passengerRigs.set(_.id,y)}xf(y,_,this.timeSec),e.protocol===3&&y.bubble.scale.set(.55,.22,1)}for(let[_,y]of this.passengerRigs.entries())u.has(_)||(this.scene.remove(y.root),bi(y.root),this.passengerRigs.delete(_));let d=new Map(e.items.map(_=>[_.id,_])),f=new Set,m=null;for(let _ of e.players){if(_.id===t){m=_;continue}f.add(_.id);let y=this.crewRigs.get(_.id);if(!y){let T=this.config.layout.crewPalette[_.colour%this.config.layout.crewPalette.length];y=dh({shirt:T.coat,accessory:T.hat,colourIndex:_.colour,isCrew:!0}),this.scene.add(y.root),this.crewRigs.set(_.id,y)}_f(y,_,_.held?d.get(_.held):null,this.timeSec)}for(let[_,y]of this.crewRigs.entries())f.has(_)||(this.scene.remove(y.root),bi(y.root),this.crewRigs.delete(_));let v=new Set,p=null;for(let _ of e.items){if(_.owner!==null||e.protocol===3&&_.location!=="world")continue;v.add(_.id);let y=this.itemMeshes.get(_.id),T=e.protocol===3?`${_.kind}:${_.heated?1:0}:${_.name||""}`:null;if(y&&T!==null&&y.userData.coopItemKey!==T&&(this.scene.remove(y),bi(y),y=null),!y){if(y=Gi(_.kind,_.color),T!==null&&(y.userData.coopItemKey=T),_.category==="tool"||_.category==="gag"||_.category==="service"){let b=e.protocol===3&&/^meal_[12]$/.test(_.id),C=b?_.heated?"#fb923c":"#93c5fd":_.category==="tool"?"#facc15":_.category==="gag"?"#f472b6":"#38bdf8",A=Hi(b?`${_.heated?"\u{1F525}":"\u{1F9CA}"} ${_.name}`:_.name,"rgba(15,23,42,0.88)",C);A.position.set(0,.44,0),y.add(A)}this.scene.add(y),this.itemMeshes.set(_.id,y)}let E=_.id===r;E&&(p=_);let g=E?1.15+Math.sin(this.timeSec*8)*.04:1;this._tmpScaleVec.set(g,g,g),y.scale.lerp(this._tmpScaleVec,Math.min(1,s*14)),y.position.set(_.x,_.y+(E?.04:0),_.z),y.rotation.y=Math.sin(this.timeSec*1.4+_.z)*.12}for(let[_,y]of this.itemMeshes.entries())v.has(_)||(this.scene.remove(y),bi(y),this.itemMeshes.delete(_));if(p){this.targetRing.visible=!0,this.targetRing.position.set(p.x,Math.max(.03,p.y-.11),p.z);let _=1+Math.sin(this.timeSec*9)*.12;this.targetRing.scale.setScalar(_)}else this.targetRing.visible=!1;let x=new Set;for(let _ of e.hazards){x.add(_.id);let y=this.hazardMeshes.get(_.id);if(y||(y=this._createHazardMesh(_.kind),this.scene.add(y),this.hazardMeshes.set(_.id,y)),y.position.set(_.x,_.y,_.z),_.kind.includes("fire")){let T=.85+Math.sin(this.timeSec*22+_.x)*.25;y.scale.set(T,T*1.2,T),Math.random()<.35&&this.particles.spawnBurst(_.x,_.y+.35,_.z,16347926,1,1.2,-1.8)}}for(let[_,y]of this.hazardMeshes.entries())x.has(_)||(this.scene.remove(y),bi(y),this.hazardMeshes.delete(_));let M=new Set;for(let _ of e.projectiles){M.add(_.id);let y=this.projectileMeshes.get(_.id);y||(y=_.kind==="cork"?new O(new He(.05,.04,.1,10),new fe({color:14251782})):Gi(_.kind,"#facc15"),this.scene.add(y),this.projectileMeshes.set(_.id,y)),y.position.set(_.x,_.y,_.z),y.rotation.x+=8*s,y.rotation.y+=6*s}for(let[_,y]of this.projectileMeshes.entries())M.has(_)||(this.scene.remove(y),bi(y),this.projectileMeshes.delete(_));if(m){let _=m.piloting?74:72;this.camera.fov!==_&&(this.camera.fov=_,this.camera.updateProjectionMatrix()),this.pilotHands.visible=!!m.piloting;let y=e.phase==="rollout"&&o.speedKmh>25?o.bellyLanding?.06:.022:0,T=o.turbulence*.055+y+(m.zone==="roof"&&o.speedKmh>120?.025:0),E=(Math.random()-.5)*T,g=(Math.random()-.5)*T;if(m.overboard)this.camera.position.set(Math.sin(this.timeSec*.4)*9,6.5,14.5+Math.cos(this.timeSec*.4)*2),this.camera.lookAt(0,1.5,0);else if(m.piloting){let C=fh(m,o),A=vi.degToRad(-(o.rollDeg||0)*.14);this._pilotRollVis+=(A-this._pilotRollVis)*Math.min(1,s*8),this.camera.position.set(C.origin.x+E,C.origin.y+g,C.origin.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=C.yaw,this.camera.rotation.x=C.pitch,this.camera.rotation.z=this._pilotRollVis,this.getCenterAimedCockpitButton(e,t)}else{this._pilotRollVis=0,this.camera.rotation.z=0;let C=m.y+(m.crouching?1.05:1.56);this.camera.position.set(m.x+E,C+g,m.z),this.camera.rotation.order="YXZ",this.camera.rotation.y=m.yaw,this.camera.rotation.x=m.pitch}let b=m.held?d.get(m.held):null;this.viewModel.update(b,m.moving,n,m.piloting||m.overboard,s,this.timeSec)}this.particles.update(s),this.renderer.render(this.scene,this.camera)}_createHazardMesh(e){let t=new je;if(e==="cabin_fire"||e==="engine_fire"){let n=new O(new Bt(.36,.85,8),new xt({color:16347926}));n.position.y=.4;let s=new O(new Bt(.2,.52,8),new xt({color:16707722}));s.position.y=.3,t.add(n,s)}else if(e==="cabin_leak"){let n=new O(new He(.06,.06,.55,10),new fe({color:9741240,metalness:.4,roughness:.35}));n.rotation.z=Math.PI/2;let s=new O(new He(.35,.4,.035,16),new fe({color:3718648,transparent:!0,opacity:.75}));s.position.y=-.55;let r=Hi("\u6F0F\u6C34 \xB7 \u6273\u624B [E]","rgba(15,23,42,.92)","#7dd3fc");r.scale.set(.5,.14,1),r.position.y=.36;let o=new O(new bt(.07,8,6),new xt({color:3718648}));o.position.y=-.23,t.add(n,s,r,o)}else if(e==="vomit"){let n=new O(new He(.45,.52,.04,16),new fe({color:8702998,roughness:.25}));t.add(n)}else if(e==="wing_ice"){let n=new fe({color:8246268,roughness:.15,metalness:.2});for(let s of[-.3,0,.32]){let r=new O(new fi(.28,0),n);r.position.set(s,.18,s*.4),t.add(r)}}else if(e==="hull_breach"){let n=new O(new jn(.38,12),new xt({color:132631,side:Qt}));n.rotation.y=Math.PI/2,t.add(n)}else{let n=new O(new fi(.26,0),new xt({color:15680580,wireframe:!0}));t.add(n)}return t}};var gl=class{constructor(e,t){this.canvas=e,this.cb=t||{},this.keys=new Set,this.yaw=0,this.pitch=-.05,this.seq=0,this.locked=!1,this.dragging=!1,this.lastX=0,this.lastY=0,this.throwCharging=!1,this.throwStartMs=0,this.enabled=!1,this.mode="local",this.actionPermissions=new Set(["grab","drop","give","toggle_autopilot","toggle_gear"]),this._listeners=[],this._bind()}setMode(e){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",this.mode!=="local"&&(this.actionPermissions=new Set(["grab","drop","give",...this.mode==="cloud-flight"?["toggle_autopilot","toggle_gear"]:[]]),this.throwCharging=!1)}setActionPermissions(e=[]){this.actionPermissions=new Set(Array.isArray(e)?e:[]),this.allows("throw")||(this.throwCharging=!1)}allows(e){return this.mode==="local"||this.actionPermissions.has(e)}setEnabled(e){this.enabled=!!e,this.enabled||(this.resetAxes(),typeof document<"u"&&document.pointerLockElement===this.canvas&&document.exitPointerLock?.())}resetAxes(){this.keys.clear(),this.dragging=!1,this.throwCharging=!1}getThrowCharge(){if(!this.allows("throw")||!this.throwCharging)return 0;let e=performance.now()-this.throwStartMs;return e<180?0:Math.min(1,(e-180)/820)}_on(e,t,n){!e||typeof e.addEventListener!="function"||(e.addEventListener(t,n),this._listeners.push({target:e,event:t,handler:n}))}dispose(){this.resetAxes();for(let{target:e,event:t,handler:n}of this._listeners)e.removeEventListener?.(t,n);this._listeners=[]}_bind(){this._on(window,"keydown",e=>{this.enabled&&(["Space","ArrowUp","ArrowDown"].includes(e.code)&&e.preventDefault?.(),!e.repeat&&(this.keys.add(e.code),e.code==="KeyE"?this.cb.onInteract?.():e.code==="KeyG"?this.cb.onGive?.():e.code==="KeyQ"||e.code==="KeyX"?this.cb.onDrop?.():e.code==="KeyH"?this.cb.onToggleHelp?.():this.mode==="cloud-flight"?e.code==="KeyP"&&this.allows("toggle_autopilot")?this.cb.onAutopilot?.():e.code==="KeyL"&&this.allows("toggle_gear")?this.cb.onGear?.():e.code==="KeyR"&&this.allows("slap")?this.cb.onSlap?.():e.code==="KeyB"&&this.allows("toggle_seatbelt")&&this.cb.onSeatbelt?.():this.mode==="local"&&(e.code==="KeyR"?this.cb.onSlap?.():e.code==="KeyP"?this.cb.onAutopilot?.():e.code==="KeyL"?this.cb.onGear?.():e.code==="KeyF"?this.cb.onFlapsOrHatch?.():e.code==="KeyB"&&this.cb.onBroadcast?.())))}),this._on(window,"keyup",e=>{this.keys.delete(e.code)}),this._on(window,"blur",()=>{this.resetAxes()}),this._on(document,"visibilitychange",()=>{document.hidden&&this.resetAxes()}),this._on(document,"pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)}),this._on(this.canvas,"contextmenu",e=>e.preventDefault?.()),this._on(this.canvas,"mousedown",e=>{if(this.enabled)if(this.cb.onUserGesture?.(),e.button===0)if(this.locked)this.cb.onPrimaryUse?.();else{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY;try{let t=this.canvas.requestPointerLock?.();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}else e.button===2&&(this.mode==="cloud-training"||this.mode==="cloud-flight"?this.cb.onDrop?.():(this.throwCharging=!0,this.throwStartMs=performance.now()))}),this._on(window,"mouseup",e=>{if(e.button===0&&(this.dragging=!1),e.button===2&&this.throwCharging){let t=performance.now()-this.throwStartMs,n=this.getThrowCharge();if(this.throwCharging=!1,!this.allows("throw"))return;t<180?this.cb.onDrop?.():this.cb.onThrow?.(Math.max(.25,n))}}),this._on(window,"mousemove",e=>{if(this.enabled){if(this.locked)this.yaw-=e.movementX*.0023,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-e.movementY*.0022));else if(this.dragging){let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.yaw-=t*.0045,this.pitch=Math.max(-1.22,Math.min(1.22,this.pitch-n*.0042))}}})}sampleInput(e){this.seq++;let t=this.keys.has("KeyW")?1:0,n=this.keys.has("KeyS")?1:0,s=this.keys.has("KeyA")?1:0,r=this.keys.has("KeyD")?1:0;if(this.mode==="cloud-training")return{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?1:0,a=this.keys.has("ControlLeft")||this.keys.has("ControlRight")?1:0,l=this.keys.has("Space");if(this.mode==="cloud-flight")return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:!1,pilotBrake:!!(a||l)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:!1,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1};let c=this.keys.has("KeyC");return e?{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:0,strafe:0,crouching:!1,pilotThrottle:o-a,pilotPitch:n-t,pilotRoll:r-s,pilotBoost:l,pilotBrake:!!(a||l)}:{seq:this.seq,yaw:this.yaw,pitch:this.pitch,forward:t-n,strafe:r-s,crouching:c,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBoost:!1,pilotBrake:!1}}};var xl=class{constructor(){this.ctx=null,this.muted=!1,this.engineOsc=null,this.engineGain=null,this.windGain=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._initAmbience()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=!!e,this.ctx&&this.muted&&(this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08),this.windGain&&this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08))}_initAmbience(){let e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=50;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=145;let n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.ctx.destination),e.start(),this.engineOsc=e,this.engineGain=n;let s=this.ctx.sampleRate*2,r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),o=r.getChannelData(0);for(let h=0;h<s;h++)o[h]=Math.random()*2-1;let a=this.ctx.createBufferSource();a.buffer=r,a.loop=!0;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=460,l.Q.value=.85;let c=this.ctx.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(),this.windGain=c}updateAmbience({throttle:e=0,turbulence:t=0,onRoof:n=!1,doorOpen:s=!1,airborne:r=!1}){if(!this.ctx||this.muted)return;let o=this.ctx.currentTime;this.engineOsc.frequency.setTargetAtTime(46+e*56+(r?14:0),o,.14),this.engineGain.gain.setTargetAtTime(.012+e*.04,o,.14);let a=(n?.095:0)+(s&&r?.055:0)+t*.045;this.windGain.gain.setTargetAtTime(Math.min(.14,a),o,.12)}play(e){if(!this.ctx||this.muted||!e)return;let t=this.ctx.currentTime;switch(e){case"chime":case"pa":this._tone(880,t,.15,.08,"sine"),this._tone(659.25,t+.16,.26,.08,"sine");break;case"ding":this._tone(1318.5,t,.35,.09,"sine");break;case"pickup":this._tone(520,t,.06,.07,"triangle"),this._tone(740,t+.05,.08,.07,"triangle");break;case"click":this._tone(620,t,.045,.06,"square");break;case"success":this._tone(523.25,t,.08,.07,"triangle"),this._tone(659.25,t+.08,.08,.07,"triangle"),this._tone(783.99,t+.16,.16,.08,"triangle");break;case"error":this._tone(210,t,.12,.07,"sawtooth"),this._tone(155,t+.11,.16,.07,"sawtooth");break;case"alarm":this._tone(960,t,.11,.06,"square"),this._tone(710,t+.12,.11,.06,"square");break;case"slap":this._noiseBurst(t,.085,1600,.22),this._tone(240,t,.06,.1,"triangle");break;case"tape":this._noiseBurst(t,.18,2400,.12);break;case"spray":this._noiseBurst(t,.28,3200,.12);break;case"hammer":this._tone(420,t,.06,.12,"square"),this._tone(280,t+.07,.09,.1,"triangle");break;case"pop":this._sweep(220,680,t,.07,.14);break;case"boing":this._sweep(260,720,t,.16,.11);break;case"bonk":this._sweep(310,120,t,.11,.14);break;case"megaphone":this._tone(580,t,.12,.1,"sawtooth"),this._tone(780,t+.12,.24,.1,"sawtooth");break;case"whoosh":this._noiseBurst(t,.14,900,.09);break;case"thud":this._sweep(125,34,t,.26,.18);break;default:break}}_tone(e,t,n,s,r="sine"){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(e,t),a.gain.setValueAtTime(s,t),a.gain.exponentialRampToValueAtTime(.001,t+n),o.connect(a),a.connect(this.ctx.destination),o.start(t),o.stop(t+n+.02)}_sweep(e,t,n,s,r){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,n),o.frequency.exponentialRampToValueAtTime(t,n+s),a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(.001,n+s),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+s+.02)}_noiseBurst(e,t,n,s){let r=Math.max(1,Math.floor(this.ctx.sampleRate*t)),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=Math.random()*2-1;let l=this.ctx.createBufferSource();l.buffer=o;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=n;let h=this.ctx.createGain();h.gain.setValueAtTime(s,e),h.gain.exponentialRampToValueAtTime(.001,e+t),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(e)}};var uy="http://www.w3.org/2000/svg",si=(i,e,t)=>{let n=String(t);i.getAttribute(e)!==n&&i.setAttribute(e,n)},Vr=(i,e)=>{i.textContent!==e&&(i.textContent=e)};function Ls(i,e={}){let t=document.createElementNS(uy,i);for(let[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function Ef(i,e,t){if(!Number.isFinite(i)||!Number.isFinite(e)||!Number.isFinite(t?.width)||t.width<=0||!Number.isFinite(t?.length)||t.length<=0)return null;let n=s=>Math.max(-1,Math.min(1,s));return{cx:Math.round((80+n(i/(t.width/2))*16)*100)/100,cy:Math.round((60+n(e/(t.length/2))*46)*100)/100}}var _l=class{constructor(e){if(this.container=e,this.layout=null,this.markers=new Map,this.connected=!1,this.runId=null,!e)return;e.textContent="";let t=document.createElement("div");t.className="minimap-heading",t.textContent="\u673A\u7EC4\u4F4D\u7F6E",this.connectionEl=document.createElement("span"),this.connectionEl.className="minimap-connection",this.connectionEl.textContent="\u540C\u6B65\u4E2D",t.append(this.connectionEl);let n=document.createElement("div");n.className="minimap-content",this.svg=Ls("svg",{viewBox:"0 0 160 120",class:"minimap-svg",role:"img","aria-label":"\u673A\u7EC4\u4F4D\u7F6E\u793A\u610F\u56FE\uFF0C\u673A\u5934\u671D\u4E0A"}),this.bodyGroup=Ls("g",{fill:"#64748b",class:"minimap-plane-shape"});for(let[a,l]of[["rect",{x:60,y:10,width:40,height:100,rx:17}],["rect",{x:8,y:44,width:144,height:15,rx:7}],["rect",{x:40,y:94,width:80,height:10,rx:4}],["circle",{cx:47,cy:37,r:7,fill:"#94a3b8"}],["circle",{cx:113,cy:37,r:7,fill:"#94a3b8"}]])this.bodyGroup.append(Ls(a,l));this.playersLayer=Ls("g",{class:"minimap-players"}),this.svg.append(this.bodyGroup,this.playersLayer);let s=document.createElement("div");s.className="minimap-info";let r=document.createElement("small");r.textContent="\u673A\u4F53\u8010\u4E45",this.hullEl=document.createElement("strong"),this.hullEl.className="minimap-hull",this.hullEl.textContent="\u2014",this.apEl=document.createElement("span"),this.apEl.className="minimap-ap",this.apEl.textContent="AP \u2014";let o=document.createElement("small");o.className="minimap-legend",o.textContent=`\u9EC4\uFF1A\u4F60 \xB7 \u84DD\uFF1A\u961F\u53CB
\u7070\uFF1A\u79BB\u7EBF`,s.append(r,this.hullEl,this.apEl,o),n.append(this.svg,s),e.append(t,n)}setLayout(e){this.layout=e}setVisible(e){this.container?.classList.toggle("hidden",!e)}setConnection(e){this.connected=!!e,this.container&&(this.container.classList.toggle("is-stale",!this.connected),Vr(this.connectionEl,this.connected?"\u673A\u5934 \u2191":"\u6700\u540E\u4F4D\u7F6E"))}update(e,t){if(!this.container||![2,3,4].includes(e?.protocol))return;this.runId!==e.runId&&(this.clearMarkers(),this.runId=e.runId);let n=e.flight||{},s=Number.isFinite(n.hull)&&n.hull>=0&&n.hull<=100?n.hull:null;Vr(this.hullEl,s===null?"\u2014":`${Math.round(s)}%`);let r=s===null?"unknown":s<45?"danger":s<75?"warn":"ok";this.hullEl.className=`minimap-hull ${r}`,si(this.bodyGroup,"fill",s===null?"#64748b":s<45?"#ef4444":s<75?"#eab308":"#52b74a"),Vr(this.apEl,n.autopilot===!0?"AP \u5F00":n.autopilot===!1?"AP \u5173":"AP \u2014"),this.apEl.classList.toggle("active",n.autopilot===!0);let o=new Set;for(let l of e.players||[]){let c=Ef(l.x,l.z,this.layout);if(!c||!Number.isSafeInteger(l.id)||l.id<=0||o.has(l.id))continue;o.add(l.id);let h=this.markers.get(l.id);if(!h){let m=Ls("circle",{"data-player-id":l.id,tabindex:"0",role:"img"}),v=Ls("title");m.append(v),this.playersLayer.append(m),h={dot:m,title:v},this.markers.set(l.id,h)}let u=l.id===t,d=l.connected!==!0,f=`${l.name}${u?"\uFF08\u4F60\uFF09":""}${d?" \xB7 \u79BB\u7EBF\uFF0C\u6700\u540E\u4F4D\u7F6E":""}`;Vr(h.title,f),si(h.dot,"aria-label",f),si(h.dot,"cx",c.cx),si(h.dot,"cy",c.cy),si(h.dot,"r",u?3.2:2.4),si(h.dot,"fill",d?"#64748b":u?"#facc15":"#38bdf8"),si(h.dot,"stroke",u?"#0f172a":"#e2e8f0"),si(h.dot,"stroke-width",u?1.5:.65),si(h.dot,"class",`minimap-player${u?" is-self":""}${d?" is-offline":""}`)}for(let[l,c]of this.markers)o.has(l)||(c.dot.remove(),this.markers.delete(l));let a=Ef(0,0,this.layout)!==null;Vr(this.connectionEl,a?this.connected?"\u673A\u5934 \u2191":"\u6700\u540E\u4F4D\u7F6E":"\u5F85\u540C\u6B65\u5E03\u5C40")}clearMarkers(){for(let{dot:e}of this.markers.values())e.remove();this.markers.clear()}dispose(){this.clearMarkers(),this.container&&(this.container.textContent=""),this.layout=null}};var wf=i=>Math.round(i*10)/10||0,ph=()=>({text:"\u2014",tone:""});function Tf(i){let e=i?.flight||{},t={throttle:ph(),verticalSpeed:ph(),lateral:ph()};if(Number.isFinite(e.throttle)&&e.throttle>=0&&e.throttle<=1&&(t.throttle={text:`${Math.round(e.throttle*100)}%`,tone:""}),Number.isFinite(e.verticalSpeedMps)){let n=wf(e.verticalSpeedMps),s=["takeoff","cruise","approach"].includes(i.phase);t.verticalSpeed={text:`${n>0?"+":""}${n.toFixed(1)} m/s`,tone:s&&e.verticalSpeedMps<=-6.5?"danger":s&&e.verticalSpeedMps<-3.5?"warn":""}}if(Number.isFinite(e.lateralOffsetM)){let n=wf(e.lateralOffsetM),s=Number.isFinite(i.route?.runwayWidthM)&&i.route.runwayWidthM>0?i.route.runwayWidthM/2:null;t.lateral={text:n===0?"\u4E2D\u7EBF 0.0 m":`${n>0?"\u53F3":"\u5DE6"} ${Math.abs(n).toFixed(1)} m`,tone:s!==null&&Math.abs(e.lateralOffsetM)>s?"danger":Math.abs(e.lateralOffsetM)>10?"warn":""}}return t}var dy={crash:"\u5760\u673A\u8FEB\u964D",water:"\u6D77\u4E0A\u8FEB\u964D",overrun:"\u51B2\u51FA\u8DD1\u9053",missed_approach:"\u8FDB\u8FD1\u5931\u8D25",timeout:"\u822A\u7A0B\u8D85\u65F6"};function Wr(i){return typeof i=="number"&&Number.isFinite(i)?i:null}function fy(i){let e=Math.max(0,Math.round(i)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}function py(i,e){return i!==null?i<0?`\u5DF2\u8FC7\u5165\u53E3 ${Math.abs(Math.round(i))} m`:i===0?"0 m":i<1e3?`${Math.round(i)} m`:`${(i/1e3).toFixed(1)} km`:e!==null?e<=0?"0 m":e<1?`${Math.round(e*1e3)} m`:`${e.toFixed(1)} km`:"\u2014"}function my(i){if(!i||typeof i!="object")return{visible:!1,originLabel:"\u8D77\u70B9",destLabel:"\u76EE\u7684\u5730",totalKm:null,remainingKm:null,progressRatio:null,progressPctText:"\u2014",distText:"\u2014",etaSec:null,etaText:"\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",isEstimate:!0,paused:!1,pastThreshold:!1,outcomeState:null,autopilot:null,apText:"\u81EA\u52A8\u9A7E\u9A76: \u2014",distanceMultiplier:1,isMissingData:!0};let e=i.flight&&typeof i.flight=="object"?i.flight:{},t=i.route&&typeof i.route=="object"?i.route:{},n=typeof i.phase=="string"?i.phase:null,s=["boarding","takeoff","cruise","approach","rollout"].includes(n),r=String(t.origin||"\u8D77\u70B9"),o=String(t.name||t.airportCode||"\u76EE\u7684\u5730"),a=Wr(e.thresholdDistanceM),l=Wr(e.distanceRemainingKm),c=l!==null&&l>=0?l:null,h=a!==null,u=h||c!==null,d=h?Math.max(0,a/1e3):c!==null?Math.max(0,c):null,f=Wr(t.distanceKm),m=Wr(e.totalDistanceKm),v=f!==null&&f>0?f:m!==null&&m>0?m:null,p=Wr(e.speedKmh),M=i.protocol===2||h?1.45:1,_=e.paused===!0,y=n==="approach"&&h&&a<=0,T=null,E=py(a,d),g=null,b="\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",C=!0,A=null;if(n==="boarding"||n==="briefing")T=0,g=null,b="\u5F85\u8D77\u98DE",C=!1;else if(n==="debrief"){let U=typeof e.report?.outcome=="string"?e.report.outcome:null;C=!1,g=null,U==="runway"?(A="success",T=1,E="\u5DF2\u505C\u7A33",b="\u5DF2\u5B89\u5168\u505C\u7A33"):U?(A="failed",T=null,E="\u2014",b=dy[U]||"\u822A\u7A0B\u672A\u5B8C\u6210"):(A="pending",T=null,E="\u2014",b="\u7ED3\u7B97\u4E2D")}else if(n==="rollout")T=1,E="\u8DD1\u9053\u5185",g=null,b=_?"\u5DF2\u6682\u505C":"\u8DD1\u9053\u6ED1\u8DD1\u4E2D",C=!1;else if(d!==null&&v!==null&&v>0&&(T=Math.max(0,Math.min(1,1-d/v))),_)g=null,b="\u5DF2\u6682\u505C",C=!1;else if(n==="takeoff")b="\u8D77\u98DE\u4E2D",C=!1;else if(y)g=null,b="\u5DF2\u8D8A\u8FC7\u8DD1\u9053\u5165\u53E3",C=!1;else if(d!==null&&p!==null&&p>15){let U=p*M,H=d/U*3600;Number.isFinite(H)&&(g=Math.max(0,Math.round(H)),b=`\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 ${fy(g)}`),C=!0}else g=null,b="\u9884\u8BA1\u5230\u8DD1\u9053\u5165\u53E3 \u2014",C=!0;let L=T!==null?`${(T*100).toFixed(1)}%`:"\u2014",B=typeof e.autopilot=="boolean"?e.autopilot:null,P=B===!0?"\u81EA\u52A8\u9A7E\u9A76: \u5F00\u542F":B===!1?"\u81EA\u52A8\u9A7E\u9A76: \u5173\u95ED":"\u81EA\u52A8\u9A7E\u9A76: \u2014";return{visible:s,originLabel:r,destLabel:o,totalKm:v,remainingKm:d,progressRatio:T,progressPctText:L,distText:E,etaSec:g,etaText:b,isEstimate:C,paused:_,pastThreshold:y,outcomeState:A,distanceLabel:y||n==="rollout"||n==="debrief"?"":"\u8DDD\u5165\u53E3",goAround:Number.isInteger(e.goArounds)&&e.goArounds>0,autopilot:B,apText:P,distanceMultiplier:M,isMissingData:!u&&n!=="boarding"&&n!=="briefing"&&n!=="rollout"&&!(n==="debrief"&&A==="success")}}var yl=class{constructor(e){this.container=e||null,this.visible=!0,this.connected=!1,this._lastKey="",this._lastSnapshot=null,this._el=this._buildDom(this.container)}_buildDom(e){if(!e||typeof document>"u"||typeof document.createElement!="function")return null;e.textContent="";let t=document.createElement("div");t.className="route-progress-card";let n=document.createElement("div");n.className="route-progress-header";let s=document.createElement("span");s.className="route-progress-title",s.textContent="\u8D77\u70B9 \u2192 \u76EE\u7684\u5730";let r=document.createElement("span");r.className="route-progress-eta",r.textContent="\u5F85\u8D77\u98DE",n.append(s,r);let o=document.createElement("div");o.className="route-track-row";let a=document.createElement("span");a.className="route-pin",a.textContent="\u25CF";let l=document.createElement("div");l.className="route-track",l.setAttribute("role","progressbar"),l.setAttribute("aria-label","\u5230\u8DD1\u9053\u5165\u53E3\u7684\u822A\u7A0B\u8FDB\u5EA6"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100");let c=document.createElement("div");c.className="route-track-fill";let h=document.createElement("span");h.className="route-plane-marker",h.textContent="\u2708",l.append(c,h);let u=document.createElement("span");u.className="route-pin",u.textContent="\u{1F4CD}",o.append(a,l,u),t.append(n,o);let d=document.createElement("div");return d.className="route-ap-pill",d.textContent="\u81EA\u52A8\u9A7E\u9A76: \u2014",o.append(d),e.append(t),{container:e,card:t,routeTitle:s,etaSpan:r,track:l,fill:c,plane:h,apPill:d}}setVisible(e){this.visible=!!e,this.container?.classList&&this.container.classList.toggle("hidden",!this.visible),this._lastKey="",this.visible&&this.update(this._lastSnapshot)}setConnection(e){let t=!!e;this.connected!==t&&(this.connected=t,this.container?.classList&&this.container.classList.toggle("offline",!this.connected),this._lastKey="",this._lastSnapshot&&this.visible&&this.update(this._lastSnapshot))}update(e){this._lastSnapshot=e||null;let t=this._el;if(!t||!this.visible)return;let n=my(e),s=this.visible&&n.visible;if(t.container.classList?.toggle("hidden",!s),!s){this._lastKey="HIDDEN";return}let r=`${n.goAround?"\u590D\u98DE \xB7 ":""}${n.originLabel} \u2192 ${n.destLabel} \xB7 ${n.distanceLabel?n.distanceLabel+" ":""}${n.distText}`,o=this.connected?n.etaText:"\u8FDE\u63A5\u4E2D\u65AD \xB7 \u6700\u540E\u72B6\u6001",a=n.progressRatio!==null?`${(n.progressRatio*100).toFixed(1)}%`:"0%",l=n.autopilot===!0?"1":n.autopilot===!1?"0":"u",c=`${r}|${o}|${a}|${n.progressRatio===null?"m":"k"}|${l}|${n.paused?1:0}|${this.connected?1:0}`;c!==this._lastKey&&(this._lastKey=c,t.routeTitle.textContent=r,t.routeTitle.setAttribute("title",r),t.etaSpan.textContent=o,t.etaSpan.classList?.toggle("paused",n.paused),t.etaSpan.classList?.toggle("offline",!this.connected),t.fill.style&&(t.fill.style.width=a),t.fill.classList.toggle("hidden",n.progressRatio===null),t.plane.classList.toggle("hidden",n.progressRatio===null),n.progressRatio===null?t.track.removeAttribute("aria-valuenow"):t.track.setAttribute("aria-valuenow",(n.progressRatio*100).toFixed(1)),t.track.setAttribute("aria-valuetext",n.progressRatio===null?"\u822A\u7A0B\u672A\u77E5":`${n.progressPctText}\uFF0C${n.distanceLabel?n.distanceLabel+" ":""}${n.distText}\uFF0C${o}`),t.plane.style&&(t.plane.style.left=a,t.plane.style.opacity=n.progressRatio===null?"0.4":"1"),t.apPill.textContent=this.connected?n.apText:`${n.apText} \xB7 \u6700\u540E\u72B6\u6001`,t.apPill.classList?.toggle("active",this.connected&&n.autopilot===!0),t.container.classList?.toggle("offline",!this.connected))}dispose(){this._lastKey="",this._lastSnapshot=null,this.container&&(this.container.textContent="",this.container.classList?.add("hidden"),this.container.classList?.remove("offline")),this._el=null}};var Af="cabin_quality_mode";function gy(){try{return window.localStorage?.getItem(Af)==="low"?"low":"high"}catch{return"high"}}function xy(i){try{window.localStorage?.setItem(Af,i)}catch{}}var vl=class{constructor(e={}){this.cb=e,this.el={topBar:document.querySelector?.(".top-bar")??null,bottomDock:document.querySelector?.(".bottom-dock")??null,crosshair:document.querySelector?.(".crosshair")??null,quotaText:document.getElementById("quota-text"),netStatus:document.getElementById("net-status"),throttle:document.getElementById("m-throttle"),vs:document.getElementById("m-vs"),lat:document.getElementById("m-lat"),speed:document.getElementById("m-speed"),alt:document.getElementById("m-alt"),dist:document.getElementById("m-dist"),hull:document.getElementById("m-hull"),fuel:document.getElementById("m-fuel"),ap:document.getElementById("m-ap"),gear:document.getElementById("m-gear"),trRoom:document.getElementById("tr-room"),trOnline:document.getElementById("tr-online"),trRtt:document.getElementById("tr-rtt"),trTransfers:document.getElementById("tr-transfers"),sidePanelTitle:document.getElementById("side-panel-title"),taskList:document.getElementById("task-list"),warningBanner:document.getElementById("warning-banner"),prompt:document.getElementById("interaction-prompt"),toast:document.getElementById("toast"),heldItem:document.getElementById("held-item"),throwBar:document.getElementById("throw-bar"),throwFill:document.getElementById("throw-fill"),briefingOverlay:document.getElementById("briefing-overlay"),briefingSub:document.getElementById("briefing-sub"),routeGrid:document.getElementById("route-grid"),aiToggle:document.getElementById("ai-toggle"),debriefOverlay:document.getElementById("debrief-overlay"),receiptBox:document.getElementById("receipt-box"),continueBtn:document.getElementById("continue-btn"),helpOverlay:document.getElementById("help-overlay"),helpTitle:document.getElementById("help-title"),helpLocalBody:document.getElementById("help-local-body"),helpTrainingBody:document.getElementById("help-training-body"),helpCloudFlightBody:document.getElementById("help-cloud-flight-body"),qualityBtn:document.getElementById("quality-btn"),muteBtn:document.getElementById("mute-btn"),helpBtn:document.getElementById("help-btn"),closeHelpBtn:document.getElementById("close-help-btn")},this.minimap=new _l(document.getElementById("aircraft-minimap")),this.routeProgress=new yl(document.getElementById("route-progress-hud")),this.mode="local",this.roomCode="",this.isHost=!1,this.isOnline=!0,this.netStatusLabel="",this.lastLatencyMs=null,this.toastTimer=null,this.lastPhase=null,this.lastRouteKey="",this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.muted=!1,this.quality=gy(),this._layoutObserver=null,this._onWindowResize=()=>this._syncHudLayoutOffsets(),this.el.continueBtn?.addEventListener("click",()=>{this.mode==="cloud-flight"?this.isHost&&this.isOnline&&this.cb.onRestartFlight?.():this.cb.onContinueDebrief?.()}),this.el.muteBtn?.addEventListener("click",()=>{this.muted=!this.muted,this.el.muteBtn&&(this.el.muteBtn.textContent=this.muted?"\u{1F507} \u9759\u97F3":"\u{1F50A} \u97F3\u6548"),this.cb.onMuteToggle?.(this.muted)}),this.el.qualityBtn?.addEventListener("click",()=>{this.setQuality(this.quality==="low"?"high":"low")}),this.el.helpBtn?.addEventListener("click",()=>this.toggleHelp()),this.el.closeHelpBtn?.addEventListener("click",()=>this.toggleHelp(!1)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver=="function"&&(this._layoutObserver=new ResizeObserver(()=>this._syncHudLayoutOffsets()),this.el.topBar&&this._layoutObserver.observe(this.el.topBar),this.el.bottomDock&&this._layoutObserver.observe(this.el.bottomDock)),this._syncQualityUi(),this.setMode("local")}_syncHudLayoutOffsets(){let e=document?.documentElement?.style;if(!e||typeof e.setProperty!="function")return;let t=this.el.topBar?.getBoundingClientRect?.();t&&Number.isFinite(t.bottom)&&t.height>0&&e.setProperty("--hud-top-offset",`${Math.ceil(t.bottom+8)}px`);let n=this.el.bottomDock?.getBoundingClientRect?.();n&&Number.isFinite(n.height)&&n.height>0&&e.setProperty("--hud-bottom-offset",`${Math.ceil(n.height+24)}px`)}updateMinimap(e,t){this.mode==="cloud-flight"&&this.minimap.update(e,t)}updateRouteProgress(e){this.mode==="cloud-flight"&&this.routeProgress.update(e)}dispose(){this.minimap.dispose(),this.routeProgress.dispose(),this.toastTimer&&(clearTimeout(this.toastTimer),this.toastTimer=null),this._layoutObserver&&(this._layoutObserver.disconnect(),this._layoutObserver=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._onWindowResize)}setMode(e,t={}){e==="cloud-training"||e==="cloud-flight"?this.mode=e:this.mode="local",t.roomCode&&(this.roomCode=String(t.roomCode)),typeof t.isHost=="boolean"&&(this.isHost=t.isHost),this.lastTrainingPanelKey="",this.lastCloudFlightPanelKey="",this.lastDebriefKey="",this.lastPhase=null,this.el.continueBtn&&(this.el.continueBtn.disabled=!1),document.body&&(document.body.dataset.hudMode=this.mode,document.body.dataset.coopMeals="false",document.body.dataset.maintenance="false");let n=this.mode==="cloud-training";document.getElementById("maintenance-controls")?.classList.add("hidden");let s=this.mode==="cloud-flight",r=n||s;t.layout&&this.minimap.setLayout(t.layout),this.minimap.setVisible(s),this.routeProgress.setVisible(s),this.el.briefingOverlay&&r&&this.el.briefingOverlay.classList.add("hidden"),this.el.debriefOverlay&&n&&this.el.debriefOverlay.classList.add("hidden"),this.el.throwBar&&r&&this.el.throwBar.classList.add("hidden"),this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent=n?"\u{1F465} \u5728\u7EBF\u673A\u7EC4\u4E0E\u4EA4\u4E92\u6307\u5F15":s?"\u2708\uFE0F \u77ED\u9014\u822A\u73ED\u76EE\u6807\u4E0E\u673A\u7EC4":"\u{1F4CB} \u5BA2\u8231\u5B9E\u65F6\u7A81\u53D1\u6E05\u5355"),this.el.helpTitle&&(this.el.helpTitle.textContent=n?"\u{1F4D6} \u4E91\u7AEF\u8BAD\u7EC3\u64CD\u4F5C\u8BF4\u660E (V1)":s?"\u{1F4D6} \u4E91\u7AEF\u77ED\u9014\u822A\u73ED\u8BF4\u660E (V2)":"\u{1F4D6} \u673A\u7EC4\u64CD\u4F5C\u4E0E\u5F69\u86CB\u624B\u518C"),this.el.helpLocalBody?.classList.toggle("hidden",r),this.el.helpTrainingBody?.classList.toggle("hidden",!n),this.el.helpCloudFlightBody?.classList.toggle("hidden",!s),r&&(this.isOnline=!1,this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.quotaText&&(this.el.quotaText.textContent=s?this.roomCode?`\u4E91\u7AEF\u77ED\u9014\u822A\u73ED V2 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u77ED\u9014\u822A\u73ED \xB7 V2":this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231")),this._syncHudLayoutOffsets()}setQuality(e){this.quality=e==="low"?"low":"high",xy(this.quality),this._syncQualityUi(),this.cb.onQualityToggle?.(this.quality),window.dispatchEvent(new CustomEvent("cabin:quality",{detail:{level:this.quality}}))}_syncQualityUi(){if(!this.el.qualityBtn)return;let e=this.quality==="low";this.el.qualityBtn.textContent=e?"\u26A1 \u4F4E\u753B\u8D28":"\u2728 \u6807\u51C6\u753B\u8D28",this.el.qualityBtn.classList.toggle("active",e),this.el.qualityBtn.title=e?"\u5F53\u524D\u4E3A\u4F4E\u753B\u8D28\uFF08\u5DF2\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\u4EE5\u4FDD\u969C\u6D41\u7545\u5EA6\uFF09\uFF0C\u70B9\u51FB\u5207\u6362\u56DE\u6807\u51C6\u753B\u8D28":"\u70B9\u51FB\u5207\u6362\u5230\u4F4E\u753B\u8D28\uFF08\u5173\u95ED\u9634\u5F71\u5E76\u964D\u5206\u8FA8\u7387\uFF0C\u63D0\u5347\u4F4E\u914D\u8BBE\u5907\u5E27\u7387\uFF09"}toggleHelp(e=null){if(!this.el.helpOverlay)return;let t=e!==null?e:this.el.helpOverlay.classList.contains("hidden");this.el.helpOverlay.classList.toggle("hidden",!t)}setNetStatus(e){if(e){if(this.isOnline=!!e.connected,this.minimap.setConnection(this.isOnline),this.routeProgress.setConnection(this.isOnline),this.netStatusLabel=e.label||"",this.lastLatencyMs=typeof e.latencyMs=="number"?e.latencyMs:null,this.el.netStatus){let t=this.lastLatencyMs!==null?` (${this.lastLatencyMs}ms)`:"";this.el.netStatus.textContent=`${this.netStatusLabel}${t}`}(this.mode==="cloud-training"||this.mode==="cloud-flight")&&(this.mode==="cloud-training"&&this.el.trRtt&&(this.isOnline?this.lastLatencyMs===null?(this.el.trRtt.textContent="\u6D4B\u91CF\u4E2D\u2026",this.el.trRtt.className="warn"):(this.el.trRtt.textContent=`${this.lastLatencyMs} ms`,this.el.trRtt.className=this.lastLatencyMs>180?"danger":this.lastLatencyMs>90?"warn":"ok"):(this.el.trRtt.textContent="\u5DF2\u65AD\u5F00",this.el.trRtt.className="danger")),this.isOnline||(this.el.prompt?.classList.add("hidden"),this.el.warningBanner&&(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))))}}showActionResult(e){if(!e)return;if((this.mode==="cloud-training"||this.mode==="cloud-flight")&&!this.isOnline){this.showToast("\u5F53\u524D\u5DF2\u79BB\u7EBF\uFF0C\u64CD\u4F5C\u672A\u9001\u8FBE\u670D\u52A1\u7AEF","err");return}let t=!!e.ok,n=e.code||(t?"OK":"ERROR"),s={OK:"\u64CD\u4F5C\u5DF2\u786E\u8BA4",STALE_RUN:"\u822A\u73ED\u5DF2\u5207\u6362\uFF0C\u65E7\u6307\u4EE4\u5DF2\u5FFD\u7565",ACTION_ID_REUSED:"\u91CD\u590D\u52A8\u4F5C\u53C2\u6570\u51B2\u7A81\uFF0C\u5DF2\u62D2\u7EDD",ACTION_ID_OLD:"\u52A8\u4F5C\u5E8F\u53F7\u5DF2\u8FC7\u671F",NOT_HOST:"\u4EC5\u623F\u4E3B\u53EF\u6267\u884C\u6B64\u64CD\u4F5C",NOT_PILOT:"\u4EC5\u9A7E\u9A76\u5458\u53EF\u6267\u884C\u6B64\u64CD\u4F5C",SEAT_OCCUPIED:"\u9A7E\u9A76\u5E2D\u5DF2\u88AB\u5360\u7528",OUT_OF_REACH:"\u8DDD\u79BB\u8FC7\u8FDC\uFF0C\u8BF7\u9760\u8FD1\u518D\u8BD5",BLOCKED:"\u89C6\u7EBF\u88AB\u906E\u6321\uFF0C\u8BF7\u8C03\u6574\u7AD9\u4F4D",HANDS_FULL:"\u53CC\u624B\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u6309 Q \u653E\u4E0B\u7269\u54C1",SERVICE_NOT_OPEN:"\u5DE1\u822A\u9636\u6BB5\u624D\u5F00\u653E\u914D\u9910\u52A0\u70ED\u4E0E\u9001\u9910",SERVICE_PAUSED:"\u822A\u73ED\u6682\u505C\u4E2D\uFF0C\u914D\u9910\u540C\u6B65\u6682\u505C",SERVICE_CLOSED:"\u5DF2\u8FDB\u5165\u8FDB\u8FD1\uFF0C\u914D\u9910\u7A97\u53E3\u5DF2\u5173\u95ED",MICROWAVE_BUSY:"\u5FAE\u6CE2\u7089\u6B63\u5728\u52A0\u70ED\u4E2D\uFF0C\u8BF7\u7A0D\u5019",MICROWAVE_EMPTY:"\u5FAE\u6CE2\u7089\u5185\u76EE\u524D\u4E3A\u7A7A",ITEM_TAKEN:"\u7269\u54C1\u5DF2\u88AB\u62FF\u8D70\u3001\u5165\u7089\u6216\u9001\u8FBE",WRONG_ITEM:"\u8BF7\u786E\u8BA4\u624B\u6301\u7269\u54C1\u4E0E\u76EE\u6807\u5339\u914D",NOT_HOT:"\u9910\u76D2\u5C1A\u672A\u52A0\u70ED\uFF0C\u8BF7\u5148\u653E\u5165\u5FAE\u6CE2\u7089",ALREADY_SERVED:"\u8BE5\u4E58\u5BA2\u5DF2\u6536\u5230\u70ED\u9910",MAINTENANCE_NOT_OPEN:"\u5DE1\u822A\u6216\u8FDB\u8FD1\u9636\u6BB5\u624D\u53EF\u7EF4\u4FEE",MAINTENANCE_PAUSED:"\u822A\u73ED\u6682\u505C\uFF0C\u6062\u590D\u540E\u518D\u7EF4\u4FEE",HAZARD_NOT_FOUND:"\u6545\u969C\u5C1A\u672A\u51FA\u73B0\u6216\u4E0D\u5B58\u5728",WRONG_TOOL:"\u8BF7\u5148\u62FF\u7EF4\u4FEE\u6273\u624B\uFF0C\u6216\u8BF7\u961F\u53CB\u9012\u4EA4",ALREADY_REPAIRED:"\u6F0F\u6C34\u5DF2\u4FEE\u590D\uFF0C\u4E0D\u4F1A\u91CD\u590D\u8BA1\u6570"},r=e.message||s[n];if(!r)return;let o=t?"\u2705 ":"\u26A0 ";this.showToast(`${o}${r}`,t?"ok":"err")}showToast(e,t="info"){!e||!this.el.toast||(this.el.toast.textContent=e,this.el.toast.classList.remove("hidden","ok","err"),t==="ok"?this.el.toast.classList.add("ok"):t==="err"&&this.el.toast.classList.add("err"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.el.toast?.classList.add("hidden"),3200))}update(e,t,n,s){if(!e)return;let r=this.mode==="cloud-training"||this.mode==="cloud-flight",o=!!(n&&n.type&&n.type!=="hint"&&(!r||this.isOnline)&&e.phase!=="briefing"&&e.phase!=="debrief");if(this.el.crosshair?.classList?.toggle("locked",o),this.mode==="cloud-training"){this._updateCloudTraining(e,t,n);return}if(this.mode==="cloud-flight"){this._updateCloudFlight(e,t,n);return}this._updateLocal(e,t,n,s)}_formatPauseReason(e){return{pilot_unresponsive:"\u9A7E\u9A76\u8F93\u5165\u4E2D\u65AD\uFF0C\u822A\u73ED\u5DF2\u6682\u505C\uFF1B\u56DE\u5230\u753B\u9762\u6062\u590D\u64CD\u63A7",pilot_disconnected:"\u9A7E\u9A76\u5458\u5DF2\u65AD\u7EBF\uFF0810s \u5BBD\u9650\u671F\u5185\u4FDD\u7559\u5E2D\u4F4D\uFF0C\u7B49\u5F85\u91CD\u8FDE\u6216\u63A5\u7BA1\uFF09",awaiting_pilot:"\u5DF2\u8FDB\u5165 4km \u8FDB\u8FD1\u63A5\u7BA1\u70B9\uFF0C\u9A7E\u9A76\u5E2D\u4E3A\u7A7A\uFF08\u8BF7\u5C3D\u5FEB\u5165\u5EA7\u63A5\u7BA1\uFF09",empty_cabin:"\u5168\u5458\u79BB\u7EBF\uFF0C\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C"}[e]||(e?String(e):"\u822A\u73ED\u63A8\u8FDB\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u9A7E\u9A76\u5458\u63A5\u7BA1")}_updateCloudFlight(e,t,n){let s=e.flight||{},r=e.protocol===4&&e.capabilities?.maintenance===!0&&s.maintenanceEnabled===!0;document.body?.dataset&&(document.body.dataset.maintenance=String(r)),document.getElementById("maintenance-controls")?.classList.toggle("hidden",!r),r&&this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent="\u{1F527} \u7EF4\u4FEE\u4EFB\u52A1\u4E0E\u673A\u7EC4\uFF08\u53EF\u6EDA\u52A8\uFF09");let o=e.protocol===3&&e.capabilities?.meals===!0&&s.serviceEnabled===!0;document.body?.dataset&&document.body.dataset.coopMeals!==String(o)&&(document.body.dataset.coopMeals=String(o)),o&&this.el.sidePanelTitle&&(this.el.sidePanelTitle.textContent="\u{1F371} \u914D\u9910\u4EFB\u52A1\u4E0E\u673A\u7EC4\uFF08\u53EF\u6EDA\u52A8\uFF09"),document.getElementById("coop-controls")?.classList.toggle("hidden",!o);let a=e.players||[],l=e.items||[],c=a.find(v=>v.id===t),h=a.filter(v=>v.connected!==!1);e.hostId!==void 0&&e.hostId!==null?this.isHost=e.hostId===t:typeof c?.isHost=="boolean"&&(this.isHost=c.isHost);let u=this.lastLatencyMs!==null?` \xB7 ${this.lastLatencyMs}ms`:"";if(this.el.quotaText){let v=this.roomCode?`\u623F\u95F4 ${this.roomCode}`:"\u77ED\u9014\u8054\u673A V2",p=s.paused?" \xB7 \u23F8 \u6682\u505C":"";this.el.quotaText.textContent=`${v} \xB7 ${h.length} \u4EBA\u5728\u7EBF${u}${p}`}let d=Tf(e);for(let[v,p]of[[this.el.throttle,d.throttle],[this.el.vs,d.verticalSpeed],[this.el.lat,d.lateral]])v&&(v.textContent!==p.text&&(v.textContent=p.text),v.className!==p.tone&&(v.className=p.tone));if(this.el.speed&&(this.el.speed.textContent=`${Math.round(s.speedKmh||0)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(s.altitudeM||0)} m`),this.el.dist&&(this.el.dist.textContent=Number.isFinite(s.distanceRemainingKm)?`${Number(s.distanceRemainingKm).toFixed(1)} km`:"--"),this.el.hull){let v=Number.isFinite(s.hull)?Math.round(s.hull):null;this.el.hull.textContent=v!==null?`${v}%`:"--",this.el.hull.className=v===null?"":v<45?"danger":v<75?"warn":"ok"}this.el.ap&&(this.el.ap.textContent=s.autopilot?"ON":"OFF",this.el.ap.className=s.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=s.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=s.gearDown?"warn":"ok");let f=c?.held?l.find(v=>v.id===c.held):null;if(this.el.heldItem)if(!this.isOnline)this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09";else if(c?.piloting)this.el.heldItem.textContent="\u6B63\u5728\u9A7E\u9A76 \xB7 \u4F4E\u5934\u51C6\u661F\u70B9\u6309 GEAR / AUTO \xB7 [Shift/Ctrl] \u6CB9\u95E8\u5239\u8F66 \xB7 \u5DE1\u822A AP \u5F00\u542F\u540E [E] \u79BB\u5EA7";else if(f){let v=o&&/^meal_[12]$/.test(f.id);this.el.heldItem.textContent=v?f.heated?`\u{1F525} ${f.name}\uFF08\u70ED\u9910\uFF09 \xB7 [E] \u9001\u7ED9\u672A\u670D\u52A1\u4E58\u5BA2 \xB7 [G] \u9012\u4EA4\u961F\u53CB \xB7 [Q] \u653E\u4E0B`:`\u{1F9CA} ${f.name}\uFF08\u51B7\u9910\uFF09 \xB7 [E] \u653E\u5165\u5FAE\u6CE2\u7089\u52A0\u70ED \xB7 [G] \u9012\u4EA4\u961F\u53CB \xB7 [Q] \u653E\u4E0B`:`${f.name}  \xB7  [Q/\u53F3\u952E] \u653E\u4E0B  \xB7  [G] \u9762\u5411\u7A7A\u624B\u961F\u53CB\u9012\u4EA4`}else this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u51C6\u661F\u5BF9\u51C6\u7269\u54C1/\u8231\u95E8/\u9A7E\u9A76\u4F4D\u6309 [E]\uFF09";if(this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let v=[];if(!this.isOnline)v.push(`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`);else if(s.paused)v.push(`\u23F8 \u822A\u73ED\u5DF2\u6682\u505C\uFF1A${this._formatPauseReason(s.pauseReason)}`);else if(e.phase==="rollout"){let p=(s.runwayPosM||0)>=(s.brakeZoneStartM||110)&&(s.runwayPosM||0)<=(s.brakeZoneEndM||773),x=Math.max(0,Math.round((s.runwayLengthM||920)-(s.runwayPosM||0)));v.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${p?"\u2705 \u7EFF\u533A\u5185":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934 ${x}m`)}else e.phase==="approach"&&v.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${s.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u653E\u4E0B!"} | \u9AD8\u5EA6 ${Math.round(s.altitudeM||0)}m | \u6A2A\u504F ${d.lateral.text} | W \u538B\u4F4E / S \u62C9\u8D77`);if(this.isOnline&&s.warning){let p={CLOSE_DOOR:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",STALL:"\u5931\u901F\uFF1A\u589E\u52A0\u6CB9\u95E8\u5E76\u63A7\u5236\u59FF\u6001",RETURN_TO_COCKPIT:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",GO_AROUND:"\u5DF2\u590D\u98DE\uFF0C\u8BF7\u91CD\u65B0\u5BF9\u6B63\u8FDB\u8FD1",close_door:"\u5148\u5173\u95ED\u540E\u767B\u673A\u95E8",rotate:"\u901F\u5EA6\u8DB3\u591F\uFF0C\u6309 S \u62AC\u5934\u8D77\u98DE",return_to_cockpit:"\u8DDD\u8DD1\u9053 6km\uFF0C\u8BF7\u56DE\u9A7E\u9A76\u5E2D\u51C6\u5907\u63A5\u7BA1",take_over:"\u624B\u52A8\u63A5\u7BA1\u8FDB\u8FD1",gear:"\u6309 L \u653E\u4E0B\u8D77\u843D\u67B6"};v.push(`\u26A0 ${p[s.warning]||s.warning}`)}v.length>0&&e.phase!=="debrief"?(this.el.warningBanner.textContent=v.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderCloudFlightSidePanel(e,h,l,t);let m=e.phase==="debrief";if(this.el.debriefOverlay?.classList.toggle("hidden",!m),m){let v=s.report||null,p=[e.runId??"",this.isHost?"1":"0",this.isOnline?"1":"0",v?.grade??"",v?.outcome??"",v?.servedCount??""].join("|");p!==this.lastDebriefKey&&(this.lastDebriefKey=p,this._renderCloudFlightDebrief(v,s))}else this.lastDebriefKey="";this.lastPhase=e.phase}_renderCloudFlightSidePanel(e,t,n,s){let r=this.el.taskList;if(!r)return;let o=e.flight||{},a=e.microwave||{state:"idle",timer:0},l=e.passengers||[],c=o.servedCount||0,h=o.targetServeCount??0,u=e.capabilities?.meals===!0&&o.serviceEnabled===!0,d=new Map;for(let p of n)d.set(p.id,p);let m=[this.isOnline?"1":"0",e.phase||"boarding",o.doorOpen?"1":"0",o.paused?`P:${o.pauseReason||""}`:"R",o.gearDown?"1":"0",`${c}/${h}`,e.protocol===4?`${e.maintenance?.state}:${e.maintenance?.spawned}:${e.maintenance?.repaired}:${Math.ceil(e.maintenance?.cruiseSec||0)}`:"",`${a.state}:${Math.ceil(a.remainingSec||0)}`,e.service?.window||"",...l.map(p=>`${p.id}:${p.served?1:0}:${p.need?p.need.kind:""}`),...t.map(p=>`${p.id}:${p.piloting?1:0}:${p.held||""}:${d.get(p.held)?.heated?1:0}`)].join("|");if(m===this.lastCloudFlightPanelKey)return;this.lastCloudFlightPanelKey=m,r.textContent="";let v=(p,x,M=!1)=>{let _=document.createElement("div");_.className=M?"task-item urgent":"task-item";let y=document.createElement("span");y.textContent=p;let T=document.createElement("strong");T.textContent=x,_.append(y,T),r.appendChild(_)};if(o.paused&&v("\u23F8 \u822A\u73ED\u6682\u505C\u7B49\u5F85\u63A5\u7BA1",o.pauseReason==="pilot_disconnected"?"\u9A7E\u9A76\u5458\u65AD\u7EBF":[3,4].includes(e.protocol)&&o.pauseReason==="pilot_unresponsive"?"\u9A7E\u9A76\u8F93\u5165\u4E2D\u65AD":"\u9A7E\u9A76\u5E2D\u4E3A\u7A7A",!0),e.protocol===4&&o.maintenanceEnabled===!0){let p=e.maintenance;v("\u{1F527} \u672C\u8D9F\u7EF4\u4FEE",`${p.repaired} / ${p.planned}`,p.state==="active"),p.state==="waiting"?v("\u5DE1\u822A\u540E\u4E00\u6B21\u6F0F\u6C34","\u5148\u51C6\u5907\u6273\u624B"):p.state==="active"?(v(o.paused?"\u23F8 \u7EF4\u4FEE\u6682\u505C":"\u{1F4A7} \u5BA2\u8231\u7BA1\u8DEF\u6F0F\u6C34",o.paused?"\u6062\u590D\u540E\u7EF4\u4FEE":"\u9700\u6273\u624B [E]",!0),v("\u6545\u969C\u5728\u540E\u90E8\u8FC7\u9053","[G] \u53EF\u9012\u5DE5\u5177")):p.state==="repaired"?v("\u2705 \u6F0F\u6C34\u5DF2\u4FEE\u590D","\u51C6\u5907\u5B89\u5168\u843D\u5730"):v("\u672C\u8F6E\u68C0\u4FEE\u7ED3\u675F",p.spawned?"\u6F0F\u6C34\u672A\u4FEE\u590D":"\u672A\u89E6\u53D1\u6545\u969C")}if(e.phase==="boarding"?(v(o.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u51C6\u5907\u8D77\u98DE",!!o.doorOpen),v("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","S \u62AC\u8F6E",!1)):e.phase==="takeoff"?v("\u{1F6EB} \u8DD1\u9053\u6ED1\u8DD1\u722C\u5347","\u8FDB\u5165\u5DE1\u822A",!1):e.phase==="approach"?v("\u{1F6EC} \u5BF9\u51C6\u8DD1\u9053\u8FDB\u8FD1",o.gearDown?"\u8D77\u843D\u67B6\u2705":"\u5FEB\u653E\u8D77\u843D\u67B6!",!o.gearDown):e.phase==="rollout"&&v("\u{1F6D1} \u6309\u4F4F Ctrl/Space \u5239\u8F66","\u505C\u5728\u7EFF\u533A",!0),u){let p=e.service?.window||"preflight",x=o.paused===!0||p==="paused";if(v("\u{1F371} \u6709\u9650\u70ED\u9910\u534F\u4F5C",`${c} / ${h}`,c<h&&p==="open"),v("\u914D\u9910\u7A97\u53E3",{preflight:"\u5DE1\u822A\u540E\u5F00\u59CB",open:"\u52A0\u70ED\u4E0E\u9001\u9910\u5F00\u653E",paused:"\u968F\u822A\u73ED\u6682\u505C",closed:"\u5DF2\u7ED3\u675F \xB7 \u51C6\u5907\u964D\u843D"}[p]||"\u7B49\u5F85\u540C\u6B65",x),a.state==="cooking"){let _=Number.isFinite(a.remainingSec)?`${Math.max(0,Math.ceil(a.remainingSec))}s`:"\u2014";v(x?"\u23F8 \u5FAE\u6CE2\u7089\u5DF2\u6682\u505C":p==="closed"?"\u52A0\u70ED\u5DF2\u505C\u6B62":"\u{1F525} \u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D",x?`\u5269\u4F59 ${_}`:`\u5269 ${_}`,x)}else a.state==="ready"&&v("\u{1F514} \u70ED\u9910\u5DF2\u51FA\u7089",e.phase==="debrief"?"\u672C\u8D9F\u5DF2\u7ED3\u675F":x?"\u6062\u590D\u540E\u53D6\u51FA":"\u7A7A\u624B [E] \u53D6\u51FA",!x);for(let _ of l)_.need?v(`\u{1F37D} ${_.seatLabel||_.id} \u7B49\u70ED\u9910`,_.need.label||"\u70ED\u822A\u7A7A\u9910",p==="open"):_.served===!0&&v(`\u2705 ${_.seatLabel||_.id}`,"\u70ED\u9910\u5DF2\u9001\u8FBE")}for(let p of t){let x=p.held?d.get(p.held):null,M=x?u&&/^meal_[12]$/.test(x.id)?`${x.heated?"\u{1F525} ":"\u{1F9CA} "}${x.name}`:x.name:p.held?String(p.held):null,_=p.id===s?`${p.name} (\u4F60)`:p.name,y=p.piloting?"\u2708\uFE0F \u9A7E\u9A76\u4E2D":M?`\u624B\u6301: ${M}`:"\u7A7A\u624B";v(`\u{1F9D1}\u200D\u2708\uFE0F ${_}`,y,!1)}}_renderCloudFlightDebrief(e,t){let n=this.el.receiptBox;if(!n)return;n.textContent="";let s=document.createElement("h2");if(!e||!e.outcome){s.textContent="\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u7B49\u5F85\u6743\u5A01\u7ED3\u679C",n.appendChild(s);let r=document.createElement("div");r.className="receipt-row";let o=document.createElement("span");o.textContent="\u5C1A\u672A\u6536\u5230\u670D\u52A1\u7AEF\u5B8C\u6574\u7ED3\u7B97\u6570\u636E\uFF08\u4E0D\u9ED8\u8BA4\u5224\u5B9A\u6210\u529F\uFF09",r.appendChild(o),n.appendChild(r)}else{s.textContent=`\u77ED\u9014\u822A\u73ED\u7ED3\u7B97 \xB7 \u8BC4\u7EA7 ${e.grade||"--"}`,n.appendChild(s);let r=(x,M,_="")=>{let y=document.createElement("div");y.className=_==="total"?"receipt-row total":"receipt-row";let T=document.createElement("span");T.textContent=x;let E=document.createElement("span");E.textContent=M,(_==="pos"||_==="neg")&&(E.className=_),y.append(T,E),n.appendChild(y)},o={runway:"\u5B89\u5168\u505C\u7A33",overrun:"\u51B2\u51FA\u8DD1\u9053",crash:"\u5760\u673A\u8FEB\u964D",water:"\u6D77\u4E0A\u8FEB\u964D",timeout:"\u8D85\u51FA\u6709\u6548\u98DE\u884C\u65F6\u9650",missed_approach:"\u8D85\u8FC7\u590D\u98DE\u6B21\u6570\u4E0A\u9650"},a=e.outcome==="runway",c=Number.isFinite(e.elapsedSec)||Number.isFinite(t?.elapsedSec)?Math.max(0,Math.round(e.elapsedSec??t.elapsedSec)):null,h=c!==null?`${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}`:"--",u=typeof e.bellyLanding=="boolean"?e.bellyLanding?"\u672A\u653E\uFF08\u673A\u8179\u8FEB\u964D\uFF09":"\u6B63\u5E38\u653E\u4E0B":"--",d=typeof e.bellyLanding=="boolean"?e.bellyLanding?"neg":"pos":"",f=Number.isFinite(e.servedCount)?e.servedCount:Number.isFinite(t?.servedCount)?t.servedCount:null,m=Number.isFinite(e.targetServeCount)?e.targetServeCount:Number.isFinite(t?.targetServeCount)?t.targetServeCount:null,v=f!==null&&m!==null?`${f} / ${m}`:"--",p=Number.isFinite(e.hull)?Math.round(e.hull):Number.isFinite(t?.hull)?Math.round(t.hull):null;r("\u7740\u9646\u7ED3\u679C",o[e.outcome]||String(e.outcome),a?"pos":"neg"),r("\u8D77\u843D\u67B6\u72B6\u6001",u,d),e.serviceEnabled===!0&&t?.serviceEnabled===!0&&r("\u70ED\u9910\u534F\u4F5C\u5B8C\u6210",v,f>=m?"pos":""),e.maintenanceEnabled===!0&&t?.maintenanceEnabled===!0&&r("\u5DE5\u5177\u7EF4\u4FEE\u5B8C\u6210",`${e.hazardsFixed} / ${e.plannedHazards}`,e.hazardsFixed===e.plannedHazards?"pos":""),Number.isFinite(e.runwayPosM)&&r("\u505C\u7A33\u4F4D\u7F6E",`${Math.round(e.runwayPosM)} m`),r("\u5269\u4F59\u8239\u4F53\u8010\u4E45",p!==null?`${p}%`:"--"),r("\u672C\u8D9F\u6709\u6548\u7528\u65F6",h,"total")}this.el.continueBtn&&(this.isOnline?this.isHost?(this.el.continueBtn.disabled=!1,this.el.continueBtn.textContent="\u{1F504} \u518D\u6765\u4E00\u8D9F (\u8FD4\u56DE\u767B\u673A)"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u23F3 \u7B49\u5F85\u623F\u4E3B\u518D\u5F00\u4E00\u8D9F"):(this.el.continueBtn.disabled=!0,this.el.continueBtn.textContent="\u26A0 \u5DF2\u65AD\u5F00\u8FDE\u63A5\uFF08\u8BF7\u5148\u91CD\u8FDE\uFF09"))}_updateCloudTraining(e,t,n){let s=e.players||[],r=e.items||[],o=s.find(c=>c.id===t),a=s.filter(c=>c.connected!==!1);this.el.trRoom&&(this.el.trRoom.textContent=this.roomCode||"--"),this.el.trOnline&&(this.el.trOnline.textContent=`${a.length} \u4EBA`,this.el.trOnline.className=a.length>=2?"ok":"warn"),this.el.trTransfers&&(this.el.trTransfers.textContent=String(e.transfers||0)),this.el.quotaText&&(this.el.quotaText.textContent=this.roomCode?`\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 \u623F\u95F4 ${this.roomCode}`:"\u4E91\u7AEF\u8054\u673A\u8BAD\u7EC3 \xB7 V1 \u591A\u4EBA\u673A\u8231");let l=o?.held?r.find(c=>c.id===o.held):null;this.el.heldItem&&(this.isOnline?l?this.el.heldItem.textContent=`${l.name}  \xB7  [Q / \u53F3\u952E] \u653E\u4E0B  \xB7  \u9762\u5411\u7A7A\u624B\u961F\u53CB\u6309 [G] \u9012\u4EA4`:this.el.heldItem.textContent="\u53CC\u624B\u7A7A\u7A7A\uFF08\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\u6309 [E] \u62FF\u53D6\uFF09":this.el.heldItem.textContent="\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF08\u79BB\u7EBF\u72B6\u6001\u4E0B\u65E0\u6CD5\u62FF\u53D6\u6216\u9012\u4EA4\uFF09"),this.el.throwBar?.classList.add("hidden"),this.el.briefingOverlay?.classList.add("hidden"),this.el.debriefOverlay?.classList.add("hidden"),this.el.prompt&&(this.isOnline&&n&&n.label?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner&&(this.isOnline?this.el.warningBanner.classList.add("hidden"):(this.el.warningBanner.textContent=`\u26A0 \u4E91\u7AEF\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1A${this.netStatusLabel||"\u8FDE\u63A5\u4E2D\u65AD"}\uFF08\u64CD\u4F5C\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u6216\u91CD\u8FDE\uFF09`,this.el.warningBanner.classList.remove("hidden"))),this._renderTrainingSidePanel(a,r,t)}_renderTrainingSidePanel(e,t,n){let s=this.el.taskList;if(!s)return;let r=new Map;for(let c of t)r.set(c.id,c.name);let o=[this.isOnline?"1":"0",String(n??"")];for(let c of e){let h=c.held?r.get(c.held)||String(c.held):"";o.push(`${c.id}:${c.name}:${c.held||""}:${h}`)}let a=o.join("|");if(a===this.lastTrainingPanelKey)return;this.lastTrainingPanelKey=a,s.textContent="";let l=(c,h,u=!1)=>{let d=document.createElement("div");d.className=u?"task-item urgent":"task-item";let f=document.createElement("span");f.textContent=c;let m=document.createElement("strong");m.textContent=h,d.append(f,m),s.appendChild(d)};for(let c of e){let h=c.held?r.get(c.held)||String(c.held):null,u=c.id===n?`${c.name} (\u4F60)`:c.name;l(`\u{1F9D1}\u200D\u2708\uFE0F ${u}`,h?`\u624B\u6301: ${h}`:"\u7A7A\u624B",!1)}e.length===0&&l("\u7B49\u5F85\u673A\u7EC4\u52A0\u5165\u2026","0 \u4EBA",!this.isOnline),l("\u62FF\u53D6\u8DDD\u79BB/\u671D\u5411","\u22641.85m \u4E14\u6B63\u5BF9",!1),l("\u9012\u4EA4\u8DDD\u79BB/\u671D\u5411","\u22641.70m \u4E14\u961F\u53CB\u7A7A\u624B",!1)}_updateLocal(e,t,n,s){let r=e.flight,o=e.players.find(h=>h.id===t);this.el.quotaText&&(this.el.quotaText.textContent=`Day ${e.day} \xB7 \u7B2C ${Math.max(1,e.cycleFlight)}/3 \u8D9F \xB7 \u8D44\u91D1 $${e.bankCash} / \u914D\u989D $${e.quota}`),this.el.speed&&(this.el.speed.textContent=`${Math.round(r.speedKmh)} km/h`),this.el.alt&&(this.el.alt.textContent=`${Math.round(r.altitudeM)} m`),this.el.dist&&(this.el.dist.textContent=`${r.distanceRemainingKm.toFixed(1)} km`),this.el.hull&&(this.el.hull.textContent=`${Math.round(r.hull)}%`,this.el.hull.className=r.hull<45?"danger":r.hull<75?"warn":"ok"),this.el.fuel&&(this.el.fuel.textContent=`${Math.round(r.fuel)}%`,this.el.fuel.className=r.fuel<20?"danger":r.fuel<45?"warn":""),this.el.ap&&(this.el.ap.textContent=r.autopilot?"ON":"OFF",this.el.ap.className=r.autopilot?"ok":"warn"),this.el.gear&&(this.el.gear.textContent=r.gearDown?"\u653E\u4E0B":"\u6536\u8D77",this.el.gear.className=r.gearDown?"warn":"ok");let a=o?.held?e.items.find(h=>h.id===o.held):null;if(this.el.heldItem&&(this.el.heldItem.textContent=a?`${a.name}  \xB7  [Q / \u53F3\u952E\u77ED\u6309] \u653E\u4E0B  \xB7  [\u53F3\u952E\u957F\u6309] \u629B\u51FA`:"\u53CC\u624B\u7A7A\u7A7A\uFF08\u6309 [E] \u62FE\u53D6 \xB7 \u6309 [R] \u6247\u5DF4\u638C\uFF09"),this.el.throwBar&&this.el.throwFill&&(s>.02?(this.el.throwBar.classList.remove("hidden"),this.el.throwFill.style.width=`${Math.round(s*100)}%`):this.el.throwBar.classList.add("hidden")),this.el.prompt&&(n&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.prompt.textContent=n.label,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")),this.el.warningBanner){let h=[];if(e.phase==="rollout"){let u=r.runwayPosM>=r.brakeZoneStartM&&r.runwayPosM<=r.brakeZoneEndM,d=Math.max(0,Math.round(r.runwayLengthM-r.runwayPosM));h.push(`\u{1F6D1} \u8DD1\u9053\u5239\u8F66\uFF01\u6309\u4F4F [Ctrl / Space] | ${u?"\u2705 \u5DF2\u8FDB\u5165\u7EFF\u8272\u505C\u673A\u533A":"\u51B2\u5411\u7EFF\u533A"} | \u8DDD\u5C3D\u5934\u62A4\u680F ${d}m | \u901F\u5EA6 ${Math.round(r.speedKmh)} km/h`)}else e.phase==="approach"&&h.push(`\u{1F6EC} \u8FDB\u8FD1\u964D\u843D | \u8D77\u843D\u67B6:${r.gearDown?"\u2705\u5DF2\u653E":"\u274C\u5FEB\u6309L\u653E\u4E0B!"} | \u895F\u7FFC:${r.flapsDown?"\u2705\u5DF2\u653E":"\u274C\u6309F\u5C55\u5F00"} | \u9AD8\u5EA6 ${Math.round(r.altitudeM)}m | \u504F\u822A ${r.headingOffsetKm.toFixed(1)}km`);r.warning&&h.push(`\u26A0 ${r.warning}`),r.doorOpen&&(e.phase==="takeoff"||e.phase==="cruise"||e.phase==="approach")&&h.push("\u540E\u8231\u95E8\u655E\u5F00\uFF01"),r.roofHatchOpen&&!r.roofHatchTorn&&r.altitudeM>60&&r.speedKmh>270&&h.push(`\u673A\u9876\u8231\u76D6\u5373\u5C06\u88AB\u5439\u98DE (${(3-r.roofHatchOpenSec).toFixed(1)}s)`),r.skyHazard&&h.push(`${r.skyHazard.kind==="BIRDS"?"BIRDS AHEAD":"\u70ED\u6C14\u7403\u78B0\u649E\u9884\u8B66"} ${r.skyHazard.timer.toFixed(1)}s`),h.length>0&&e.phase!=="briefing"&&e.phase!=="debrief"?(this.el.warningBanner.textContent=h.join("  |  "),this.el.warningBanner.classList.remove("hidden")):this.el.warningBanner.classList.add("hidden")}this._renderTasks(e);let l=e.phase==="briefing",c=e.phase==="debrief";this.el.briefingOverlay?.classList.toggle("hidden",!l),this.el.debriefOverlay?.classList.toggle("hidden",!c),l&&this._renderRouteBoard(e),c&&this.lastPhase!=="debrief"&&r.report&&this._renderDebriefReceipt(r.report),this.lastPhase=e.phase}_renderTasks(e){let t=this.el.taskList;if(!t)return;t.textContent="";let n=(s,r,o=!1)=>{let a=document.createElement("div");a.className=o?"task-item urgent":"task-item";let l=document.createElement("span");l.textContent=s;let c=document.createElement("strong");c.textContent=r,a.append(l,c),t.appendChild(a)};e.phase==="boarding"&&(n(e.flight.doorOpen?"\u{1F6AA} \u5173\u95ED\u540E\u767B\u673A\u95E8":"\u2705 \u767B\u673A\u95E8\u5DF2\u9501","\u5FC5\u5907",e.flight.doorOpen),n("\u2708\uFE0F \u8FDB\u9A7E\u9A76\u8231 Shift \u52A0\u901F","220km/h S\u62AC\u8F6E",!1));for(let s of e.hazards||[])n(`\u{1F525} ${s.label}`,s.zone==="roof"?"\u4E0A\u673A\u9876!":s.toolLabel,!0);e.microwave?.state==="ready"&&n("\u{1F371} \u5FAE\u6CE2\u7089\u70ED\u9910\u51FA\u7089","\u5FEB\u53D6\u51FA\u9632\u8D77\u706B!",!0);for(let s of e.passengers||[])s.lost||(s.stolenCash>0?n(`\u{1F4B0} ${s.seatLabel} \u5077\u94B1 $${s.stolenCash}`,"\u6309 R \u6247\u5DF4\u638C",!0):s.need?n(`${s.need.icon} ${s.seatLabel} ${s.need.label}`,`${Math.ceil(s.need.timer)}s`,s.need.timer<12):!s.buckled&&!s.taped&&e.flight.turbulence>.25&&n(`\u{1F513} ${s.seatLabel} \u6CA1\u7CFB\u5B89\u5168\u5E26`,"\u5FEB\u6263\u7D27",!0));t.children.length===0&&n("\u2728 \u5BA2\u8231\u6682\u65F6\u592A\u5E73","\u76EF\u7D27\u822A\u7EBF",!1)}_renderRouteBoard(e){if(!this.el.routeGrid||!this.el.briefingSub)return;let t=`${e.day}_${e.cycleFlight}_${e.currentAirport}`;if(this.lastRouteKey!==t){this.lastRouteKey=t,this.el.briefingSub.textContent=`\u5F53\u524D\u505C\u9760\uFF1A${e.currentAirport}  |  \u672C\u5468\u671F\u914D\u989D\uFF1A$${e.bankCash} / $${e.quota}\uFF08\u5269\u4F59 ${3-e.cycleFlight} \u8D9F\uFF09`,this.el.routeGrid.textContent="";for(let n of e.routeChoices||[]){let s=document.createElement("div");s.className="route-card";let r=document.createElement("h3");r.textContent=n.name;let o=document.createElement("div");o.className="mult",o.textContent=`\u7968\u4EF7\u500D\u7387 x${n.baseMultiplier.toFixed(2)}`;let a=document.createElement("div");a.className="danger-row",a.textContent=`\u5371\u9669\u7B49\u7EA7\uFF1A${"\u2620\uFE0F".repeat(n.danger)}  \xB7  ${n.weatherLabel}`;let l=document.createElement("div");l.className="meta",l.textContent=`\u822A\u7A0B ${n.distanceKm} km \xB7 \u4E58\u5BA2 ${n.passengers} \u4EBA \xB7 \u9884\u4ED8\u8D27\u8FD0 +$${n.upfrontFreight} \xB7 ${n.runwayNote}`;let c=document.createElement("button");c.className="primary-btn",c.type="button",c.textContent="\u7B7E\u6D3E\u8D77\u98DE \u2197",c.addEventListener("click",()=>{let h=!!this.el.aiToggle?.checked;this.cb.onSelectRoute?.(n.id,h)}),s.append(r,o,a,l,c),this.el.routeGrid.appendChild(s)}}}_renderDebriefReceipt(e){let t=this.el.receiptBox;if(!t)return;t.textContent="";let n=document.createElement("h2");n.textContent=`TRASH JETS \u7ED3\u7B97\u5C0F\u7968 \xB7 ${e.grade}`,t.appendChild(n);let s=(r,o,a="")=>{let l=document.createElement("div");l.className=a==="total"?"receipt-row total":"receipt-row";let c=document.createElement("span");c.textContent=r;let h=document.createElement("span");h.textContent=o,(a==="pos"||a==="neg")&&(h.className=a),l.append(c,h),t.appendChild(l)};s("\u9884\u4ED8\u8D27\u8FD0 (\u5760\u673A\u4E0D\u9000!)",`+$${e.upfrontFreight}`,"pos"),s("\u9001\u8FBE\u8D27\u8FD0\u5C3E\u6B3E",`+$${e.deliveryFreightPaid}`,"pos"),s("\u4E58\u5BA2\u7968\u4EF7\u6536\u5165",`+$${e.faresEarned}`,"pos"),s("\u5BA2\u8231\u670D\u52A1\u4E0E\u7EF4\u4FEE\u5C0F\u8D39",`+$${e.serviceEarned}`,"pos"),s("\u7740\u9646\u8BC4\u7EA7\u5956\u91D1",`+$${e.landingBonus}`,"pos"),s(`\u8239\u4F53\u7EF4\u4FEE (${e.hullDamagePct}% \u635F\u4F24)`,`-$${e.repairCost}`,"neg"),s("\u71C3\u6CB9\u8865\u7ED9\u8D39",`-$${e.fuelCost}`,"neg"),e.fines>0&&s("\u504F\u822A\u7A7A\u7BA1\u7F5A\u6B3E",`-$${e.fines}`,"neg"),e.lawsuits>0&&s(`\u4E58\u5BA2\u5438\u51FA\u8BC9\u8BBC\u8D39 (${e.lostPassengers}\u4EBA)`,`-$${e.lawsuits}`,"neg"),e.netSteal>0&&s("\u9B3C\u795F\u4E58\u5BA2\u672A\u8FFD\u56DE\u5931\u7A83",`-$${e.netSteal}`,"neg"),e.wreckFee>0&&s("\u5760\u673A\u6B8B\u9AB8\u4E0E\u8D54\u507F\u8D39",`-$${e.wreckFee}`,"neg"),e.waterRescue>0&&s("\u6D77\u4E0A\u8FEB\u964D\u6551\u63F4\u8D39",`-$${e.waterRescue}`,"neg"),s("\u672C\u8D9F\u51C0\u6536\u76CA",`${e.netFlightProfit>=0?"+":"-"}$${Math.abs(e.netFlightProfit)}`,"total"),s(`\u516C\u53F8\u8D26\u6237 / \u5468\u671F\u914D\u989D (${e.cycleFlight}/${e.flightsPerCycle})`,`$${e.bankCash} / $${e.quota}`,"total"),this.el.continueBtn&&(e.cycleEnded?this.el.continueBtn.textContent=e.quotaMet?"\u{1F389} \u8FBE\u6210\u914D\u989D\uFF01\u664B\u7EA7\u4E0B\u4E00\u5468\u671F \u2197":"\u{1F4B8} \u672A\u8FBE\u914D\u989D\u7834\u4EA7\uFF01\u91CD\u56DE Day 1 \u21BB":this.el.continueBtn.textContent="\u524D\u5F80\u4E0B\u4E00\u8D9F\u822A\u7EBF\u7B7E\u6D3E \u2197")}};function Ds(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s);return r<=t&&(r<.2||(-Math.sin(i.yaw)*n-Math.cos(i.yaw)*s)/r>=.25)}function Ml(i,e,t=[]){let n=[i.x,1.56,i.z],s=[e.x-i.x,e.y-1.56,e.z-i.z];for(let r of t){let o=[[r.x-r.width/2,r.x+r.width/2],[0,r.height??(r.z<-6?1.15:1.1)],[r.z-r.depth/2,r.z+r.depth/2]],a=0,l=1;for(let c=0;c<3;c++)if(Math.abs(s[c])<1e-9)(n[c]<o[c][0]||n[c]>o[c][1])&&(l=-1);else{let h=o[c].map(u=>(u-n[c])/s[c]).sort((u,d)=>u-d);a=Math.max(a,h[0]),l=Math.min(l,h[1])}if(a<=l&&l>.02&&a<.98)return!1}return!0}function mh(i,e){let t=i?.players.find(a=>a.id===e);if(!t?.held||t.piloting||i.phase==="debrief")return null;let n=i.players.filter(a=>a.id!==e&&a.connected&&!a.held&&!a.piloting&&Ds(t,a,1.7)).sort((a,l)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(l.x-t.x,l.z-t.z))[0];if(!n)return null;let s=i.items?.find(a=>a.id===t.held)||null;if(i.protocol===3&&i.capabilities?.meals===!0&&i.flight?.serviceEnabled===!0&&s&&(a=>/^meal_\d+$/.test(a||""))(s.id)){let a=s.heated?"\u{1F525} ":"\u{1F9CA} ";return{type:"give",target:n.id,label:`\u6309 [G] \u9012\u4EA4 ${a}${s.name} \u7ED9 ${n.name}`}}return{type:"give",target:n.id,label:`\u6309 [G] \u9012\u7ED9 ${n.name}`}}function Rf(i,e,t,n){let s=i?.players.find(f=>f.id===e),r=i?.flight;if(!s||!t||i.phase==="debrief")return null;let o=f=>i.capabilities.actions.includes(f);if(s.piloting){let f=n?.getCenterAimedCockpitButton(i,e);return f&&o(f.type)?f:i.phase==="boarding"&&r.speedKmh<1||i.phase==="cruise"&&r.autopilot?{type:"leave_cockpit",label:"\u6309 [E] \u79BB\u5F00\u9A7E\u9A76\u5E2D"}:{type:"hint",label:"Shift \u52A0\u6CB9\u95E8 \xB7 W \u538B\u4F4E / S \u62C9\u8D77 \xB7 P \u81EA\u52A8\u9A7E\u9A76 \xB7 L \u8D77\u843D\u67B6"}}let a=[],l=i.protocol===3&&i.capabilities.meals===!0&&r.serviceEnabled===!0,c=f=>/^meal_[12]$/.test(f||""),h=s.held&&i.items.find(f=>f.id===s.held)||null;if(i.protocol===4&&i.capabilities.maintenance===!0&&!r.paused&&["cruise","approach"].includes(i.phase)&&o("repair_hazard"))for(let f of i.hazards||[])Ds(s,f,f.reach)&&Ml(s,f,t.colliders)&&a.push({...f,type:"repair_hazard",hazardId:f.id,radius:.35});if(l&&!r.paused){let f=t.stations.microwave;if(f&&o("microwave")&&Ds(s,f,f.reach)&&Ml(s,f,t.colliders)&&a.push({...f,type:"microwave",radius:.28}),i.service?.window==="open"&&s.held)for(let m of i.passengers)!m.served&&o("serve_passenger")&&Ds(s,m,m.reach)&&Ml(s,m,t.colliders)&&a.push({...m,type:"serve_passenger",targetId:m.id,radius:.3})}for(let[f,m]of[["pilotSeat","enter_cockpit"],["cabinDoor","toggle_door"]]){let v=t.stations[f];!v||!o(m)||m==="enter_cockpit"&&(s.held||r.pilotId!==null)||m==="toggle_door"&&i.phase!=="boarding"||Ds(s,v,v.reach)&&Ml(s,v,t.colliders)&&a.push({...v,type:m,radius:.3})}if(!s.held)for(let f of i.items)f.owner===null&&(!l||f.location==="world")&&Ds(s,f,1.85)&&a.push({...f,y:f.y+.08,type:"grab",item:f.id,radius:.21});let u=Gr({x:s.x,y:1.56,z:s.z},Hr(s.yaw,s.pitch),a,{maxReach:2.65,maxAngleRad:.24});if(!u)return mh(i,e);if(u.type==="repair_hazard")return{type:"repair_hazard",hazardId:u.hazardId,label:h?.id==="wrench"?"\u6309 [E] \u7528\u6273\u624B\u4FEE\u590D\u5BA2\u8231\u6F0F\u6C34":"\u5BA2\u8231\u6F0F\u6C34 \xB7 \u5148\u62FF\u7EF4\u4FEE\u6273\u624B\uFF0C\u518D\u6309 [E]"};if(u.type==="microwave"){let f=i.microwave||{state:"idle",remainingSec:0},m=i.service?.window||"preflight",v=!!(h&&c(h.id)),p="\u6309 [E] \u5C06\u51B7\u9910\u653E\u5165\u5FAE\u6CE2\u7089";if(f.state==="ready")p=s.held?"\u9700\u7A7A\u624B\u6309 [E] \u53D6\u51FA\u70ED\u9910\uFF08\u5148\u6309 Q \u653E\u4E0B\uFF09":"\u6309 [E] \u53D6\u51FA\u70ED\u9910";else if(f.state==="cooking"){let x=Number.isFinite(f.remainingSec)?Math.max(0,Math.ceil(f.remainingSec)):null;p=x!==null?`\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D\uFF08\u670D\u52A1\u5668\u5269\u4F59 ${x}s\uFF09`:"\u5FAE\u6CE2\u7089\u52A0\u70ED\u4E2D"}else m==="preflight"?p="\u914D\u9910\u5FAE\u6CE2\u7089\uFF08\u5DE1\u822A\u540E\u5F00\u653E\u52A0\u70ED\uFF09":m==="closed"?p="\u914D\u9910\u7A97\u53E3\u5DF2\u7ED3\u675F\uFF08\u51C6\u5907\u964D\u843D\uFF09":v&&!h.heated?p="\u6309 [E] \u653E\u5165\u5FAE\u6CE2\u7089\u52A0\u70ED\uFF0810s\uFF09":v&&h.heated?p="\u70ED\u9910\u5DF2\u5C31\u7EEA\uFF0C\u8BF7\u9001\u7ED9\u7B49\u5F85\u70ED\u9910\u7684\u4E58\u5BA2":p="\u9700\u624B\u6301\u51B7\u9910\u6309 [E] \u52A0\u70ED";return{type:"microwave",label:p}}if(u.type==="serve_passenger"){let f=!!(h&&c(h.id)),m=h?.heated?`\u6309 [E] \u9001\u70ED\u9910\u7ED9 ${u.seatLabel}`:f?`${u.seatLabel} \u9700\u8981\u70ED\u9910\uFF08\u8BF7\u5148\u52A0\u70ED\uFF09`:`${u.seatLabel} \u9700\u8981\u70ED\u822A\u7A7A\u9910`;return{type:"serve_passenger",targetId:u.targetId,label:m}}if(u.type==="grab"){let f=l&&c(u.item)?u.heated?"\u{1F525} ":"\u{1F9CA} ":"";return{type:"grab",item:u.item,label:`\u6309 [E] \u62FF\u8D77 ${f}${u.name}`}}let d=u.type==="grab"?`\u6309 [E] \u62FF\u8D77 ${u.name}`:u.type==="enter_cockpit"?"\u6309 [E] \u8FDB\u5165\u9A7E\u9A76\u5E2D":`\u6309 [E] ${r.doorOpen?"\u5173\u95ED":"\u6253\u5F00"}\u540E\u767B\u673A\u95E8`;return{type:u.type,...u.type==="grab"?{item:u.item}:{},label:d}}var Cf={assets:"\u6B63\u5728\u52A0\u8F7D 3D \u8D44\u6E90\u2026",config:"\u6B63\u5728\u51C6\u5907\u673A\u8231\u914D\u7F6E\u2026",ticket:"\u6B63\u5728\u9A8C\u8BC1\u767B\u673A\u8D44\u683C\u2026",socket:"\u6B63\u5728\u5EFA\u7ACB\u8054\u673A\u8FDE\u63A5\u2026",handshake:"\u6B63\u5728\u540C\u6B65\u540C\u8231\u673A\u7EC4\u2026",scene:"\u6B63\u5728\u5E03\u7F6E 3D \u673A\u8231\u2026",frame:"\u6B63\u5728\u7ED8\u5236\u7B2C\u4E00\u5E27\u2026",ready:"\u673A\u8231\u5DF2\u51C6\u5907\u597D\uFF0C\u53EF\u4EE5\u8FDB\u5165\u3002",failed:"\u51C6\u5907\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8FD4\u56DE\u673A\u7EC4\u5BA4\u3002"};function Vi(i){let e=document.getElementById("cloud-startup");!e||!Cf[i]||["ready","failed"].includes(e.dataset.stage)||(e.dataset.stage=i,e.textContent=Cf[i],performance.mark(`cabin:startup:${i}`),window.dispatchEvent(new CustomEvent("cabin:startup",{detail:{stage:i,at:Math.round(performance.now())}})))}function gh(i){Vi("failed");let e=document.getElementById("cloud-enter");e&&(e.disabled=!0);let t=document.getElementById("cloud-error-message");t&&(t.textContent=i),document.getElementById("cloud-entry")?.classList.add("hidden"),document.getElementById("cloud-error")?.classList.remove("hidden")}async function _y(){let i=document.getElementById("cabin-config"),e=!!i,t=e?JSON.parse(i.textContent):null;e&&Vi("config");let n=e&&[2,3,4].includes(t.protocol),s=e?n?"cloud-flight":"cloud-training":"local",r=await Ch();e&&Al(r,t.layout);let o=document.getElementById("scene");o.tabIndex=0;let a=new xl,l=e?new Qr(t,r):new Kr(r,"\u673A\u957F \xB7 \u4F60"),c=null,h=null,u=t?.self??1,d=!e,f=!e,m=!0,v=!0,p=performance.now(),x=0,M=p,_=0,y=0,T="",E=document.getElementById("cloud-entry"),g=document.getElementById("cloud-enter"),b=document.getElementById("cloud-error"),C=document.getElementById("cloud-error-message"),A=new vl({onSelectRoute:(z,ie)=>{a.unlock(),X({type:"start_route",routeId:z,aiCrewEnabled:ie})},onRestartFlight:()=>X({type:"restart_flight"}),onContinueDebrief:()=>X({type:"continue_debrief"}),onMuteToggle:z=>a.setMuted(z)});A.setMode(s,{roomCode:t?.code,isHost:t?.hostId===u,layout:t?.layout});let L=()=>n?l.canSendInput()?Rf(l.getRenderState(0,P),u,l.layout,c):null:l.getInteractionHint(P),B=()=>{let z=L();z&&z.type!=="hint"&&(!n||z.type!=="give")?X(z):e&&A.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u7269\u54C1\uFF0C\u518D\u6309 E\uFF1B\u9012\u4EA4\u65F6\u8BF7\u9762\u5411\u7A7A\u624B\u961F\u53CB")},P=new gl(o,{onUserGesture:()=>a.unlock(),onInteract:B,onPrimaryUse:()=>{let z=h?.players.find(se=>se.id===u),ie=h?.items.find(se=>se.id===z?.held);!e&&["cork_blaster","megaphone"].includes(ie?.kind)?X({type:"use_tool"}):B()},onGive:()=>{let z=n?mh(l.getRenderState(0,P),u):L();z?.type==="give"?X(z):A.showToast("\u9760\u8FD1\u5E76\u9762\u5411\u4E00\u540D\u7A7A\u624B\u961F\u53CB\uFF0C\u518D\u6309 G")},onDrop:()=>X({type:"drop"}),onSlap:()=>{e||(c?.triggerSlapAnim(),X({type:"slap"}))},onThrow:z=>{e||X({type:"throw",charge:z})},onAutopilot:()=>{(!e||n)&&X({type:"toggle_autopilot"})},onGear:()=>{(!e||n)&&X({type:"toggle_gear"})},onFlapsOrHatch:()=>{if(e)return;let z=h?.players.find(ie=>ie.id===u);X({type:z?.piloting?"toggle_flaps":"close_roof_hatch"})},onBroadcast:()=>{e||X({type:"pa_announce"})},onToggleHelp:()=>A.toggleHelp()});P.setMode(s);let U=()=>P.setEnabled(d&&f&&h&&!["briefing","debrief"].includes(h.phase));function H(){if(e&&!l.canSendInput())return;let z=h?.players.find(Be=>Be.id===u),ie=P.sampleInput(!!z?.piloting);(!P.enabled||document.hidden)&&(P.resetAxes(),Object.assign(ie,{forward:0,strafe:0,pilotThrottle:0,pilotPitch:0,pilotRoll:0,pilotBrake:!1}));let se=l.sendInput(ie);e&&!se&&P.seq--}function X(z){if(!d||!f)return;e&&H();let ie=l.sendAction(z);e&&!ie&&A.showToast("\u6682\u65F6\u65E0\u6CD5\u64CD\u4F5C\uFF0C\u8BF7\u7B49\u5F85\u540C\u6B65\u6216\u91CD\u65B0\u8FDE\u63A5"),e||c?.triggerUseAnim()}l.onStatus(z=>{e&&z.startupStage&&Vi(z.startupStage),d=!!z.connected,A.setNetStatus(z),U(),e&&!d&&(g&&(g.disabled=!0),f&&C&&(C.textContent=z.label,b?.classList.remove("hidden"),document.getElementById("cloud-retry")?.classList.toggle("hidden",!!z.terminal)))}),l.onResult(z=>{A.showActionResult(z),e&&z.ok&&(c?.triggerUseAnim(),["toggle_gear","toggle_autopilot"].includes(z.actionType)&&c?.pressCockpitButtonVisual(z.actionType),(!n||["grab","give","drop"].includes(z.actionType))&&a.play("pickup"))}),l.onState(z=>{e&&P.setActionPermissions(z.capabilities?.actions||["grab","drop","give"]);let ie=h;if(n&&ie&&(z.runId!==ie.runId||z.players.find(se=>se.id===u)?.piloting!==ie.players.find(se=>se.id===u)?.piloting)){P.resetAxes();let se=z.players.find(Be=>Be.id===u);P.yaw=se?.yaw??0,P.pitch=se?.pitch??-.04}h=z,U(),n&&(A.update(z,u,L(),0),A.updateMinimap(z,u),A.updateRouteProgress(z));for(let se of z.events||[])c?.handleEvents([se]),se.sound&&a.play(se.sound),se.toast&&A.showToast(se.toast)}),document.getElementById("cloud-retry")?.addEventListener("click",()=>location.reload()),g?.addEventListener("click",()=>{!d||!c||(f=!0,E.classList.add("hidden"),a.unlock(),U(),o.focus(),o.requestPointerLock?.()?.catch?.(()=>{}))}),window.addEventListener("pagehide",()=>{m=!1,l.disconnect(),P.dispose(),A.dispose(),a.dispose?.()},{once:!0}),window.addEventListener("pageshow",z=>{z.persisted&&location.reload()});let k;try{k=await l.connect()}catch(z){throw C&&(C.textContent=z.message),E?.classList.add("hidden"),b?.classList.remove("hidden"),z}u=k.selfId;let ee=h?.players.find(z=>z.id===u);e&&(Al(r,k.layout),P.seq=ee?.ack??0,P.yaw=ee?.yaw??0,P.pitch=ee?.pitch??-.05),e&&(Vi("scene"),await new Promise(z=>setTimeout(z,0)));try{c=new ml(o,r),e&&c.setCockpitButtonWhitelist(n?["toggle_gear","toggle_autopilot"]:[])}catch(z){throw l.disconnect(),z}e&&Vi("frame"),U();function Y(z){if(!m)return;_++,z-M>=1e3&&(y=Math.round(_*1e3/(z-M)),_=0,M=z);let ie=Math.min(.05,(z-p)/1e3);if(p=z,h){x+=ie,x>=.05&&(x%=.05,H());let se=e?l.getRenderState(ie,P):h,Be=se.players.find(Re=>Re.id===u);a.updateAmbience({throttle:se.flight.throttle,turbulence:se.flight.turbulence,onRoof:Be?.zone==="roof",doorOpen:se.flight.doorOpen,airborne:["cruise","approach"].includes(se.phase)});let K=e?0:P.getThrowCharge(),pe=L();A.update(se,u,pe,K);let be=se.players.filter(Re=>Re.connected).length,Fe=document.getElementById("cloud-summary"),ue=`${be} / 6 \u4EBA\u5728\u7EBF \xB7 ${se.transfers} \u6B21\u6210\u529F\u9012\u4EA4 \xB7 ${y||"\u2014"} FPS`;Fe&&ue!==T&&(Fe.textContent=ue,T=ue);try{c.render(se,u,K,ie,pe?.type==="grab"?pe.item:null)}catch(Re){if(!v||!e)throw Re;m=!1,l.disconnect(),gh("3D \u753B\u9762\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u66F4\u6362\u652F\u6301 WebGL \u7684\u6D4F\u89C8\u5668\u3002");return}v&&(v=!1,e&&d&&(Vi("ready"),g&&(g.disabled=!1,g.textContent="\u8FDB\u5165 3D \u673A\u8231")))}requestAnimationFrame(Y)}requestAnimationFrame(Y)}_y().catch(i=>{console.error("\u673A\u8231\u542F\u52A8\u5931\u8D25:",i.message);let e=document.getElementById("net-status");e&&(e.textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${i.message}`),gh(i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
