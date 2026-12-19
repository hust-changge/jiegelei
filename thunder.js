;(function(module){
// 战斗、选境与妖谱共用同一份名册。前五位是小妖，其后为两名精英与一名妖王。
const ThunderRealms = (() => {
  const realms=[
    {
      name:'万妖谷',color:'#91f0c2',terrain:'引雷竹',command:'斩牛',
      rule:'竹节亮起时，引主雷劈中它，震伤周围群妖。',
      intent:'横移借雷反击，半血后跑出震地红圈。',
      basic:'横移避开冲撞，在金环内借雷反击。',
      roster:['imp','fox','lantern','badger','drummer','boar','umbrella','bull'],
      hardHP:3350
    },{
      name:'寒镜湖',color:'#9fe4ff',terrain:'碎冰潮',command:'伏蛟',
      rule:'冰层沿红色长带碎裂，及时横穿，让追兵落水。',
      intent:'躲开冰带，在青色潮眼内借雷破鳞。',
      basic:'躲开冰带，在青色潮眼内借雷反击。',
      roster:['fish','crab','clam','jelly','shrimp','turtle','crane','dragon'],
      hardHP:3100
    },{
      name:'赤焰山',color:'#ffb383',terrain:'流星火雨',command:'降雀',
      rule:'三颗陨火依次追踪脚下。绕个弯，让妖群挨砸。',
      intent:'避开火羽，半血化卵时用主雷击中两次。',
      basic:'避开火羽，用两次主雷打碎火卵。',
      roster:['rat','cracker','scorpion','crow','golem','wheel','kiln','phoenix'],
      hardHP:3100
    }
  ]
  // 显示名，初试生命，基础移速，碰撞半径，招式，动作，破法。
  const stats={
    imp:['纸皮妖',60,77,12,'成群追身','一窝蜂扑向道友，数量越多，包围越紧。','引成一团，再从金环边缘借雷。'],
    fox:['翠尾狐',65,98,11,'绕后包抄','两侧的青狐会预判走向，绕到前头截路。','狐尾转向时急停折返，让它扑空。'],
    lantern:['灯笼妖',80,55,12,'悬灯吐火','停在外围，朝你的位置吐出一颗妖火。','绕过火弹，从侧面贴近引雷。'],
    badger:['钻山獾',100,85,13,'直线突进','伏低身子亮出红线，随后猛冲到线的尽头。','横穿红线，在终点附近留一记天雷。'],
    drummer:['战鼓狸',95,64,13,'擂鼓催阵','鼓声响起时，金色声波会加速附近的小妖。','追着鼓声靠近它，一雷端掉整队。'],
    boar:['铁甲猪',620,83,19,'獠牙冲锋','近身冲撞，天劫中还会在终点追加地震。','在红线侧面借雷，落雷后离开震圈。'],
    umbrella:['纸伞娘',790,72,17,'散花扇火','拉开距离，连续施放五道扇形飞火。','等飞火散开，从相邻两弹之间穿过。'],
    bull:['巡天雷牛',1550,110,24,'铁角撼地','冲撞与扇火交替，天劫半血后披甲并追击震地。','横移借雷反击。冲出震地大红圈，让它踩空破甲。'],

    fish:['飞鳍鱼',55,83,11,'摆尾游袭','沿波浪线游近，甩尾时会突然横向变道。','先拉开距离，等鱼群并拢再落雷。'],
    crab:['赤钳卫',95,71,13,'举钳防身','远处合拢硬钳，抵挡大半伤害。靠近你时开钳。','等它走近、露出眼睛再劈。'],
    clam:['吐珠蚌',80,54,12,'一珠化三','缓慢吐出一颗大珠，中途裂成三颗小珠。','珠子分裂前横移，分裂后从缝隙穿过。'],
    jelly:['冰魄水母',70,72,12,'冻潮脉冲','靠近后停下蓄力，冰圈绽开时冻伤圈内目标。','离开圈，或趁蓄力将它击败，打断冰圈。'],
    shrimp:['穿冰虾',85,64,12,'冰枪穿刺','隔着冰面瞄准，沿狭长红带刺出冰枪。','红带出现就侧移，别沿着长边跑。'],
    turtle:['玄甲龟',680,76,20,'缩壳旋潮','缩进龟壳减伤并放射冰珠。主雷可以击碎龟壳。','把雷心定在龟背上，破壳后趁机追击。'],
    crane:['雪羽鹤',760,88,17,'掠水飞羽','踏雪跃起，扑向落点。着地后向四面甩出冰羽。','跑出落点红圈，再从冰羽之间折回。'],
    dragon:['覆海玄蛟',1580,108,24,'潮眼逆鳞','召唤巨浪和冰带。天劫半血生出逆鳞，潮眼收缩。','朝蛟身斜走，在青色潮眼内借雷破鳞。'],

    rat:['余烬鼠',55,72,10,'闻雷疾走','平时蹑手蹑脚，天雷一锁定就飞扑而来。','听到定雷声再走，把鼠群留在雷心。'],
    cracker:['爆竹精',65,97,11,'引信自爆','贴近你就点燃引信，稍后炸伤身边的目标。','绕开爆圈，或先用雷劈灭引信。'],
    scorpion:['赤尾蝎',85,78,12,'灼地毒尾','边追边甩尾，在走过的地方留下一小片余火。','盯住橙色火坑，尽量别沿原路折返。'],
    crow:['火羽鸦',75,64,11,'绕飞双羽','在身侧盘旋，射出两枚分开的火羽。','两道火羽间留有空当，看准中线穿过。'],
    golem:['裂岩傀',145,61,15,'碎岩生灵','步子沉重，碎裂后钻出两只余烬鼠。','击碎后继续前行，留水路收掉小鼠。'],
    wheel:['焰轮将',650,92,18,'回旋碾压','沿直线滚过你的身边，停下后沿原路滚回。','第一趟闪开后先别回头，等它折返。'],
    kiln:['吞火炉',800,70,19,'内外炉火','先喷出近身火圈，再点燃圈外的一层火环。','先向外躲，内圈灭了马上切回炉边。'],
    phoenix:['焚天朱雀',1580,112,23,'涅槃真火','火羽与追身陨火交替。半血化卵，天劫中破卵失败会回血。','靠近火卵，连续两次把主雷定在卵上，离开红圈。']
  }
  const ranks={}
  realms.forEach((realm,index)=>{
    realm.id=index
    realm.roster.forEach((kind,i)=>{ranks[kind]=i===7?2:i>=5?1:0})
    realm.boss=realm.roster[7]
    realm.bossName=stats[realm.boss][0]
  })
  return {realms,stats,ranks}
})()
if(typeof module!=='undefined')module.exports=ThunderRealms

;
// 攻击预告只在创建时取坐标。判定、绘制和妖谱使用同一批敌人和世界坐标。
const ThunderEncounters = (() => {
  const data=typeof module!=='undefined'?require('./realms.js'):ThunderRealms
  const {realms,stats,ranks}=data
  const TAU=2*Math.PI, length=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
  const at=(p,angle,r)=>({x:p.x+Math.cos(angle)*r,y:p.y+Math.sin(angle)*r})
  const waves=[18,31,41,53,65,76,90,103,113,126,135,143]
  const intros=[9,26,49,70]
  const featureTimes=[15,38,58,80,100,117,139]
  function inside(z,p){
    const dx=p.x-z.x,dy=p.y-z.y
    if(z.strip){
      const u=Math.cos(z.angle),v=Math.sin(z.angle)
      return Math.abs(u*dx+v*dy)<z.strip && Math.abs(v*dx-u*dy)<z.r
    }
    const d=dx*dx+dy*dy
    return d<z.r*z.r&&(!z.inner||d>=z.inner*z.inner)
  }
  const active=z=>!z.owner||(z.owner.hp>0&&!z.owner.gone)
  class Encounters {
    constructor(realm){
      this.realm=realms[realm]||realms[0]
      this.zones=[];this.shots=[];this.enemies=[];this.embers=[]
      this.waveIndex=0;this.feature=0;this.bamboo=null;this.breaks=0
      this.defeated={};this.bossDead=false
    }
    get big(){return this.enemies.find(e=>e.big&&e.hp>0&&!e.gone)}
    spawn(kind,x,y){
      const [,hp,speed,r]=stats[kind],rank=ranks[kind]
      const e={kind,x,y,hp,max:hp,r,big:rank>0,boss:rank===2,spd:speed*(.91+.18*this.rand()),age:0,hit:0,wait:1+this.rand()*2.6,face:1,stop:0}
      if(this.hard&&e.boss)e.hp=e.max=realms.find(m=>m.boss===kind).hardHP
      // Choose flanks before the late-game speed multiplier to keep both sides populated.
      if(kind==='fox'||kind==='crow')e.side=e.spd>speed?1:-1
      if(this.hard&&!e.big&&this.t>36)e.spd*=1.09
      if(kind==='crab')e.guarding=true
      this.enemies.push(e)
      return e
    }
    warn(pos,r,delay,damage,reason,details={}){
      const z={x:pos.x,y:pos.y,r,delay,remain:delay,damage,reason,...details}
      this.zones.push(z)
      return z
    }
    band(pos,angle,halfWidth,span,delay,n,reason,details={}){
      return this.warn(pos,halfWidth,delay,n,reason,{strip:span,angle,...details})
    }
    hazards(dt){
      for(const z of this.zones){
        if(!active(z))continue
        z.remain-=dt
        if(z.remain>0)continue
        if(inside(z,this.p))this.harm(z.damage,z.reason)
        else if(z.reason==='雷牛震地'){
          const boss=this.big
          if(boss&&boss.armored)this.shatter(boss,'震地落空 · 破甲')
        }
        if(z.friendly)for(const e of this.enemies){
          if(e!==z.owner&&!e.gone&&inside(z,e))this.hit(e,z.friendly)
        }
        if(z.reason==='爆竹自燃'){z.owner.gone=true;z.owner.hp=0}
        this.fxAt(z.strip?'strip':'shock',z,.4,{radius:z.r,inner:z.inner,strip:z.strip,angle:z.angle,ice:z.ice})
      }
      this.zones=this.zones.filter(z=>z.remain>0&&active(z))
    }
    shoot(e,dir,count,spread,opts={}){
      const speed=opts.speed||89
      for(let i=0;i<count;i++){
        const a=dir+(i-(count-1)/2)*spread
        this.shots.push({x:e.x,y:e.y-10,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:3.5,
          ice:this.realm.id===1,reason:stats[e.kind][0],...opts})
      }
    }
    projectiles(dt){
      const p=this.p
      for(const s of this.shots){
        s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt
        if(length(p,s)<(s.split?14:11)){this.harm(s.damage||6,s.reason);s.life=0}
        if(s.split&&s.life>0&&(s.split-=dt)<=0){
          this.shoot({x:s.x,y:s.y+10,kind:'clam'},Math.atan2(s.vy,s.vx),3,.48,{speed:93,life:2.3})
          s.life=0
        }
      }
      this.shots=this.shots.filter(s=>s.life>0)
      for(const q of this.embers){
        q.life-=dt
        if(q.life>0&&q.life<1.85&&length(p,q)<q.r)this.harm(5,'赤尾蝎余火')
      }
      if(this.embers.length)this.embers=this.embers.filter(q=>q.life>0)
    }
    charge(e,pos,dur,wait,rest){
      e.dash={x:pos.x,y:pos.y,dur,wait,rest}
    }
    // A few waves of local wildlife introduce skills before mixing them into the crowd.
    waves(dt){
      const t=this.t,p=this.p,f=this.frame,m=this.realm,list=m.roster
      if(this.hard){
        if(t===waves[this.waveIndex])this.formation(this.waveIndex++%3)
        if(f===147*60)this.note('妖王将至','倒计时结束前，击败'+m.bossName,2.6)
      }
      if(f===45*60||f===96*60||f===150*60){
        const k=list[t===45?5:t===96?6:7],boss=k===m.boss
        this.spawn(k,p.x,p.y-190)
        const tip=this.hard?m.intent:this.training?m.basic:'守住最后三十秒，击败妖王可记入妖谱'
        this.note(stats[k][0]+'现身',boss?tip:'击败可恢复 18 点生命',boss?1.65:2.3)
        this.sound(boss?['boss','tide','wings'][m.id]:'boss')
      }
      if(t===featureTimes[this.feature])this.landmark(this.feature++)
      if(this.bamboo&&this.bamboo.until<t)this.bamboo=null
      if(Number.isInteger(t)){
        const index=intros.indexOf(t)
        if(index>=0){
          const a=Math.atan2(p.vy,p.vx)
          for(const off of [-.84,.84]){
            const pos=at(p,a+off,168)
            const e=this.spawn(list[index+1],pos.x,pos.y)
            if(e.side)e.side=Math.sign(off)
          }
        }
      }
      this.spawnIn-=dt
      if(this.spawnIn>0)return
      let rate=t<12?2.1:t<36?2.7:t<84?3.5:t<120?4.1:t<150?5.3:3.3
      if(this.hard&&t>=12&&t<150)rate*=t>=120?1.38:1.19
      const wave=t>12&&this.rand()<.14?4:1
      this.spawnIn+=wave/rate
      const angle=(p.vx||p.vy)&&this.rand()<.47?Math.atan2(p.vy,p.vx)+(this.rand()-.5)*1.7:this.rand()*TAU
      for(let i=0;i<wave&&this.enemies.length<62;i++){
        const a=angle+i*.18,r=198+72*Math.abs(Math.sin(a))+this.rand()*34
        const v=this.rand()
        const n=t>=70&&v<.065?4:t>=49&&v>=.065&&v<.16?3:t>=26&&v>.91?2:t>=9&&v>=.16&&v<.34?1:0
        this.spawn(list[n],p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)
      }
    }
    landmark(index){
      const m=this.realm,p=this.p,a=Math.atan2(p.vy,p.vx),damage=this.hard?10:6
      this.sound(['bamboo','ice','embers'][m.id])
      if(index===0||index===3)this.note(m.terrain,m.rule,2.6)
      if(m.id===0){
        this.bamboo={...at(p,a,108),until:this.t+7}
      }else if(m.id===1){
        const axis=(index%4)*Math.PI/4
        this.band(p,axis,28,244,1.48,damage,'碎冰潮',{ice:true,friendly:120})
        if(this.hard&&index>1)this.band(at(p,a,87),axis+1.57,24,244,2.1,damage,'碎冰潮',{ice:true,friendly:120})
      }else{
        for(const dt of [0,.54,1.08])this.schedule(dt,()=>{
          this.warn(this.p,38,1.25,damage,'流星火雨',{friendly:130,meteor:true})
        })
      }
    }
    ignite(L){
      const b=this.bamboo
      if(!b||length(b,L)>this.radius+7)return
      this.bamboo=null
      this.fxAt('grove',b,.56,{radius:118})
      this.sound('chain')
      for(const e of this.enemies)if(length(e,b)<118)this.hit(e,145)
      this.fxAt('number',b,.74,{text:'竹爆',col:'#98ffcf',size:16})
    }
    formation(id){
      const m=this.realm,p=this.p,a=Math.atan2(p.vy,p.vx)
      if(m.id===1){
        if(id===0){
          this.note('鱼群剪浪','鱼群交错，朝青色缺口游',1.9)
          const gap=this.rand()*TAU
          for(const dir of [-1,1]){
            for(let j=0;j<9;j++){
              const q=at(p,gap+dir*(.62+j*.29),156+j*3)
              this.spawn('fish',q.x,q.y).spd*=1.21
            }
          }
          this.fxAt('exit',p,1.42,{angle:gap})
        }else if(id===1){
          this.note('冰枪连阵','躲进两条冰带之间',1.6)
          const axis=a+Math.PI/2
          for(let j=-1;j<=1;j++){
            const q=at(p,a,j*79),source=at(q,axis,j?152:-152)
            const e=this.spawn('shrimp',source.x,source.y)
            e.stop=1.45;e.wait=3.7
            this.band(q,axis,15,201,1.28,11,'冰枪连阵',{ice:true,owner:e})
          }
        }else{
          this.note('千灯冻潮','从水母之间的空当穿出',1.7)
          for(let j=0;j<6;j++){
            const q=at(p,a+j*TAU/6,112),e=this.spawn('jelly',q.x,q.y)
            e.stop=1.62;e.wait=3.9
            this.warn(q,40,1.3+(j%2)*.21,10,'千灯冻潮',{owner:e,ice:true})
          }
        }
      }else if(m.id===2){
        if(id===0){
          this.note('鼠潮夺路','两翼包抄，沿中间突围',1.8)
          for(const d of [-1,1])for(let i=0;i<10;i++){
            const pos=at(at(p,a,140-i*30),a+Math.PI/2,d*(152-i*5))
            this.spawn('rat',pos.x,pos.y).spd*=1.22
          }
          this.fxAt('exit',p,1.35,{angle:a})
        }else if(id===1){
          this.note('爆竹连营','短暂停步，等前排炸完',1.8)
          for(let j=-2;j<=2;j++){
            const q=at(at(p,a,110),a+Math.PI/2,j*53)
            const e=this.spawn('cracker',q.x,q.y)
            this.lightFuse(e,1.22+Math.abs(j)*.24)
          }
        }else{
          this.note('熔岩破阵','先破一面，留神碎岩里的鼠群',1.7)
          for(let i=0;i<5;i++){
            const q=at(p,a+i*TAU/5,143)
            this.spawn('golem',q.x,q.y).spd*=1.36
          }
        }
      }else if(id===0){
        this.note('百妖合围','从缺口穿出，带着追兵回头',1.8)
        const gap=this.rand()*TAU,n=this.t<84?18:26
        for(let i=0;i<n;i++){
          const q=at(p,gap+.42+(TAU-.84)*i/(n-1),169)
          this.spawn('imp',q.x,q.y).spd*=1.17
        }
        this.fxAt('exit',p,1.35,{angle:gap})
      }else if(id===1){
        const vertical=Math.abs(p.vx)>Math.abs(p.vy)
        this.note('獾群夹击',vertical?'横向移动，躲开红线':'上下移动，躲开红线',1.4)
        for(let j=-2;j<=2;j++){
          const dir=j%2?1:-1, side=j*23
          const dx=vertical?side:dir*174,dy=vertical?dir*174:side
          const e=this.spawn('badger',p.x+dx,p.y+dy)
          this.charge(e,{x:p.x+(vertical?dx:-dx),y:p.y+(vertical?-dy:dy)},.54,1.1,.9)
          e.wait=4
        }
      }else{
        this.note('灯笼火阵','火圈爆开前，改变方向',1.6)
        for(const i of [-1,0,1]){
          const q=at(at(p,a,125),a-Math.PI/2,i*75)
          const e=this.spawn('lantern',q.x,q.y)
          e.stop=1.12;e.wait=1.4
          this.warn(e,43,1.1,11,'灯笼火阵')
        }
      }
    }
    lightFuse(e,delay){
      e.fuse=true;e.stop=delay+.05
      this.warn(e,39,delay,this.hard?10:7,'爆竹自燃',{owner:e,friendly:91})
    }
    advanceDash(e,dt){
      const a=e.dash
      a.wait-=dt
      if(a.wait>0)return
      const part=Math.min(1,dt/a.dur)
      e.x+=(a.x-e.x)*part;e.y+=(a.y-e.y)*part;a.dur-=dt
      if(a.dur>.001)return
      e.x=a.x;e.y=a.y
      e.dash=null;e.stop=a.rest
      if(e.kind==='wheel'&&a.origin){
        this.charge(e,a.origin,.54,.65,.78)
      }else if(e.kind==='crane'){
        this.shoot(e,e.age,8,TAU/8,{speed:82})
      }
    }
    moveFoe(e,dx,dy,d,dt){
      const k=e.kind,p=this.p,ready=e.wait<=0
      let speed=e.spd,dir=Math.atan2(dy,dx)
      if(e.boost>this.t)speed*=1.33
      switch(k){
        case 'fox':
          if(d>45){
            const ahead=Math.min(d*.55,65)
            dir=Math.atan2(dy+p.vy*ahead,dx+p.vx*ahead)+e.side*Math.min(.63,(d-45)/95)
          }
          break
        case 'lantern':case 'umbrella':
          if(d<127)speed=k==='lantern'?0:28
          if(ready&&d<224){
            this.shoot(e,dir,k==='umbrella'?5:1,.31)
            e.wait=k==='umbrella'?2.3:4
          }
          break
        case 'badger':case 'boar':
          if(d<147&&ready){
            this.charge(e,p,.24,.68,.85)
            if(k==='boar'&&this.hard)this.warn(p,48,1.54,10,'铁甲猪踏地',{owner:e})
            e.wait=k==='boar'?3.3:5
          }
          break
        case 'drummer':
          if(d<92)speed=12
          if(ready&&d<178){
            e.wait=4.6;e.stop=.5
            this.fxAt('drum',e,.7,{radius:96})
            for(const other of this.enemies){
              if(other!==e&&!other.big&&length(other,e)<96)other.boost=this.t+2.3
            }
          }
          break
        case 'fish':
          dir+=Math.sin(e.age*5.1+e.spd)*Math.min(.86,d/100)
          break
        case 'crab':
          e.guarding=d>74
          if(!e.guarding)speed*=1.19
          break
        case 'clam':
          if(d<139)speed=0
          if(ready&&d<204){
            this.shoot(e,dir,1,0,{speed:59,split:.94})
            e.wait=5.1;e.stop=.65
          }
          break
        case 'jelly':
          if(d<62&&ready){
            this.warn(e,65,1.14,8,'冰魄水母',{owner:e,ice:true})
            speed=0;e.wait=4.5;e.stop=1.18
          }
          break
        case 'shrimp':
          if(d<118)speed=0
          if(ready&&d<179){
            this.band(at(e,dir,118),dir,10,123,1.15,8,'穿冰虾',{owner:e,ice:true})
            speed=0;e.wait=5.2;e.stop=1.42
          }
          break
        case 'turtle':
          if(d<132&&ready){
            e.shell=true;e.wait=5.6;e.stop=2.15;speed=0
            this.shoot(e,dir,9,TAU/9,{speed:76})
          }
          break
        case 'crane':
          if(ready&&d<178){
            this.charge(e,p,.55,.58,.8)
            e.dash.leap=true;e.wait=3.7
            this.warn(p,42,1.13,this.hard?11:8,'雪羽鹤落地',{owner:e,ice:true})
          }
          break
        case 'rat':
          if(this.lock)speed*=1.72
          break
        case 'cracker':
          if(!e.fuse&&d<42){this.lightFuse(e,1);speed=0}
          break
        case 'scorpion':
          if(ready&&d<155){
            this.embers.push({x:e.x,y:e.y,r:18,life:2.4})
            e.wait=2.65
          }
          break
        case 'crow':
          if(d<154)dir+=e.side*(d<107?1.8:1.18)
          if(ready&&d>55&&d<206){
            this.shoot(e,Math.atan2(dy,dx),2,.59,{speed:102})
            e.wait=4.3
          }
          break
        case 'wheel':
          if(ready&&d<158){
            this.charge(e,at(p,dir,76),.48,.8,0)
            e.dash.origin={x:e.x,y:e.y}
            e.wait=4.8
          }
          break
        case 'kiln':
          if(ready&&d<111){
            speed=0;e.stop=2.36;e.wait=5.1
            this.warn(e,78,1.05,9,'吞火炉内焰',{owner:e})
            this.warn(e,155,2.28,9,'吞火炉外焰',{owner:e,inner:78,start:1.05})
          }
          break
        case 'phoenix':
          if(d>55)dir+=.43*Math.sin(e.age*2)
          break
      }
      if(e.big&&d>185)speed=Math.max(speed,176)
      if(e.slowUntil>this.t)speed*=e.big?.7:.4
      if(d<e.r+1||e.dash)speed=0
      e.x+=Math.cos(dir)*speed*dt;e.y+=Math.sin(dir)*speed*dt
    }
    shatter(e,label){
      e.armored=false
      this.note(label,'借雷追击！',1.65)
      this.sound('shield')
      this.fxAt('wave',e,.48,{radius:70})
    }
    enrage(e){
      if(!e.boss||e.enraged||e.hp<=0||e.hp>e.max*.5||(!this.hard&&e.kind!=='phoenix'))return
      e.enraged=true;e.armored=this.hard;this.sound('boss')
      if(e.kind==='bull'){
        this.note('雷牛狂暴 · 披甲','冲出震地红圈，令它踏空破甲',2.5)
      }else if(e.kind==='dragon'){
        this.note('逆鳞 · 潮眼收缩','朝蛟身斜走，在青圈里借雷破鳞',2.6)
      }else{
        this.sound('wings')
        e.egg={until:this.t+7.5,hits:0}
        this.note('朱雀涅槃','靠近火卵，用两次主雷破卵',2.65)
        this.shots=[];this.zones=[]
      }
    }
    hatch(e,success){
      e.egg=null;e.armored=false
      if(success){
        e.stop=1.6;this.breaks++
        this.shatter(e,'火卵破碎')
        this.hit(e,320)
      }else{
        if(this.hard)e.hp=Math.min(e.max,e.hp+520)
        this.note('朱雀重生',this.hard?'回复 520 气血，小心火羽':'小心火羽',1.8)
        this.shoot(e,e.age,12,TAU/12,{speed:95})
      }
    }
    bossAim(b,L){
      const odd=this.seq%2===1,p=this.p,toward=Math.atan2(p.y-b.y,p.x-b.x)
      if(b.kind==='bull'){
        if(odd){
          b.stop=0;this.charge(b,L,.26,.34,.9);L.bullRush=true
          if(b.enraged)this.warn(L,90,1.55,16,'雷牛震地')
        }else{
          this.shoot(b,toward,b.enraged?9:b.hp<b.max/2?7:3,.49)
          if(length(b,L)<65)b.stop=.9
          if(this.hard){
            const a=Math.atan2(p.vy,p.vx)
            const reach=Math.hypot(p.vx,p.vy)>.7?120:66
            for(const dir of (b.enraged?[-1,0,1]:[0])){
              this.warn(at(L,a+dir*.98,reach),41,1.14,12,'雷牛落火')
            }
          }
        }
      }else if(b.kind==='dragon'){
        if(odd||b.armored){
          b.stop=1.28
          this.sound('ice')
          L.eye=this.warn(b,195,1.04,this.hard?14:8,'玄蛟巨浪',{inner:b.armored?54:72,eye:true,ice:true,scales:!!b.armored})
          if(b.enraged&&!b.armored)this.shoot(b,toward+.4,7,TAU/7,{speed:81})
        }else{
          const dir=this.seq%4?Math.PI*.25:-Math.PI*.25
          for(const i of [-1,0,1]){
            const offset=at(p,dir+Math.PI/2,i*96)
            this.band(offset,dir,b.enraged?21:16,231,1.27,this.hard?12:7,'玄蛟冰潮',{ice:true})
          }
          if(this.hard)this.shoot(b,toward,3,.64,{speed:79})
        }
      }else if(!b.egg){
        if(odd){
          const count=b.enraged?12:this.hard?9:6
          b.stop=.82
          this.shoot(b,toward+Math.PI/count,count,TAU/count,{speed:89,feather:true})
          if(this.hard)this.warn(p,53,1.41,12,'朱雀天火',{meteor:true,owner:b})
        }else{
          for(let i=0;i<(b.enraged?4:3);i++)this.schedule(.39*i,()=>{
            if(b.hp>0&&!b.egg)this.warn(this.p,34,1.14,this.hard?11:7,'朱雀陨火',{meteor:true,owner:b})
          })
        }
      }
    }
    // The eye judges the hero's feet. The egg and turtle judge the main bolt's center.
    counter(e,L,borrow){
      if(e.shell){
        e.shell=false;this.fxAt('break',e,.74,{text:'破壳'});e.stop=.82
        return 75
      }
      if(!e.boss)return 0
      if(e.egg){
        if(++e.egg.hits>=2)this.hatch(e,true)
        else this.sound('shield')
        return 0
      }
      if(L.bullRush&&borrow){
        this.breaks++;e.stop=1.28;this.fxAt('break',L,.8)
        return 105
      }
      return 0
    }
    tideCounter(L,borrow){
      if(!L.eye||!borrow||length(this.p,L.eye)>=L.eye.inner)return
      const e=this.big
      if(!e||e.kind!=='dragon')return
      this.breaks++
      if(e.armored)this.shatter(e,'逆鳞已破')
      this.fxAt('break',e,.82,{text:'潮眼反击'})
      this.hit(e,125)
    }
    defeatedFoe(e){
      this.defeated[e.kind]=(this.defeated[e.kind]||0)+1
      if(e.kind==='golem'){
        // Split after the bolt and its secondary effects, not mid-iteration.
        this.schedule(.12,()=>{
          for(const s of [-1,1])this.spawn('rat',e.x+12*s,e.y)
        })
      }
      if(!e.big)return
      if(e.boss){
        this.bossDead=true
        this.note(stats[e.kind][0]+'伏诛','坚持到最后一刻',2)
        this.zones=[];this.shots=[];this.embers=[]
      }else this.note(stats[e.kind][0]+'已伏诛','恢复 18 点生命',1.5)
      this.p.hp=Math.min(this.p.max,this.p.hp+18)
    }
  }
  return {Encounters,inside,...data}
})()
if(typeof module!=='undefined')module.exports=ThunderEncounters

;
// A single catalogue drives the draft, the school manual and the trial loadouts.
const ThunderManual=(()=>{
  const glyph={rain:'雨',wind:'风',gold:'金',paper:'纸',stars:'阵',cord:'索',power:'雷',body:'体',move:'步'}
  const tint={rain:'#73deff',wind:'#77f4c7',gold:'#ffcf6e',paper:'#ffaf9b',stars:'#c5acff',cord:'#fdaada',power:'#d3b8ff',body:'#ff9688',move:'#96dfcf'}
  // School name, first technique, mastery name and effect, in-battle cue.
  const skills={
    rain:['行雨诀','脚下留水 4 秒，落雷沿路放电。','泽国','交叉自己的水迹，留下持续放电的雷池。','绕回水路，引雷成网'],
    wind:['风眼诀','定雷吸怪，晚半拍撤离吸力更强。','风雷炮','主雷击败的小妖化作风弹，向四周追击残敌。','风声一响，撤到金环'],
    gold:['金身诀','跑动蓄盾，满盾站在雷心接雷震怪。','雷兽踏','接雷后化为雷兽，快速撞穿沿途敌人，持续 1.2 秒。','护体符已满，可站在雷心'],
    paper:['纸人诀','定雷前 1.5 秒的脚印会引来副雷。','三魂同渡','3 秒前的脚印再留一只纸人。两道副雷各打 80 点，可重叠。','把脚印留在怪堆，再引下一群'],
    stars:['三才诀','雷印连线伤敌，三点围成杀阵。','移山阵','成阵后分出一座随你移动的影阵，持续 2 秒，每半秒造成 40 点伤害。','分三处定雷，别走成一直线'],
    cord:['牵雷诀','落雷后 0.4 秒，电索从雷心斩向你。','十字截江','电索出手时，从中点向两侧各斩一刀，横斩造成 120 点伤害。','落雷后横切，拉索扫过敌群']
  }
  const branches={
    rain:[['wide','漫江','水路拓宽三分之二，轻松覆盖两侧的散兵。'],['echo','回潮','放电 0.6 秒后，水路再次电击沿途敌人。']],
    wind:[['reach','广袖','风眼半径扩大约三成，卷入更远的敌人。'],['bind','缚妖','定住圈中小妖，主雷对精英和妖王额外造成 60 伤害。']],
    gold:[['quick','走脉','护体符充能所需路程缩短四分之一。'],['wall','铁山靠','接雷冲击波扩大三成，震碎范围内的敌方飞弹。']],
    paper:[['lure','招魂幡','纸人现身后，附近小妖会放弃追你，转身扑向纸人。'],['stack','叠符','主雷和副雷击中同一目标，追加 90 点伤害。每轮仅一次。']],
    stars:[['snare','困龙','穿过阵边的小妖减速 60%，持续 1 秒。精英减速减半。'],['duel','点将','阵内只有一名精英或妖王时，对它追加 100 点伤害。小妖不影响判定。']],
    cord:[['whip','长鞭','电索跟随你再扫 0.8 秒，可转身横扫。每条索对每个目标只伤一次。'],['jade','断玉','电索短于屏宽的五分之一时，伤害从 90 点升至 180 点。']]
  }
  // The order of the two schools only determines which branch is offered first.
  // Each recipe also provides two recommended branches and a mastery for practice.
  const recipes=[
    ['wind','rain','bind','wide','rain','龙吸水','风眼吸到旧水迹，化潭消弹并追击精英。','回到旧水迹附近定雷'],
    ['gold','rain','quick','wide','gold','走水行雷','满盾接雷，整条水路额外震出 70 点伤害。','沿路铺水，满盾站进雷心'],
    ['gold','wind','quick','bind','wind','鼎中炼妖','接雷每震到一只怪，冲击增伤 15，最多 90。','满盾到怪群中接雷'],
    ['rain','paper','echo','lure','paper','双龙出海','首只纸人踩水，水路逆向再放电 50 点。','让纸人踩在水路上'],
    ['rain','stars','wide','duel','stars','画地为牢','水路接回最早的阵眼，整座三角阵一起放电。','绕回一号阵眼，再落第三雷'],
    ['rain','cord','echo','whip','cord','弦月斩','电索扫到本轮触水带电的敌人，追加 100 点。','先沿弧线铺水，再横切拉索'],
    ['wind','paper','reach','stack','paper','双风贯耳','首只纸人也开风眼，小妖被较近的风眼吸引。','在两群怪之间分头聚敌'],
    ['wind','stars','reach','duel','stars','归阵','成阵时把阵边外的小妖拖入阵中再劈。','把阵边贴着怪群摆'],
    ['wind','cord','bind','whip','cord','一线穿云','风眼留怪半秒，电索靠雷心的一半加宽。','雷落横扫，宽索收割风眼'],
    ['gold','paper','quick','stack','paper','借尸还魂','满盾接雷，首只纸人同步震出 70 点伤害。','分开两处落点，满盾接雷'],
    ['gold','stars','quick','duel','gold','金钟罩','在三角阵内跑动，护体符充能翻倍。','在成形的三角阵里折返'],
    ['gold','cord','quick','jade','cord','雷霆拔刀','接雷后蓄势 0.7 秒再拔刀，电索增伤 90。','满盾接雷后冲出怪群'],
    ['paper','stars','lure','duel','stars','一步两星','两枚阵眼加首只纸人，可提前围成三角阵。','绕个弯，让纸人补第三角'],
    ['paper','cord','stack','whip','cord','交剪','首只纸人向你拉出第二条电索，造成 70 点。','往两个落点之间跑，合剪'],
    ['stars','cord','snare','whip','stars','拨弦','电索穿过三角阵的对边，三边齐斩 90 点。','从新阵眼穿过对边，别碰端点']
  ]
  const pairKey=(a,b)=>a<b?a+'.'+b:b+'.'+a
  const presets=recipes.map(row=>row.slice(0,5)),pairs={}
  for(const row of recipes)pairs[pairKey(row[0],row[1])]=row.slice(5)
  return {skills,branches,pairs,pairKey,presets,tint,glyph}
})()
if(typeof module!=='undefined')module.exports=ThunderManual

;
// Positions use the 390-unit playfield and integer simulation frames. Drawing,
// pausing and recording a discovery never advance a technique.
const ThunderArts=(()=>{
  const W=390, historySize=181
  const pos=p=>({x:p.x,y:p.y})
  const dist2=(a,b)=>(b.x-a.x)**2+(b.y-a.y)**2
  const cross=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)
  const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t})
  function projection(p,a,b){
    const len=dist2(a,b)
    return len?Math.max(0,Math.min(1,((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/len)):0
  }
  function onSegment(p,a,b,r){
    const t=projection(p,a,b)
    return (p.x-a.x-t*(b.x-a.x))**2+(p.y-a.y-t*(b.y-a.y))**2<=r*r
  }
  function crosses(a,b,c,d){
    // Neither an endpoint touch nor a collinear overlap plucks a string.
    return cross(a,b,c)*cross(a,b,d)<-1e-6&&cross(c,d,a)*cross(c,d,b)<-1e-6
  }
  function triangle(points){
    if(points.length!==3)return false
    const [a,b,c]=points
    const longest=Math.max(dist2(a,b),dist2(b,c),dist2(c,a))
    return longest>0&&cross(a,b,c)**2>=longest*(W*.06)**2
  }
  function plot(old,point,doll){
    const eyes=old.slice()
    let i=-1,min=(.08*W)**2
    for(let j=0;j<eyes.length;j++){
      const d=dist2(eyes[j],point)
      if(d<min){min=d;i=j}
    }
    if(i!==-1)eyes.splice(i,1)
    eyes.push(point)
    if(eyes.length>3)eyes.shift()
    let points=eyes
    if(doll&&eyes.length>=2&&!triangle(eyes)){
      const temp=eyes.slice(-2).concat(doll)
      if(triangle(temp))points=temp
    }
    const edges=points.length<2?[]:[[points[0],points[1]]]
    if(points.length===3)edges.push([points[1],points[2]],[points[2],points[0]])
    const valid=triangle(points)
    return {eyes,points,edges,valid,temporary:points!==eyes}
  }
  function inside(s,p,dx=0,dy=0){
    if(!s||!s.valid)return false
    const [a,b,c]=s.points
    const q=dx||dy?{x:p.x-dx,y:p.y-dy}:p
    const x=cross(a,b,q),y=cross(b,c,q),z=cross(c,a,q)
    return (x>=-1e-6&&y>=-1e-6&&z>=-1e-6)||(x<=1e-6&&y<=1e-6&&z<=1e-6)
  }
  function onEdge(s,e,prev){
    const r=3+e.r*.45
    for(const [a,b] of s.edges){
      if(onSegment(e,a,b,r)||(prev&&crosses(a,b,prev,e)))return true
    }
    return false
  }
  function pullInside(s,e){
    if(e.big||e.hp<=0||inside(s,e))return false
    let nearest=null,min=(W*.08)**2
    for(const [a,b] of s.edges){
      const q=mix(a,b,projection(e,a,b)),d=dist2(q,e)
      if(d<=min){min=d;nearest=q}
    }
    if(!nearest)return false
    const [a,b,c]=s.points
    const dst=mix(nearest,{x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3},.12)
    e.x=dst.x;e.y=dst.y
    return true
  }

  class Arts{
    constructor(){
      this.path=[{x:0,y:0}];this.cursor=0;this.heading={x:1,y:0}
      this.eyes=[];this.sigil=null;this.shadow=null;this.cord=null
      this.dollRange=.13*W;this.vortexRange=.16*W;this.lureRange=.18*W
    }
    walk(g,distance){
      const p=g.p,m=g.mod
      // Begin history before obtaining the scroll, including after a trial start.
      this.cursor=(this.cursor+1)%historySize
      const q=this.path[this.cursor]||(this.path[this.cursor]={})
      q.x=p.x;q.y=p.y
      if(distance){
        const len=Math.hypot(p.vx,p.vy)
        this.heading.x=p.vx/len;this.heading.y=p.vy/len
        if(m.gold&&p.shield<1){
          const fast=m.paired&&m.stars&&inside(this.sigil,p)
          if(fast)g.resonate()
          p.shield=Math.min(1,p.shield+distance*(fast?2:1)*(p.beast>0?.7:1)/(W*(m.quick?.75:1)))
        }
      }
    }
    past(frames){
      if(frames<0)return null
      const offset=Math.min(frames,this.path.length-1)
      return this.path[(this.cursor-offset+historySize)%historySize]
    }
    footprint(g,second=false){
      // A fixed footprint shows the actual next destination, not a moving afterimage.
      const untilLock=Math.round((g.next-g.t)*60)-45
      return this.past((second?180:90)-untilLock)
    }
    lock(g,L){
      L.dolls=[pos(this.past(90))]
      if(g.master==='paper')L.dolls.push(pos(this.past(180)))
      g.sound('paper')
    }
    lure(g,e){
      if(e.big||e.fuse||!g.mod.lure||!g.lock||!g.lock.dolls)return null
      let target=null,d=this.lureRange**2
      for(const q of g.lock.dolls){
        const r=dist2(e,q)
        if(r<d){target=q;d=r}
      }
      return target
    }
    vortex(g,e){
      const L=g.lock,d=dist2(e,L)
      if(g.mod.paired&&L.dolls&&!e.big){
        const doll=L.dolls[0],dd=dist2(e,doll)
        if(dd<this.vortexRange**2&&dd<d)return doll
      }
      return d<g.wind**2?L:null
    }
    secondaries(g,L){
      if(g.mod.paired&&g.mod.wind)g.resonate()
      for(const [i,q] of L.dolls.entries()){
        g.fxAt('echoBolt',q,.41,{radius:this.dollRange,seed:g.seq+i*7})
        for(const e of g.enemies){
          if(e.hp<=0||dist2(e,q)>(this.dollRange+e.r*.32)**2)continue
          const bonus=g.mod.stack&&e.mainStrike===g.seq&&e.stacked!==g.seq
          if(bonus)e.stacked=g.seq
          g.hit(e,bonus?170:80)
        }
      }
    }
    preview(g){
      const q=g.lock||g.p
      const doll=g.mod.paper&&g.mod.paired?(g.lock?g.lock.dolls[0]:this.footprint(g)):null
      return plot(this.eyes,q,doll)
    }
    place(g,L){
      const m=g.mod
      const s=this.sigil=plot(this.eyes,{...pos(L),t:g.t},m.paired&&L.dolls&&L.dolls[0])
      this.eyes=s.eyes
      if(!s.valid)return
      if(s.temporary)g.resonate()
      if(m.wind&&m.paired){
        for(const e of g.enemies){
          const x=e.x,y=e.y
          if(pullInside(s,e)){
            g.fxAt('drawIn',{x,y},.32,{end:pos(e)})
            g.resonate()
          }
        }
      }
      if(m.rain&&m.paired&&g.t-s.eyes[0].t>=4.8-1e-6&&
          g.trail.some(q=>dist2(q,s.eyes[0])<=g.water**2)){
        s.water=true;g.resonate()
      }
    }
    edgeHit(g,e,prev){
      const s=this.sigil
      if(!s||e.sigilHit===g.seq||e.hp<=0||!onEdge(s,e,prev))return
      e.sigilHit=g.seq
      if(g.mod.snare&&!e.boss)e.slowUntil=g.t+1
      g.hit(e,70)
    }
    detonate(g,L){
      const s=this.sigil
      if(s.valid){
        g.fxAt('triangle',L,.5,{sigil:s})
        g.sound('stars')
        const victims=g.enemies.filter(e=>e.hp>0&&inside(s,e))
        const single=g.mod.duel&&victims.filter(e=>e.big).length===1
        for(const e of victims)g.hit(e,e.big&&single?230:130)
        if(g.master==='stars')this.shadow={origin:pos(g.p),start:g.frame,sigil:s}
      }
      if(s.edges.length)for(const e of g.enemies)this.edgeHit(g,e)
    }
    moveShadow(g){
      const {origin,start,sigil}=this.shadow,age=g.frame-start
      if(age%30===0){
        const dx=g.p.x-origin.x,dy=g.p.y-origin.y
        for(const e of g.enemies)if(e.hp>0&&inside(sigil,e,dx,dy))g.hit(e,40)
        g.fxAt('triangle',g.p,.24,{sigil,dx,dy,shadow:true})
      }
      if(age>=120)this.shadow=null
    }
    windUp(g,L,catching,wet){
      const m=g.mod,charged=m.paired&&m.gold&&catching,delay=charged?42:24
      const arms=[{start:pos(L),hit:new Set()}]
      if(m.paired&&L.dolls)arms.push({start:L.dolls[0],hit:new Set(),second:true})
      const wide=m.paired&&m.wind
      const start=g.frame+delay
      // Snapshot the attack properties. A draft or mastery picked during the
      // 0.8 second sweep cannot change a bolt which has already been cast.
      this.cord={arms,start,delay,end:start+(m.whip?48:0),charged,wet,wide,
        crosscut:g.master==='cord',jade:m.jade,pluck:m.paired&&m.stars&&this.sigil.valid}
    }
    crosscut(g,start,end){
      const mid=mix(start,end,.5)
      const len=Math.sqrt(dist2(start,end))
      const dx=len?(end.x-start.x)/len:this.heading.x
      const dy=len?(end.y-start.y)/len:this.heading.y
      const point=r=>({x:mid.x+dy*r,y:mid.y-dx*r})
      const a=point(-.22*W),b=point(.22*W)
      g.fxAt('slash',a,.32,{end:b,side:true})
      for(const e of g.enemies)if(e.hp>0&&onSegment(e,a,b,.025*W+e.r*.45))g.hit(e,120)
    }
    cut(g){
      const cord=this.cord,p=g.p
      if(g.frame<cord.start)return
      const first=g.frame===cord.start
      if(first){
        g.sound('cord')
        if(cord.charged||cord.wide||cord.arms.length===2)g.resonate()
      }
      for(const {start,hit,second} of cord.arms){
        if(first)g.fxAt('slash',start,.35,{end:pos(p),second,charged:cord.charged,wide:cord.wide})
        const short=cord.jade&&dist2(start,p)<(.2*W)**2
        const n=second?70:(short?180:90)+(cord.charged?90:0)
        const mid=cord.wide&&mix(start,p,.5)
        for(const e of g.enemies){
          if(e.hp<=0||hit.has(e))continue
          if(!onSegment(e,start,p,.025*W+e.r*.45)&&!(mid&&onSegment(e,start,mid,.06*W+e.r*.45)))continue
          hit.add(e)
          const combo=cord.wet&&cord.wet.has(e)
          if(combo)g.resonate()
          g.hit(e,n+(combo?100:0))
          g.fxAt('cut',e,.25,{combo})
        }
      }
      const start=cord.arms[0].start
      if(first&&cord.crosscut)this.crosscut(g,start,p)
      if(cord.pluck&&this.sigil.edges.some(([a,b])=>crosses(a,b,start,p))){
        cord.pluck=false;g.resonate()
        g.fxAt('triangle',start,.51,{sigil:this.sigil,plucked:true})
        for(const e of g.enemies)if(e.hp>0&&onEdge(this.sigil,e))g.hit(e,90)
      }
      if(g.frame>=cord.end)this.cord=null
    }
  }
  return {Arts,W,inside}
})()
if(typeof module!=='undefined')module.exports=ThunderArts

;
// World units are relative to a 390-wide playfield. The simulation always runs at 60 Hz.
const ThunderBattle = (() => {
  const {Encounters,realms,stats,ranks}=typeof module!=='undefined'?require('./encounters.js'):ThunderEncounters
  const {Arts,W,inside}=typeof module!=='undefined'?require('./arts.js'):ThunderArts
  const manual=typeof module!=='undefined'?require('./manual.js'):ThunderManual
  const {skills,branches,pairs,pairKey,presets,tint}=manual
  const DT=1/60
  const perks=[
    ['power','power','五雷符','主雷每次命中的伤害提高 20 点。',2],
    ['area','power','开天眼','主雷伤敌半径扩大，雷心大小不变。',2],
    ['pin','power','追魂钉','小雷优先追击精英与妖王，额外造成 12 伤害。',1],
    ['speed','move','轻身步','移动速度提高 8%，更快穿出雷心。',2],
    ['edge','move','金边诀','借雷金环向外加宽，更容易踩中。',1],
    ['phase','move','穿云履','借雷后 0.8 秒内免疫接触伤害。',1],
    ['life','body','养生经','生命上限与当前生命各增加 18 点。',2],
    ['save','body','护命符','下一次受到致命伤时保留 15 点生命。',1],
    ['heal','body','回春丹','恢复 25 点生命。满血时抵挡下次伤害。',99]
  ]
  const timed=[12,36,60,84,120], rewards=[15,55,125,230]
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
  const near=(a,b,d)=> (a.x-b.x)**2+(a.y-b.y)**2 < d*d
  class Game extends Encounters {
    constructor(sound=()=>{},seed=Math.random()*4294967296,hard=false,realm=0) {
      super(realm)
      this.sound=sound
      this.hard=hard
      this.surges=0;this.arts=new Arts();this.fusions=0;this.fusionSeq=-1;this.fusionUntil=0
      this.seed=seed>>>0
      this.p={x:0,y:0,hp:100,max:100,face:1,vx:0,vy:0,shield:0,beast:0,ifr:0,hit:0,phase:0}
      this.t=0; this.frame=0; this.mode='play'; this.next=1.2; this.lock=null
      this.seq=0; this.kills=0; this.borrows=0; this.catches=0; this.combo=0; this.best=0; this.lastHit=''
      this.trail=[]; this.pools=[]; this.fx=[]; this.events=[]
      this.skills=[]; this.mod={}; this.perks={}; this.stage=0; this.reward=0; this.draftAt=-10
      this.spawnIn=0.9; this.poolRound=-1; this.shake=0
      for(let i=0;i<6;i++) this.spawn(this.realm.roster[0],(i-2.5)*37,-102-Math.abs(i-2.5)*3)
    }
    equip(index,build=presets[index]){
      const [one,two,first,second,master]=build
      this.training=true;this.preset=index;this.build=build.slice()
      this.skills=[one,two];this.mod={[one]:true,[two]:true,[first]:true,[second]:true,paired:true}
      this.master=master;this.stage=timed.length;this.reward=rewards.length
      this.p.shield=this.mod.gold?1:0
      this.enemies=[]
    }
    practice(index,build){
      // Start from the post-strike state at 2:30. The boss still enters via the
      // normal wave director, with identical AI, crowd, damage and lock timing.
      this.equip(index,build)
      this.perks={power:1,pin:1,edge:1,phase:1}
      this.frame=150*60-1;this.seq=63;this.next=152.4
      this.step()
    }
    rand(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0; return this.seed/4294967296}
    get radius(){return W*(.16+.02*(this.perks.area||0))}
    get edge(){return W*(this.perks.edge?.15:.13)}
    get core(){return W*.07}
    get water(){return W*(this.mod.wide?.05:.03)}
    get wind(){return W*(this.mod.reach?.31:.24)}
    get recipe(){return this.skills.length===2?pairKey(...this.skills):''}
    get pair(){return pairs[this.recipe]}
    resonate(){
      if(!this.mod.paired||this.fusionSeq===this.seq)return
      this.fusionSeq=this.seq;this.fusions++;this.fusionUntil=this.t+1.35
      this.sound('fusion')
    }
    fxAt(type,pos,life,data={}){
      this.fx.push({type,x:pos.x,y:pos.y,life,age:0,...data})
    }
    note(text,sub='',life=2){this.notice={text,sub,until:this.t+life}}
    schedule(delay,fn){this.events.push({t:this.t+delay,fn})}
    draft(kind){
      this.mode='choice'; this.sound('choice'); this.draftAt=this.t; this.offer=kind
      if(kind==='perk'){
        this.title='散修奇遇'; this.subtitle='斩妖 '+this.kills+' 只，择一件宝物'
        this.cards=['power','move','body'].map(group=>{
          let pool=perks.filter(a=>a[1]===group && (this.perks[a[0]]||0)<a[4])
          let [id,key,name,desc]=pool[Math.floor(this.rand()*pool.length)]||perks[8]
          return {id,key,name,desc}
        })
      }else if(kind===0||kind===1){
        this.title=kind?'兼修功法':'初入仙途'
        this.subtitle=kind?'已修'+skills[this.skills[0]][0]+'，两门进阶后发动合招':'六选一，决定你的走位'
        this.cards=Object.keys(skills).filter(k=>!this.mod[k]).map(key=>{
          const pair=kind?pairs[pairKey(key,this.skills[0])]:null
          return {key,name:skills[key][0],desc:skills[key][1],hint:pair?'合招 · '+pair[0]:'',fusion:pair&&pair[1]}
        })
      }else if(kind===2||kind===3){
        const key=this.skills[kind-2]
        this.title=skills[key][0]+' · 进阶'
        this.subtitle=kind===3?'领悟合招 · '+this.pair[0]:'选择一个分支'
        this.cards=branches[key].map(([id,name,desc])=>({id,key,name,desc}))
      }else{
        this.title='功法大成'; this.subtitle='择一门登峰造极，保留双修合招'
        this.cards=this.skills.map(key=>({key,name:skills[key][2],desc:skills[key][3],hint:skills[key][0]}))
      }
    }
    pick(i){
      if(this.mode!=='choice'||!this.cards[i])return
      const {key,id,name}=this.cards[i],p=this.p
      if(this.offer==='perk'){
        this.perks[id]=(this.perks[id]||0)+1
        if(id==='life'){p.max+=18;p.hp+=18}
        if(id==='save')p.save=true
        if(id==='heal'){if(p.hp===p.max)p.block=true; p.hp=Math.min(p.hp+25,p.max)}
      }else if(this.offer<2){
        this.skills.push(key);this.mod[key]=true
        if(key==='gold')p.shield=1
      }else if(this.offer<4){
        this.mod[id]=true
        if(this.offer===3)this.mod.paired=true
      }else this.master=key
      this.mode='play'; this.sound('borrow')
      // A kill reward can coincide with an elite entrance (notably at 96 s).
      if(this.offer==='perk'&&this.notice&&this.notice.until>this.t+.3){
        this.fxAt('number',p,.9,{text:name,col:tint[key],size:15})
      }else if(this.offer===3)this.note(this.pair[0],this.pair[1],3.3)
      else this.note(name,this.offer<2?skills[key][4]:'',1.85)
      p.ifr=Math.max(.65,p.ifr)
    }
    harm(n,reason,thunder=false){
      const p=this.p
      const heavy=this.hard&&n>=10&&!thunder
      if((!thunder&&p.ifr>0&&(!heavy||this.t<(p.safeUntil||0)))||p.hp<=0)return
      if(heavy)p.safeUntil=this.t+1.05
      if(p.block){p.block=false;p.ifr=.8;return}
      if(thunder&&this.hurtNow)n=Math.max(0,n-this.hurtNow)
      if(!n)return
      this.hurtNow=n;p.hp-=n;p.hit=.28;p.ifr=1.05;this.lastHit=reason
      this.sound('hurt')
      this.fxAt('number',p,.7,{text:'−'+n,col:'#ff927e',size:19})
      if(p.hp<=0&&p.save){p.save=false;p.hp=15;p.ifr=2;this.note('护命符','保住一命')}
    }
    hit(e,n){
      if(e.hp<=0)return
      if(e.armored)n=Math.max(1,Math.round(n*.15))
      else if(e.guarding||e.shell)n=Math.max(1,Math.round(n*.33))
      e.hp-=n;e.hit=.15
      this.enrage(e)
      // Multiple sources can land on the same boss in a single frame.
      if(e.big){
        if(e.damageFrame!==this.frame){
          this.fxAt('number',e,.57,{text:'0',col:'#fff2c1',size:15})
          e.damageNumber=this.fx[this.fx.length-1];e.damageFrame=this.frame
        }
        e.damageNumber.text=String(Number(e.damageNumber.text)+n)
      }
      if(e.hp>0)return
      this.kills++;this.combo++; this.best=Math.max(this.combo,this.best)
      this.fxAt('burst',e,.4,{seed:this.kills,col:e.big?'#ffcb6d':'#bbffe2'})
      if(this.combo===5)this.sound('kill')
      this.defeatedFoe(e)
    }
    ai(dt){
      const p=this.p,L=this.lock
      for(const e of this.enemies){
        e.age+=dt;e.hit-=dt;e.wait-=dt;e.stop-=dt
        const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||.1,k=e.kind
        if(e.hp<=0)continue
        if(d>510&&!e.big){e.gone=true;continue}
        if(e.big&&!e.boss&&e.age>38){e.gone=true;continue}
        if(e.shell&&e.stop<=0)e.shell=false
        if(e.egg&&this.t>=e.egg.until)this.hatch(e,false)
        if(Math.abs(dx)>1)e.face=dx>0?1:-1
        const prev=this.arts.sigil?{x:e.x,y:e.y}:null
        let vortex=null
        if(e.stop<=0&&!e.egg){
          const lure=L&&this.arts.lure(this,e)
          if(e.dash)this.advanceDash(e,dt)
          else if(lure){
            const ds=dist(e,lure)||1
            const amount=Math.min(1,e.spd*dt*(e.slowUntil>this.t?.4:1)/ds)
            e.x+=(lure.x-e.x)*amount;e.y+=(lure.y-e.y)*amount
            e.face=lure.x>=e.x?1:-1
          }else this.moveFoe(e,dx,dy,d,dt)
          if(L&&this.mod.wind&&!e.boss&&!e.dash&&e.stop<=0){
            vortex=this.arts.vortex(this,e)
            const l=vortex?dist(e,vortex):0
            if(l>1){
              const pull=(L.strong?114:46)*(e.big?.33:1)
              const fac=Math.min(1,pull*dt/l)
              e.x+=(vortex.x-e.x)*fac;e.y+=(vortex.y-e.y)*fac
            }
          }
        }
        // Soft separation keeps the horde legible without blocking the hero.
        if(!e.big && !e.fuse && !e.dash && e.stop<=0 && !vortex){
          for(const other of this.enemies){
            if(other===e)break
            const ax=e.x-other.x,ay=e.y-other.y,q=ax*ax+ay*ay
            if(q>0&&q<256){const push=dt*(16/Math.sqrt(q)-1)*4;e.x+=ax*push;e.y+=ay*push}
          }
        }
        if(prev)this.arts.edgeHit(this,e,prev)
        if(p.beast>0&&e.ram!==this.seq&&near(p,e,e.r+19)){
          e.ram=this.seq;this.hit(e,160)
        }
        const charge=e.dash&&e.dash.wait<=0
        const guarded=p.shield>=1&&L&&near(p,L,this.core)
        if(!e.egg&&!e.fuse&&!(e.dash&&e.dash.leap)&&e.hp>0&&e.age>.32&&near(p,e,e.r+(e.big?3:0))&&
          (charge||(!guarded&&p.beast<=0&&p.phase<=0))){
          this.harm(charge?(this.hard?(k==='bull'?16:10):8):e.big?6:2,stats[k][0])
        }
      }
      this.projectiles(dt)
    }
    waterStep(dt){
      const p=this.p,t=this.t,trail=this.trail
      while(trail.length&&trail[0].t<t-4)trail.shift()
      if(!trail.length||dist(p,trail[trail.length-1])>=5||t-trail[trail.length-1].t>.14){
        if(this.master==='rain'&&this.poolRound!==this.seq&&
          trail.some((pt,i)=>pt.t<t-1&&near(p,pt,11)&&trail.slice(i+1).some(q=>!near(p,q,26)))&&
          !this.pools.some(q=>near(p,q,42))){
          this.pools.push({x:p.x,y:p.y,t:t+4.8});this.poolRound=this.seq
          if(this.pools.length>2)this.pools.shift()
        }
        trail.push({x:p.x,y:p.y,t})
      }
      this.pools=this.pools.filter(pool=>pool.t>t)
      if(this.pools.length&&this.frame%36===0){
        for(const e of this.enemies)if(this.pools.some(q=>near(q,e,39)))this.hit(e,35)
      }
    }
    flood(trail,damage,pond,sigil,wet,reverse=false){
      this.fxAt('water',this.p,.38,{trail,pond,reverse})
      for(const e of this.enemies){
        if(e.hp<=0)continue
        if((pond&&near(e,pond,62.4))||(sigil&&inside(sigil,e))||trail.some(pt=>near(pt,e,this.water+e.r*.45))){
          if(wet)wet.add(e)
          this.hit(e,damage)
        }
      }
    }
    aim(){
      this.sound('lock')
      const L=this.lock={x:this.p.x,y:this.p.y}
      if(this.mod.paper)this.arts.lock(this,L)
      const b=this.big
      if(b&&b.boss)this.bossAim(b,L)
    }
    storm(){
      this.surges++
      const struck=new Set()
      let from={x:this.p.x,y:this.p.y}
      for(let j=0;j<9;j++){
        this.schedule(.08+j*.11,()=>{
          let best=null,score=Infinity
          for(const e of this.enemies){
            if(e.hp<=0||struck.has(e)||Math.abs(e.x-this.p.x)>186||Math.abs(e.y-this.p.y)>248)continue
            const value=dist(from,e)-(e.big?500:0)
            if(value<score){best=e;score=value}
          }
          if(!best)return
          struck.add(best)
          this.fxAt('chain',from,.32,{tx:best.x,ty:best.y-9,sky:j%3===0,seed:j})
          this.hit(best,105);this.sound('chain')
          from={x:best.x,y:best.y}
        })
      }
    }
    spark(origin,targets,fan){
      let target=null,score=Infinity
      for(const e of this.enemies){
        if(e.hp<=0||Math.abs(e.x-this.p.x)>205||Math.abs(e.y-this.p.y)>292)continue
        const times=targets.get(e)||0
        if(fan&&times>=2)continue
        const val=dist(origin,e)+times*500-(e.big&&this.perks.pin&&!fan?2000:0)
        if(val<score){target=e;score=val}
      }
      if(!target)return
      const hits=targets.get(target)||0
      this.fxAt('spark',origin,.28,{tx:target.x,ty:target.y-10,fan})
      targets.set(target,hits+1)
      this.hit(target,fan?60:(hits?30:60)+(target.big&&this.perks.pin?12:0))
      if(!fan)this.sound('spark')
    }
    strike(){
      const L=this.lock,p=this.p,m=this.mod,d=dist(p,L)
      const core=d<this.core,catching=core&&p.shield>=1,borrow=catching||(!core&&d<=this.edge)
      const surge=borrow&&(this.borrows+1)%3===0
      this.seq++;this.combo=0
      this.fxAt('lightning',L,.48,{radius:this.radius,seed:this.seq,catching,surge})
      this.sound('thunder');this.shake=surge?4.8:catching?4:2.4
      const arts=this.arts
      if(m.stars)arts.place(this,L)
      let fans=0
      const range=(m.wall?.30:.23)*W
      const count=this.enemies.filter(e=>e.hp>0&&near(e,L,range)).length
      const add=m.paired&&m.wind&&m.gold?15*Math.min(6,count):0
      const fanHits=new Map()
      this.tideCounter(L,borrow)
      this.ignite(L)
      for(const e of this.enemies){
        if(!e.big&&near(e,L,this.wind)){
          if(m.bind)e.stop=Math.max(e.stop,.6)
          else if(m.wind&&m.cord&&m.paired)e.stop=Math.max(e.stop,.5)
        }
        if(e.hp<=0||!near(e,L,this.radius+e.r*.32))continue
        if(m.stack)e.mainStrike=this.seq
        const bonus=this.counter(e,L,borrow)
        this.hit(e,100+20*(this.perks.power||0)+(m.bind&&e.big?60:0)+bonus)
        if(this.master==='wind'&&e.hp<=0&&!e.big&&fans<6){
          const origin={x:e.x,y:e.y};this.schedule(.1+.05*fans++,()=>this.spark(origin,fanHits,true))
        }
      }
      if(L.dolls)arts.secondaries(this,L)
      const wet=m.rain&&m.cord&&m.paired?new Set():null
      if(m.rain){
        const trail=this.trail.slice()
        const pond=m.paired&&m.wind&&trail.some(pt=>pt.t<=this.t-1.75&&near(pt,L,this.wind))?L:null
        const waterField=arts.sigil&&arts.sigil.water?arts.sigil:null
        const reverse=m.paired&&L.dolls&&trail.some(q=>near(q,L.dolls[0],this.water))
        if(pond||reverse||m.paired&&catching)this.resonate()
        this.flood(trail,80+(m.paired&&catching?70:0),pond,waterField,wet)
        if(reverse)this.flood(trail.slice().reverse(),50,null,null,null,true)
        if(pond){
          this.shots=this.shots.filter(s=>!near(s,L,this.wind))
          for(const e of this.enemies)if(e.big&&near(e,L,this.wind))this.hit(e,55)
        }
        if(m.echo)this.schedule(.6,()=>this.flood(trail,50,pond,waterField,wet))
      }
      if(m.stars)arts.detonate(this,L)
      if(catching){
        this.catches++;p.shield=0;p.phase=.15
        if(this.master==='gold')p.beast=1.2
        this.fxAt('wave',L,.54,{radius:range})
        for(const e of this.enemies)if(near(e,L,range))this.hit(e,100+add)
        if(add)this.resonate()
        if(m.paired&&L.dolls){
          const q=L.dolls[0],r=.18*W
          this.fxAt('wave',q,.53,{radius:r})
          for(const e of this.enemies)if(near(e,q,r))this.hit(e,70)
          this.resonate()
        }
        if(m.wall)this.shots=this.shots.filter(s=>!near(s,L,range))
      }
      if(m.cord)arts.windUp(this,L,catching,wet)
      if(borrow){
        this.borrows++;this.sound(surge?'surge':catching?'shield':'borrow')
        if(surge)this.storm()
        p.hp=Math.min(p.max,p.hp+2)
        if(this.perks.phase)p.phase=.8
        const targets=new Map()
        for(const delay of [.2,.6,1])this.schedule(delay,()=>this.spark(p,targets,false))
      }else if(core&&this.seq>2)this.harm(12,'天雷',true)
      const result=surge?'九霄雷暴':catching?'金身接雷':borrow?'借雷成功':core?(this.seq<=2?'初入护佑':'误入雷心'):'避雷'
      this.result={text:result,good:borrow,bad:core&&!catching&&this.seq>2,until:this.t+1.18}
      this.next=1.2+2.4*this.seq;this.lock=null
    }
    step(x=0,y=0){
      if(this.mode!=='play')return
      const dt=DT,t=this.t=(++this.frame)/60,p=this.p
      this.hurtNow=0
      for(const prop of ['ifr','phase','hit','beast'])p[prop]=Math.max(0,p[prop]-dt)
      this.shake=Math.max(0,this.shake-12*dt)
      this.fx=this.fx.filter(f=>(f.age+=dt)<f.life)
      const n=Math.max(1,Math.hypot(x,y))
      p.vx=x/n;p.vy=y/n;if(Math.abs(x)>.03)p.face=x>0?1:-1
      const move=dt*.34*W*(p.beast>0?1.35:1)*(1+.08*(this.perks.speed||0))
      p.x+=p.vx*move;p.y+=p.vy*move
      this.arts.walk(this,Math.hypot(p.vx,p.vy)*move)
      if(this.mod.rain)this.waterStep(dt)
      this.waves(dt)
      const remaining=this.next-t
      if(!this.lock&&remaining<=.75001)this.aim()
      if(this.lock&&this.mod.wind){
        if(!this.lock.cue&&remaining<=.63){this.lock.cue=true;this.sound('wind')}
        if(!this.lock.test&&remaining<=.45001){this.lock.test=true;this.lock.strong=near(p,this.lock,this.core)}
      }
      this.ai(dt)
      if(this.zones.length)this.hazards(dt)
      if(this.arts.shadow)this.arts.moveShadow(this)
      if(this.arts.cord)this.arts.cut(this)
      if(remaining<.00001)this.strike()
      if(this.events.length){
        const pending=this.events;this.events=[]
        for(const a of pending)if(a.t>t+.00001)this.events.push(a);else a.fn()
      }
      this.enemies=this.enemies.filter(e=>e.hp>0&&!e.gone)
      if(p.hp<=0){p.hp=0;this.mode='lost';this.sound('lose');return}
      if(t>=180||(this.training&&this.bossDead)){
        this.timedOut=(this.training||this.hard)&&!this.bossDead
        this.mode=this.timedOut?'lost':'won';this.sound(this.timedOut?'lose':'win');return
      }
      if(t>=timed[this.stage])this.draft(this.stage++)
      else if(this.kills>=rewards[this.reward]&&t>=24&&t<144&&t-this.draftAt>=10&&this.frame%144===0&&
        (!timed[this.stage]||timed[this.stage]-t>=9)){
        this.reward++;this.draft('perk')
      }
    }
    revive(){
      if(this.mode!=='lost'||this.training||this.revived||this.t>=180)return
      this.revived=true;this.p.hp=Math.ceil(this.p.max*(this.hard?.5:1));this.p.ifr=2.4;this.p.safeUntil=this.t+2.4;this.shots=[];this.zones=[];this.embers=[]
      if(this.lock&&this.lock.eye)delete this.lock.eye
      for(const e of this.enemies)if(e.fuse)e.gone=true
      this.enemies=this.enemies.filter(e=>!e.gone)
      this.mode='play';this.note('替身符生效','本局仅此一次')
    }
  }
  return {Game,...manual,stats,ranks,realms,W,DT,dist,inside}
})()
if(typeof module!=='undefined')module.exports=ThunderBattle

;
// An isolated training ground. A demonstration drives the same movement,
// lightning, enemy interaction and fusion checks as a player. It never calls
// strike(), places an eye or forces a discovery on the player's behalf.
const ThunderLesson=(()=>{
  const B=typeof module!=='undefined'?require('./battle.js'):ThunderBattle
  function starRoute(m){
    const route=[
      [0,-52,42],[.45,-52,42,'先在左下方定第一雷'],
      m.gold?[1.2,-52,42,'先接一次雷，消耗满盾']:m.paper?[1.2,-26,12,'从上方绕过，留下纸脚印']:
        [1.2,9,25,'横穿金环，拉开两个落点']
    ]
    if(m.paper)route.push([1.35,-17,-3,'从上方绕过，留下纸脚印'])
    if(m.rain)route.push([2.04,-52,42,'折回第一眼，补上一段新水迹'])
    route.push([2.85,52,42,m.paper?'从上方绕到右侧，让纸人补角':'在右下方定第二雷'],
      m.gold?[3.6,4,0,'跑出金环，给下一雷留出位置']:
      [3.6,26,17,m.paper?'纸人代替第三眼，两雷成阵':'踩入金环，留出第三个角'])
    if(!m.paper){
      route.push([5.25,0,-28,m.wind?'让底边贴住小妖，准备拖入阵中':'向上转弯，定下第三雷'],
        [6,0,8,m.cord?'瞄准粉色对边的中央':m.rain?'水路接回旧眼，整片阵面导电':'回到阵内，等第三雷落下'])
      if(m.cord)route.push([6.4,0,60,'向下穿过粉色阵边，拉响电索'])
      if(m.gold)route.push([6.5,0,31,'在阵内折返，加速充盾'])
    }
    return route
  }
  function routeFor(m){
    if(m.stars)return starRoute(m)
    const route=[[0,-78,24]]
    if(m.paper)route.push([1.35,-57,0,'先经过左侧妖群，留下纸脚印'])
    else if(m.rain)route.push([1.3,-8,0,'走过妖群脚下，铺一条导电水路'])
    else route.push([1.35,-26,13,m.gold?'满盾时主动靠近怪群':'将雷心留在怪群前方'])
    route.push([2.85,45,0,m.paper?'换到右边定雷，替身守住左边':m.wind?'回到怪群旁定雷，张开风眼':'把雷印放在妖群右侧'])
    if(m.gold)route.push([3.6,45,0,'满盾留在雷心，站稳接雷'])
    else{
      if(m.wind)route.push([3.17,45,0,'在雷心等半拍，增强吸力'])
      route.push([3.6,17,26,m.cord?'先借雷，落雷后继续移动':'走出雷心，在金环内借雷'])
    }
    if(m.cord)route.push(m.gold?[4.3,-26,0,'接雷后反向冲出，蓄力拔刀']:
      m.paper?[4,0,-18,'移到两道雷之间，双索合剪']:[4,-25,0,'落雷后向左横切，沿线扫怪'])
    return route
  }
  class Lesson extends B.Game{
    constructor(sound,index,build,realm,auto=true){
      super(sound,109,false,realm)
      this.equip(index,build)
      this.lesson=true;this.auto=auto;this.done=false
      this.route=routeFor(this.mod).map(([t,x,y,text])=>({frame:Math.round(t*60),x,y,text}))
      this.cursor=1
      const {x,y}=this.route[0]
      this.p.x=x;this.p.y=y;this.arts.path[0]={x,y}
      // Allow 1.5 s of genuine movement history before the first paper seal.
      if(!this.mod.stars){this.seq=1;this.next=3.6}
      const targets=this.mod.stars?
        [[0,16],[-24,18],[23,25],[-31,58],[34,58],[0,-36]]:
        [[-67,-9],[-36,9],[-8,0],[29,-9],[61,13],[91,-28]]
      for(const [u,v] of targets){
        const e=this.spawn(this.realm.roster[0],u,v)
        e.hp=e.max=50000;e.spd=0;e.wait=Infinity
        if(this.mod.stars&&v>50)e.stop=Infinity // Two rooted dummies outside the base edge.
      }
    }
    // The target dummies can be pulled and hit but cannot hurt the character.
    waves(){}
    harm(){}
    get waypoint(){return this.route[this.cursor]}
    step(x=0,y=0){
      if(this.done)return
      const goal=this.waypoint
      if(this.auto){
        const distance=(goal.frame-this.frame)*.34*B.W*B.DT*(this.p.beast>0?1.35:1)
        x=distance>0?(goal.x-this.p.x)/distance:0
        y=distance>0?(goal.y-this.p.y)/distance:0
      }
      super.step(x,y)
      if(this.frame>=goal.frame&&this.cursor+1<this.route.length)this.cursor++
      if(this.fusions&&!this.finish){
        // Hold the actual impact on screen. The moving shield needs a longer
        // follow-through to show both stages of its charge bar.
        this.impact=this.frame
        this.finish=this.impact+(this.mod.gold&&this.mod.stars?30:this.mod.cord?10:16)
      }
      this.done=!!(this.finish&&this.frame>=this.finish)||this.mode!=='play'
    }
  }
  return Lesson
})()
if(typeof module!=='undefined')module.exports=ThunderLesson

;
// 三境地貌以世界坐标取种，镜头折返时，每一块残砖都在原处。
const ThunderTerrain = (() => {
  const TAU = Math.PI * 2;
  const TILE = 272, PAD = 2, SIDE = TILE + PAD * 2, SCALE = 1.5;
  const tiles = new Map();
  const grass = ['#457458', '#497c65', '#477469', '#4f8063', '#63815c'];
  const jade = ['#365854', '#3b5d56', '#355553', '#36585a', '#405f58'];
  let stamp = 0;

  function randomAt(x, y, salt) {
    let a = Math.imul(x, 0x1f123bb5) ^ Math.imul(y, 0x54d2dda1) ^ salt;
    a = Math.imul(a ^ (a >>> 16), 0x7feb352d);
    a = Math.imul(a ^ (a >>> 15), 0x846ca68b);
    a ^= a >>> 16;
    return () => {
      a = (Math.imul(a, 1664525) + 1013904223) | 0;
      return (a >>> 0) / 4294967296;
    };
  }

  function poly(c, color, pts, y = 0) {
    c.beginPath();
    c.moveTo(pts[0], pts[1] + y);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i+1] + y);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  function dot(c, color, x, y, r) {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = color;
    c.fill();
  }

  function bloom(c, x, y, r, rgb, alpha) {
    const grad = c.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(' + rgb + ',' + alpha + ')');
    grad.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = grad;
    c.fillRect(x-r, y-r, 2*r, 2*r);
  }

  // Small tufts, curling bamboo leaves and wildflowers.
  function tuft(c, rng, size, flowers) {
    poly(c, 'rgba(12,38,40,.3)',
      [-size,1,-size*.42,-size*.27,size*.72,-size*.15,size,1,size*.18,size*.27]);
    const count = size > 8 ? 9 : 4;
    const hue = Math.floor(rng()*grass.length);
    for (let j = 0; j < count; j++) {
      const tilt = (j / (count-1) - .5) * 2 + rng()*.33 - .12;
      const x = size * tilt, y = size * (Math.abs(tilt)*.48 - .6 - rng()*.48);
      const foot = tilt * size * .23;
      c.beginPath();
      c.moveTo(foot, 0);
      c.quadraticCurveTo(x*.82 - size*.16, y*.72 - size*.12, x, y);
      c.quadraticCurveTo(x*.77 + size*.13, y*.62, foot, 0);
      c.fillStyle = j % 3 ? grass[(hue + j) % 5] : '#174341';
      c.fill();
      if (flowers && j % 3 === 1) {
        dot(c, '#ad904f', x, y, 1.8);
        dot(c, '#f4cd78', x-.55, y-.75, 1.25);
        dot(c, '#e5b65b', x+1.4, y, .85);
      }
    }
  }

  function rock(c, rng) {
    const w = rng()*8+5, h = w*(.55 + rng()*.4);
    poly(c, '#1b3c3e', [-w*1.12,0,-w*.5,-h,w*.7,-h*.72,w,-1,w*.5,2,-w*.56,3]);
    poly(c, '#325159', [-w,-2,-w*.5,-h,w*.6,-h*.76,w,-2,w*.4,0,-w*.5,1]);
    poly(c, '#446467', [-w*.93,-3,-w*.5,-h,w*.6,-h*.76,1,-h*.38]);
    poly(c, '#5e7b70', [-w*.93,-3,-w*.5,-h,w*.6,-h*.76,-w*.43,-h*.82]);
    if (rng() > .43) {
      dot(c, '#597c52', -w*.52,-h*.84,w*.23);
      dot(c, '#69895a', -w*.2,-h*.86,w*.16);
    }
  }

  function lamp(c) {
    bloom(c, 0,-17,62,'241,167,64',.17);
    poly(c, 'rgba(8,31,36,.46)',[-23,0,-7,-5,18,-4,12,4,-7,6]);
    poly(c, '#203e40', [-15,1,-12,-5,-6,-7,-4,-16,4,-16,6,-7,13,-5,15,1,0,4]);
    poly(c, '#45625e', [-14,0,-12,-5,0,-7,12,-5,13,0,0,2]);
    poly(c, '#678372', [-12,-5,0,-7,12,-5,0,-3]);
    poly(c, '#3e5652', [-6,-6,-4,-16,4,-16,6,-6,0,-4]);
    poly(c, '#607870', [-6,-6,-4,-16,0,-16,0,-4]);
    poly(c, '#213737', [-12,-16,-9,-19,-9,-31,9,-31,9,-19,12,-16,0,-12]);
    poly(c, '#e79c49', [-7,-27,-1,-26,-1,-17,-7,-19]);
    poly(c, '#f3c76c', [1,-26,7,-27,7,-19,1,-17]);
    poly(c, '#617058', [-12,-16,0,-14,12,-16,0,-12]);
    poly(c, '#193a3b', [-17,-27,-11,-29,-3,-38,0,-44,3,-38,11,-29,17,-27,0,-23]);
    poly(c, '#59766a', [-17,-29,-10,-31,0,-39,10,-31,17,-29,0,-25]);
    poly(c, '#355552', [0,-39,10,-31,17,-29,0,-25]);
    poly(c, '#779273', [-16,-29,0,-26,17,-29,0,-24]);
    dot(c, '#849876', 0,-39,2.7);
    bloom(c, 0,-22,17,'255,185,70',.36);
  }

  function seal(c, rng) {
    // Weathered octagon, recessed yin-yang and eight broken inscriptions.
    c.save();
    c.scale(1,.79);
    c.rotate(-.15);
    for (let i = 0; i < 8; i++) {
      c.rotate(TAU/8);
      const ring = [-26,-65,-22,-71,18,-71,27,-66,20,-49,-20,-49];
      poly(c, '#193e40', ring, 3);
      poly(c, jade[Math.floor(rng()*5)], ring);
      poly(c, '#537266', [-26,-65,-22,-71,18,-71,27,-66,15,-69,-21,-69]);
      if (i === 0 || i === 5 || i === 7) {
        poly(c, '#244843', [11,-72,15,-72,9,-67,10,-61,6,-53,8,-62,7,-67]);
      }
      c.fillStyle = '#213f40';
      for (let j = 0; j < 3; j++) {
        c.fillRect(-9,-66+5*j,7,2.8);
        c.fillRect(2,-66+5*j,7,2.8);
        if (i & (1 << j)) c.fillRect(-2,-66+5*j,4,2.8);
      }
    }
    dot(c, '#234444',0,0,51);
    dot(c, '#385a56',0,0,48);
    dot(c, '#274846',0,0,38);
    dot(c, '#375956',0,0,36);
    dot(c, '#526f60',0,0,32);
    c.beginPath();
    c.arc(0,0,32,-Math.PI/2,Math.PI/2);
    c.arc(0,16,16,Math.PI/2,-Math.PI/2);
    c.arc(0,-16,16,Math.PI/2,-Math.PI/2,true);
    c.fillStyle = '#284b48';
    c.fill();
    dot(c,'#284b48',0,-16,5);
    dot(c,'#526f60',0,16,5);
    for (let j = 0; j < 4; j++) {
      c.rotate((rng()+1)*1.35);
      for (let i = 0; i < 14; i++) {
        dot(c, i%3 ? '#365949' : '#4c7051', 66+rng()*9, rng()*36-18, rng()*6+1);
      }
    }
    c.restore();
  }

  // A few old winding paths survive in the grass. Their geometry spans tile boundaries.
  function roadX(col, y) {
    return 548*col - 68 + 105*Math.sin((y+116)*.008 + col*2.2) + 19*Math.sin(y*.016+col*1.8);
  }

  function relics(c, l, t, r, b) {
    for (let col = Math.ceil((l-220)/548); col <= Math.floor((r+350)/548); col++) {
      for (let row = Math.floor((t-28)/25); row <= Math.ceil((b+28)/25); row++) {
        const rng = randomAt(col,row,6121);
        const y = row*25 + rng()*5, x = roadX(col, y);
        if (x < l-60 || x > r+60 || rng() < .2) continue;
        c.save();
        c.translate(x+rng()*10-5,y);
        c.rotate((roadX(col,y-10)-roadX(col,y+10))*.018 + rng()*.2-.1);
        for (let half = -1; half <= 1; half+=2) {
          if (rng() < .2) continue;
          const w = 20+rng()*15, h = 8+rng()*4;
          const tile = [2,-h,w-5,-h-1,w,-h+4,w-1,h-5,w-6,h,6,h-1,2,h-5];
          c.save();
          c.scale(half, 1);
          poly(c, '#204140',tile,2);
          poly(c, jade[Math.floor(rng()*5)],tile);
          poly(c, '#4d6b63',[2,-h,w-5,-h-1,w,-h+4,w-6,-h+1]);
          dot(c, '#34564a', w-2, h-2, 5);
          dot(c, '#45694f', w-5, h-5, 3);
          c.restore();
        }
        c.restore();
      }
      for (let k = Math.ceil((t-290)/584); k <= Math.floor((b+290)/584); k++) {
        const rng = randomAt(col,k,173);
        const y = k*584 - 120 + ((col || k) ? rng()*160-80 : 0);
        const x = roadX(col,y);
        if (x > l-95 && x < r+95 && y > t-80 && y < b+80) {
          c.save(); c.translate(x,y); seal(c,rng); c.restore();
        }
        const ly = y+244, lx = roadX(col,ly) + ((col+k)%2 === 0 ? 99 : -88);
        if (lx > l-70 && lx < r+70 && ly > t-72 && ly < b+88) {
          c.save(); c.translate(lx,ly); lamp(c); c.restore();
        }
      }
    }
  }

  function scatter(l,t,r,b,sx,sy,pad,key,paint) {
    for (let j = Math.floor((t-pad)/sy); j <= Math.floor((b+pad)/sy); j++) {
      for (let i = Math.floor((l-pad)/sx); i <= Math.floor((r+pad)/sx); i++) {
        const rng = randomAt(i,j,key);
        const x = (i+rng())*sx, y = (j+rng())*sy;
        if (x >= l-pad && x <= r+pad && y >= t-pad && y <= b+pad) paint(x,y,rng);
      }
    }
  }

  function valley(c,l,t,w,h,detail) {
    const r = l+w, b = t+h;
    c.save();
    c.translate(-l,-t);
    c.fillStyle = '#23484a';
    c.fillRect(l,t,w,h);
    scatter(l,t,r,b,155,110,168,151,(x,y,rng) => {
      bloom(c,x,y,145+rng()*20,rng()>.42 ? '74,125,80' : '13,36,62', .33);
    });
    scatter(l,t,r,b,71,44,76,951,(x,y,rng) => {
      const color = rng()>.52 ? 'rgba(138,174,101,.049)' : 'rgba(9,36,49,.09)';
      c.save();
      c.translate(x,y);
      c.scale(.6+rng()*.8, .65+rng()*.7);
      poly(c,color,[-48,4,-34,-8,-24,-9,-26,-13,4,-21,30,-17,24,-10,49,-13,
        45,-2,24,8,27,11,-3,16,-26,13,-17,5]);
      c.restore();
    });
    relics(c,l,t,r,b);
    if (detail) {
      scatter(l,t,r,b,15,13,14,841,(x,y,rng) => {
        const size = 1+rng()*3;
        poly(c,rng()>.5 ? 'rgba(137,173,111,.16)' : 'rgba(9,35,43,.18)',
          [x,y,x+size,y-size*.8,x+size*1.5,y-size*.6,x+size*.5,y+.3]);
        if (size > 2.8) dot(c,'rgba(158,181,129,.16)',x-3,y-2,.86);
      });
    }
    scatter(l,t,r,b,57,43,35,732,(x,y,rng) => {
      c.save();
      c.translate(x,y);
      const p = rng();
      if (p < .13) {
        rock(c,rng);
        c.translate(10,2);
        tuft(c,rng,6,false);
      } else {
        tuft(c,rng, p>.75 ? 10+rng()*7 : 3+rng()*5, p>.915);
      }
      c.restore();
    });
    c.restore();
  }

  // Cracks, drifts and lava channels are decorations. Red telegraphs are drawn
  // by the encounter renderer only, so decorative rivers never inflict a hit.
  function stroke(c,color,width,points){
    c.beginPath();c.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
    c.lineWidth=width;c.strokeStyle=color;c.stroke()
  }
  function crystal(c,height,lean){
    c.save();c.rotate(lean)
    const h=height, w=.23*h
    poly(c,'#153756',[-w,0,-w*1.1,-h*.6,0,-h,w,-h*.72,w,0,0,3])
    poly(c,'#598db1',[-w,0,-w,-h*.61,0,-h,0,-h*.16])
    poly(c,'#92c5d6',[-w,-h*.61,0,-h,w,-h*.72,0,-h*.54])
    poly(c,'#3f6e97',[0,-h*.54,w,-h*.72,w,0,0,-h*.16])
    poly(c,'#c1e4e6',[-w,-h*.61,0,-h,-w*.36,-h*.66])
    c.restore()
  }
  function floe(c,rng){
    const w=21+rng()*23
    c.save();c.scale(w/40,w/40)
    const slab=[-40,1,-27,-12,-4,-9,10,-16,32,-8,40,5,16,15,-3,12,-10,17,-32,12]
    poly(c,'#173655',slab,4);poly(c,'#5f91ab',slab,2)
    poly(c,'#779eb8',slab)
    poly(c,'#a2c4d2',[-40,1,-27,-12,-4,-9,10,-16,32,-8,37,2,11,-6,-5,-2,-23,-6])
    poly(c,'#527da0',[-25,1,-5,-2,5,8,16,11,-2,8])
    if(rng()<.78){
      crystal(c,34+rng()*13,-.25)
      c.translate(10,0);crystal(c,20+rng()*11,.4)
      c.translate(-20,3);crystal(c,19,-.68)
      dot(c,'#88adc3',4,2,3.3)
      dot(c,'#b8d1dc',-4,1,2.4)
    }
    c.restore()
  }
  function snowSeal(c){
    c.save();c.scale(1,.8)
    dot(c,'#18395e',0,0,77);dot(c,'#537d9f',0,0,74)
    dot(c,'#20466f',0,0,72);dot(c,'#376a92',0,0,66)
    dot(c,'#264d74',0,0,63)
    c.rotate(.32)
    for(let j=0;j<6;j++){
      c.rotate(TAU/6)
      poly(c,'#5483a0',[-2,0,-4,-36,0,-60,4,-36,2,0])
      for(const s of [-1,1]){
        stroke(c,'#4e7ba0',3,[0,-27,s*20,-43,s*11,-39])
        stroke(c,'#4e7ba0',2,[0,-14,s*16,-27])
      }
      poly(c,'#6997b2',[-5,-68,0,-74,5,-68,0,-63])
      poly(c,'#37658c',[11,-18,25,-26,19,-12,11,-12])
    }
    dot(c,'#37638c',0,0,15);dot(c,'#6692b1',0,0,10)
    poly(c,'#345576',[0,-9,-6,0,0,9,6,0])
    c.restore()
  }
  function lake(c,l,t,r,b,detail){
    c.fillStyle='#1d4268';c.fillRect(l,t,r-l,b-t)
    scatter(l,t,r,b,173,129,146,45,(x,y,q)=>{
      bloom(c,x,y,145,q()>.53?'76,176,192':'20,30,93',.38)
    })
    scatter(l,t,r,b,114,66,116,187,(x,y,q)=>{
      c.save();c.translate(x,y)
      c.scale(.68+q()*.44,.7+q()*.5)
      poly(c,'rgba(146,216,255,.065)',[-98,6,-57,-19,-22,-15,3,-27,91,-21,58,0,80,4,9,25,-34,10,-66,14])
      stroke(c,'rgba(153,235,255,.19)',1.2,[-93,4,-56,-18,-22,-15,3,-27,94,-21])
      if(q()>.53){
        const path=[-78,8,-33,4,-11,-9,46,-16,71,-31]
        stroke(c,'rgba(13,39,80,.55)',2.5,path)
        stroke(c,'rgba(145,225,255,.34)',.86,path)
        stroke(c,'rgba(139,230,255,.32)',1,[-11,-9,12,2,57,3])
      }
      c.restore()
    })
    for(let j=Math.floor((t-220)/565);j<=Math.ceil((b+220)/565);j++){
      for(let i=Math.floor((l-125)/452);i<=Math.ceil((r+125)/452);i++){
        const x=i*452+Math.sin(j*2.33)*105,y=j*565-126
        if(x<l-90||x>r+90||y<t-80||y>b+80)continue
        c.save();c.translate(x,y);snowSeal(c);c.restore()
      }
    }
    scatter(l,t,r,b,164,168,64,71,(x,y,q)=>{
      if(q()<.22)return
      c.save();c.translate(x,y)
      bloom(c,0,0,60,'28,58,108',.32)
      floe(c,q);c.restore()
    })
    scatter(l,t,r,b,detail?29:72,29,31,51,(x,y,q)=>{
      c.save();c.translate(x,y)
      const n=q()
      if(n<.23){
        stroke(c,'#6598b0',.8,[-7,0,8,-2,15,-1])
        stroke(c,'#70a2bd',.75,[-1,3,7,2])
      }else if(n<.44){
        poly(c,'#649ab8',[-5,1,-1,-3,5,0,0,3]);poly(c,'#9fc1d4',[-5,1,-1,-3,5,0])
      }else dot(c,'rgba(167,219,245,.44)',0,0,1.2*q())
      c.restore()
    })
  }
  function fireSeal(c){
    c.save();c.scale(1,.81)
    dot(c,'#271d30',0,0,78)
    for(let i=0;i<12;i++){
      c.rotate(TAU/12)
      poly(c,'#573444',[-19,-74,16,-74,11,-52,-13,-52])
      poly(c,'#915047',[-19,-74,16,-74,15,-71,-17,-72])
      poly(c,'#8e4940',[-10,-68,9,-68,0,-56])
      poly(c,'#422936',[-8,-68,6,-68,0,-61])
      if(i%3===0)poly(c,'#bb5f36',[-8,-62,0,-73,8,-62,0,-55])
    }
    dot(c,'#955342',0,0,51);dot(c,'#432432',0,0,48)
    poly(c,'#9e4a38',[-29,-7,-18,-1,-11,-21,-8,-10,3,-40,18,-8,27,-16,28,9,20,25,0,35,-19,27,-28,13])
    poly(c,'#592c37',[-13,5,-5,8,3,-10,14,8,9,21,0,26,-9,22])
    c.restore()
  }
  function furnace(c,q){
    bloom(c,0,-20,55,'255,93,12',.32)
    poly(c,'#241c2a',[-19,0,-12,-12,-18,-22,17,-22,11,-12,19,0,1,5])
    poly(c,'#674047',[-13,0,-8,-11,8,-11,12,0,0,3])
    poly(c,'#a46444',[-18,-19,17,-19,13,-15,-14,-15])
    poly(c,'#bd6034',[-13,-20,-17,-33,-8,-30,-2,-47,6,-28,14,-35,10,-20])
    poly(c,'#f9a747',[-9,-20,-10,-29,-4,-27,-1,-39,4,-25,8,-29,8,-20])
    dot(c,'#ffb752',0,-6,2.1)
    dot(c,'#ffc369',-7,-41-q()*3,1.6)
  }
  function volcano(c,l,t,r,b,detail){
    c.fillStyle='#271e2b';c.fillRect(l,t,r-l,b-t)
    for(let j=Math.floor((t-48)/49);j<=Math.ceil((b+48)/49);j++){
      for(let i=Math.floor((l-74)/76);i<=Math.ceil((r+74)/76);i++){
        const x=i*76+(j&1)*38,y=j*49
        if(x<l-54||x>r+54||y<t-41||y>b+42)continue
        const q=randomAt(i,j,1247)
        c.save();c.translate(x,y)
        const u=q()*6,v=q()*5
        const slab=[-35,-16,-u,-31+v,36,-16,36-u,16,2,32,-34,15]
        poly(c,'#58303a',slab,2)
        poly(c,['#3c2b3b','#402e3c','#49313c','#392b39','#4c323d'][Math.floor(q()*5)],slab)
        poly(c,'#5c3d49',[-35,-16,-u,-31+v,36,-16,3,-25+v])
        poly(c,'#322333',[-34,12,2,27,34-u,12,36-u,16,2,32,-34,15])
        if(q()>.48)stroke(c,'#302332',1.8,[-31,-17,-12,-15,-3,-6,12,-1])
        c.restore()
      }
    }
    // Continuous fissures use the same phase on neighboring tiles.
    for(let n=Math.floor((l-215)/420);n<=Math.ceil((r+215)/420);n++){
      const points=[]
      for(let j=Math.floor((t-88)/42);j<=Math.ceil((b+88)/42);j++){
        const y=j*42,x=n*420+158+62*Math.sin(y*.011+2.3*n)+randomAt(n,j,721)()*37-20
        points.push(x,y)
      }
      stroke(c,'rgba(121,48,29,.44)',32,points)
      stroke(c,'#321e2a',22,points)
      stroke(c,'#7e372d',12,points)
      stroke(c,'#b24f2c',5.6,points)
      stroke(c,'#de7a39',1.5,points)
      for(let k=2;k<points.length;k+=2){
        const x=points[k],y=points[k+1],side=y%84?1:-1
        const line=[x,y,x+side*16,y-2,x+side*23,y+6,x+side*46,y+8]
        stroke(c,'#642b2e',4,line);stroke(c,'#a34c2d',1,line)
        if(side<0)bloom(c,x,y,41,'222,85,13',.28)
      }
    }
    for(let j=Math.floor((t-200)/541);j<=Math.ceil((b+200)/541);j++){
      for(let i=Math.floor((l-100)/420);i<=Math.ceil((r+100)/420);i++){
        const x=i*420-10,y=j*541-132
        if(x<l-91||x>r+91||y<t-75||y>b+75)continue
        c.save();c.translate(x,y);fireSeal(c);c.restore()
      }
    }
    scatter(l,t,r,b,265,235,64,61,(x,y,q)=>{
      c.save();c.translate(x,y);furnace(c,q);c.restore()
    })
    scatter(l,t,r,b,detail?40:82,32,22,709,(x,y,q)=>{
      c.save();c.translate(x,y)
      const size=q()*.8+.29;c.scale(size,size)
      if(q()>.49){
        poly(c,'#231e2a',[-10,1,-4,-9,5,-7,9,0,3,3])
        poly(c,'#643a43',[-10,1,-4,-9,5,-7,0,-3])
        poly(c,'#8e5247',[-10,1,-4,-9,1,-8,-4,-6])
      }else{
        dot(c,'#994934',1,2,1.5);dot(c,'#cd7442',-4,-2,1.1)
      }
      c.restore()
    })
  }
  function paint(c,l,t,w,h,detail,realm){
    if(!realm)return valley(c,l,t,w,h,detail)
    c.save();c.translate(-l,-t)
    c.lineJoin='round';c.lineCap='round'
    if(realm===1)lake(c,l,t,l+w,t+h,detail)
    else volcano(c,l,t,l+w,t+h,detail)
    c.restore()
  }

  // Reuse the least recently seen surface. A two-unit bleed prevents transparent
  // seams at fractional camera offsets, even when the display DPR isn't integral.
  function tileAt(i,j,makeCanvas,realm) {
    const key = realm + ':' + i + ',' + j;
    let item = tiles.get(key);
    if (!item) {
      if (tiles.size >= 18) {
        let oldest;
        for (const candidate of tiles.values()) {
          if (candidate.stamp < stamp && (!oldest || candidate.stamp < oldest.stamp)) oldest = candidate;
        }
        if (oldest) {
          tiles.delete(oldest.key);
          item = oldest;
        }
      }
      if (!item) {
        const canvas = makeCanvas(SIDE*SCALE, SIDE*SCALE);
        if (!canvas) return null;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;
        item = {canvas,ctx};
      }
      item.ctx.save();
      item.ctx.scale(SCALE,SCALE);
      paint(item.ctx, i*TILE-PAD, j*TILE-PAD, SIDE, SIDE, true, realm);
      item.ctx.restore();
      item.key = key;
      tiles.set(key,item);
    }
    item.stamp = stamp;
    return item.canvas;
  }

  function draw(ctx,left,top,w,h,time,makeCanvas,realm=0) {
    ctx.save();
    stamp++;
    let cached = !!makeCanvas;
    if (cached) {
      outer: for (let j=Math.floor(top/TILE); j*TILE<top+h; j++) {
        for (let i=Math.floor(left/TILE); i*TILE<left+w; i++) {
          const surface = tileAt(i,j,makeCanvas,realm);
          if (!surface) { cached=false; break outer; }
          ctx.drawImage(surface,i*TILE-PAD-left,j*TILE-PAD-top,SIDE,SIDE);
        }
      }
    }
    if (!cached) paint(ctx,left,top,w,h,false,realm);
    const shade = ctx.createRadialGradient(w*.5,h*.5,w*.25,w*.5,h*.5,h*.59);
    shade.addColorStop(0,'rgba(10,25,38,0)');
    shade.addColorStop(1,'rgba(8,23,40,.43)');
    ctx.fillStyle = shade;
    ctx.fillRect(0,0,w,h);
    if(realm){
      const snow=realm===1
      const wind=14*time,drift=time*(snow?26:-39)
      scatter(left-wind,top-drift,left+w-wind,top+h-drift,68,86,23,realm*117,(x,y,q)=>{
        const phase=time*(.82+q())+TAU*q()
        x+=wind+11*Math.sin(phase)-left
        y+=drift+7*Math.cos(phase*.75)-top
        ctx.globalAlpha=.48+.32*Math.cos(phase)
        if(snow)dot(ctx,'#d1f6ff',x,y,.6+q()*1.45)
        else{
          stroke(ctx,'#f98946',1.2,[x-1.8,y+3,x,y])
          dot(ctx,'#ffc55f',x,y,1)
        }
      })
    }else scatter(left,top,left+w,top+h,141,155,29,226,(x,y,rng)=>{
      const phase = time*(.7+rng()*.5) + TAU*rng();
      const a = .38 + .32*Math.cos(phase*1.56);
      x += 13*Math.sin(phase) - left;
      y += 8*Math.cos(phase*.75) - top;
      bloom(ctx,x,y,8,'237,212,89',a*.3);
      dot(ctx,'rgba(255,239,151,' + a + ')',x,y,1.05);
    });
    ctx.restore();
  }
  return {draw};
})();

if (typeof module !== 'undefined') module.exports = ThunderTerrain;

;
// 附加妖怪的墨线与主角一致。局部画布原点是脚底，朝右。妖谱和实战共用动作。
function ThunderCreatures({trace,oval,line,flash,seal,starAt,INK,LIGHT,GOLD,RED}) {
  const {sin,cos,abs}=Math
  const frost='#dbffff',aqua='#4be8ee',fire='#ff7833',cream='#fff0ca',deep='#34264c'
  const shape=(c,fill,...parts)=>trace(...parts)(c,fill)
  function both(c,fn){
    for(const i of [-1,1]){c.save();c.scale(i,1);fn(i);c.restore()}
  }
  function angry(c,x,y,w,col=LIGHT){
    line(c,x-w,y-1,x-w*.45,y+.7,col,w*.34)
    line(c,x+w*.45,y+.7,x+w,y-1,col,w*.34)
  }
  function bead(c,x,y,r,color){
    oval(c,x,y,r,r,color,INK,1.2)
    oval(c,x-r*.28,y-r*.32,r*.32,r*.32,'#fff')
  }
  const plume=trace([-3,-6],[-21,-4,-23,-15,-18,-26],[-14,-16,-3,-20,-3,-6])
  const whiteTip=trace([-18,-25],[-15,-19,-12,-19],[-15,-15],[-16,-17],[-19,-13],[-20,-19,-18,-25])
  const foxHead=trace([-7,-17],[-10,-25],[-2,-21],[5,-21],[12,-26],[11,-15],[15,-11],[3,-4],[-10,-10])
  function fox(c,b,h){
    oval(c,-5+3*b,-2,4,2,INK);oval(c,6-3*b,-2,4,2,INK)
    c.translate(0,-abs(b)*2)
    c.save();c.rotate(.21*b)
    plume(c,'#21bc93');whiteTip(c,'#dcffd7',null);c.restore()
    oval(c,-1,-9,9,6,'#136861',INK)
    foxHead(c,h?cream:'#56dd9d')
    trace([-8,-11],[-2,-12,2,-9],[7,-13,13,-11],[3,-5])(c,cream,null)
    angry(c,2,-13,7,deep)
    oval(c,3,-8.5,1.8,1.2,deep)
    starAt(c,2,-18,3,RED)
    line(c,-5,-6,7,-5,RED,2);bead(c,4,-4,1.65,GOLD)
  }
  function drummer(c,b,h){
    c.translate(0,-abs(b))
    both(c,i=>{
      oval(c,7,-21,4,4,'#a15734',INK)
      oval(c,6+b*i*2,-2,3,2,INK)
    })
    oval(c,0,-16,10,8,h?LIGHT:'#de8b42',INK)
    oval(c,.6,-15,8,4.6,'#542939')
    angry(c,0,-16.5,6)
    oval(c,0,-7,10.3,7,RED,INK)
    oval(c,1,-7,7.5,6.6,cream,'#9b4923',1)
    trace([2,-11],[-2,-6],[3,-7],[0,-3])(c,null,'#c84921',1.9)
    both(c,i=>{
      const y=-14+b*i*5
      line(c,11,-4,10,y,INK,3);line(c,11,-4,10,y,GOLD,1.5)
      bead(c,10,y,2.35,RED)
    })
  }

  const fin=trace([-7,-12],[-17,-20],[-15,-12],[-18,-6],[-7,-8])
  const sail=trace([-9,-15],[-9,-20,-6,-25],[1,-19],[3,-22],[7,-17],[5,-15])
  const fishSide=trace([-10,-10],[-6,-8,2,-14,11,-10],[6,-1,-5,-2,-10,-10])
  function fish(c,b,h){
    c.translate(0,-1.8*b-2);c.rotate(.12*b)
    c.save();c.rotate(.29*b)
    fin(c,'#fe987b');c.restore()
    sail(c,'#ffa568')
    oval(c,1,-11,11.3,7.8,h?cream:'#58ddff',INK,1.6)
    fishSide(c,'#e7fcfe',null)
    line(c,-5,-16,-3,-12,'#21709b',2.4)
    line(c,-1,-17,1,-14,'#21709b',1.8)
    bead(c,6,-12,3.8,LIGHT)
    oval(c,7,-12,1.6,2.5,INK)
    line(c,3,-16,8,-14,INK,1.5)
    line(c,10,-8,12,-9,INK,1.8)
  }
  const pincer=trace([0,1],[-5,0,-6,-5],[-5,-12],[0,-6],[5,-11],[7,0,0,1])
  function crab(c,b,h,w,e){
    const shell=e.guarding
    c.translate(0,-abs(b))
    both(c,i=>{
      for(let j=0;j<2;j++){
        const u=10+j*3+i*b
        line(c,6,-6,u,-6-j*2,INK,3)
        line(c,u,-6-j*2,u+2,-1-j*2,'#ffa35c',2)
      }
      oval(c,4,-14,3,5,LIGHT,INK)
      oval(c,4.5,-15,1.6,2.4,INK)
    })
    oval(c,0,-8,10,6.8,h?cream:'#f05547',INK)
    oval(c,0,-6,5.5,2.8,'#ffb964')
    both(c,i=>{
      line(c,7,-9,12,-13,RED,3)
      c.translate(shell?5.4:12,shell?-6:-12+b*1.45*i)
      c.rotate(shell?-.22:.16)
      pincer(c,h?'#fff5b6':'#ff7648')
      line(c,-3,-5,-3,-3,cream,1.6)
    })
    if(shell)line(c,0,-13,0,-8,GOLD,2)
  }
  const scallop=trace([-9,-7],[-17,-17,-10,-20],[-9,-26,-5,-24],
    [0,-29,5,-24],[10,-26,10,-20],[17,-17,9,-7])
  const chin=trace([-13,-9],[-3,-7,13,-9],[11,0,0,-1],[-10,-1,-13,-9])
  function clam(c,b,h){
    c.translate(0,-abs(b))
    c.save();c.scale(1,1+b*.088)
    scallop(c,h?'#f7dcff':'#ca80e6')
    for(let i=-2;i<=2;i++)line(c,i*1.6,-13,i*4.8,-22+Math.abs(i)*2,'#ffbff4',1.7)
    c.restore()
    oval(c,0,-10,12,6,'#542862',INK)
    bead(c,0,-12,6.5,frost);angry(c,1,-12,4.8,deep)
    chin(c,'#a79af8');line(c,-9,-7,8,-7,'#f9c4ff',1.6)
    flash(c,6,-18,2.4+b)
  }
  const jellyCap=trace([-12,-11],[-12,-29,12,-29,12,-11],[8,-6,4,-10],[0,-6,-4,-10],[-7,-6,-12,-11])
  const gleam=trace([-8,-16],[-6,-21,-2,-21])
  function jelly(c,b,h){
    c.translate(0,b*2-2.4)
    for(let j=-1;j<=1;j++){
      const x=j*6,u=x+2*sin(b+j)
      line(c,x,-11,u,-4,INK,4);line(c,x,-11,u,-4,'#8fbaf3',2.5)
      bead(c,u+b,-3.5+j*j,2,aqua)
    }
    jellyCap(c,h?cream:'#9284ff')
    gleam(c,null,frost,1.85)
    oval(c,.6,-14,7.5,4.4,'#493877')
    oval(c,-2.5,-14,1.6,2.2,aqua);oval(c,4,-14,1.6,2.2,aqua)
    starAt(c,4,-20,2.65,frost)
  }
  const barb=trace([0,-17],[19,-23],[11,-15],[5,-12])
  const shellBody=trace([-8,-10],[-13,-22,2,-24,8,-19],[16,-11,8,-7],[0,-4,-2,-11],[-7,-8,-4,-4],[-9,-3,-8,-10])
  function shrimp(c,b,h){
    c.translate(-1,-1+b*1.8)
    line(c,6,-17,-2,-26,GOLD,1);line(c,5,-17,-12,-24,GOLD,1)
    barb(c,aqua)
    for(let i=0;i<3;i++)line(c,2+i*2,-8,-1+i*2+b*2,-4,cream,1.5)
    shellBody(c,h?cream:'#ec8e68')
    shape(c,fire,[-6,-5],[-13,-7],[-14,-2],[-7,-1])
    for(let i=0;i<3;i++)line(c,-8+3*i,-14-i*2,-5+3*i,-12-i,'#973957',1.4)
    bead(c,7,-14,3.5,LIGHT);oval(c,8,-14,1.6,2.4,INK)
    line(c,3,-18,10,-16,INK,1.6)
  }
  const turtleShell=trace([-19,-11],[-19,-37,-5,-36],[0,-41],[5,-36],[20,-34,19,-11],[0,-3,-19,-11])
  const turtleShield=trace([-11,-28],[0,-35],[11,-28],[10,-18],[0,-12],[-11,-18])
  function turtle(c,b,h,w,e){
    c.translate(0,-abs(b)*1.65)
    both(c,i=>{
      oval(c,12+i*b*2.2,-6,6,5,'#45bca9',INK,2)
      line(c,11,-5,13,-3,LIGHT,2)
    })
    turtleShell(c,h?cream:'#186479',INK,2)
    both(c,()=>{
      line(c,8,-25,18,-26,'#43cdb6',2)
      line(c,9,-20,15,-14,GOLD,1.5)
    })
    turtleShield(c,'#2fa7a4',GOLD,1.8)
    starAt(c,0,-24,8,frost);bead(c,0,-24,3.2,aqua)
    oval(c,0,-11,20.6,4.4,'#ab7736',INK,1.9);line(c,-16,-12,17,-12,GOLD,2)
    if(e.shell){starAt(c,0,-24,13+b*3,LIGHT);return}
    oval(c,1,-12,10,9,'#79efc8',INK,1.8)
    angry(c,1,-14,7,deep);line(c,-2,-9,4,-9,INK,1.7)
    oval(c,1,-4,4,1.4,cream)
  }
  const wing=trace([0,0],[-12,-2,-25,-22],[-12,-20],[-15,-25],[-1,-18,5,-6])
  const neck=trace([-6,-11],[14,-14,-2,-35,12,-34])
  function crane(c,b,h){
    both(c,i=>{
      line(c,i*3,-11,i*6+b*i*2,-2,'#fbba69',1.8)
      line(c,i*6+b*i*2,-2,i*6+b*i*2+4,-2,'#ffcf83',1.65)
    })
    c.translate(0,b*1.1-1)
    neck(c,null,INK,10);neck(c,null,frost,6.5)
    oval(c,-2,-14,12.4,8.8,h?cream:'#e4f4ff',INK,1.8)
    c.save();c.translate(-5,-14);c.rotate(b*.36)
    wing(c,'#4864a7');c.scale(.78,.76);wing(c,frost,INK,1)
    line(c,-14,-14,-4,-8,aqua,2);c.restore()
    shape(c,GOLD,[13,-36],[29,-33],[14,-30])
    oval(c,11,-34,8.1,6.7,frost,INK,1.75)
    oval(c,10,-40,4.6,3.3,RED,INK,1.3)
    line(c,3,-33,14,-34,INK,4);oval(c,13,-34,1.25,1.25,GOLD)
    line(c,3,-25,9,-25,GOLD,2.5)
    flash(c,13,-42,2.4)
  }

  // 玄蛟盘卧成 S 形，金角、玉珠、长须随潮浮动。
  const coil=trace([-26,-28],[-37,-12,-20,-6,-2,-8],[29,-10,16,-31,0,-27],[-13,-24,-14,-33,-7,-39])
  const finTail=trace([-25,-16],[-41,-20,-37,-37],[-34,-33,-29,-31],[-29,-36,-24,-42],[-20,-34,-16,-26,-25,-16])
  const antler=trace([9,-51],[10,-62,19,-66],[17,-58],[29,-65],[24,-58],[30,-58],[27,-53,18,-53],[14,-48])
  const ruff=trace([11,-51],[25,-49,33,-54],[33,-44,24,-41],[32,-43],[29,-34,19,-33],[24,-29],[11,-26])
  const whisker=trace([7,-34],[24,-40,34,-16,38,-35])
  const jaw=trace([-14,-50],[-6,-57,6,-57,14,-50],[22,-47,18,-39], [14,-35,12,-35],[13,-27,6,-25],[-6,-25],[-14,-27,-13,-35],[-23,-40,-14,-50])
  function dragon(c,b,h,w,e){
    const skin=h?cream:'#47ddd7',crest=e.enraged?GOLD:'#a8f9ff'
    c.translate(0,-abs(b)*2)
    c.save();c.translate(0,3*b)
    finTail(c,'#41c4ee',INK,2);c.restore()
    coil(c,null,INK,17);coil(c,null,'#287fa2',13);coil(c,null,'#4ec9c8',7)
    for(let i=-2;i<=2;i++)line(c,7*i-2,-8,7*i,-5,cream,2.25)
    c.translate(1,-1+b*1.7)
    both(c,()=>{
      ruff(c,'#1775af',INK,2.1)
      line(c,16,-40,28,-47,aqua,3)
      line(c,13,-35,24,-38,'#539ada',2.4)
      antler(c,GOLD,INK,1.8)
      line(c,16,-55,23,-60,LIGHT,1.5)
    })
    jaw(c,skin,INK,2.1)
    both(c,i=>{
      shape(c,frost,[10,-35],[16,-32],[13,-25])
      shape(c,INK,[4,-43],[19,-49],[14,-40],[7,-39])
      line(c,8,-42,13,-44,crest,2.8)
      line(c,5,-47,16,-51,'#24779f',2.6)
      c.save();c.translate(0,i*b*2)
      whisker(c,null,INK,3.5);whisker(c,null,GOLD,1.8);c.restore()
    })
    oval(c,.5,-33,11,6.4,'#c3fff1',INK,1.8)
    oval(c,-4,-34,1.5,2.1,'#256580');oval(c,5,-34,1.5,2.1,'#256580')
    starAt(c,0,-51,7,crest);bead(c,0,-52,3.4,'#2775ca')
    bead(c,1,-20+b*1.5,6.5,aqua);flash(c,4,-23+b*1.5,4)
  }

  const flame=trace([0,0],[-10,-1,-7,-12],[-4,-8],[0,-12,-2,-21],[6,-16,5,-10],[8,-13],[10,-1,0,0])
  function blaze(c,x,y,size,b){
    c.save();c.translate(x,y);c.scale(size,size*(1+b*.11))
    flame(c,'#ff6126','#853044',1.6)
    c.scale(.58,.69);flame(c,GOLD,null)
    c.scale(.64,.56);flame(c,cream,null);c.restore()
  }
  const mouseTail=trace([-4,-5],[-23,-4,-11,-19,-18,-17])
  const snout=trace([-8,-14],[-3,-19,5,-16],[8,-11,13,-9],[14,-4,1,-3],[-11,-2,-8,-14])
  function rat(c,b,h,w){
    c.translate(0,-1-abs(b)*1.8)
    mouseTail(c,null,INK,3.6);mouseTail(c,null,fire,1.65);blaze(c,-17,-14,w?.61:.38,b)
    oval(c,-3,-2,4,2,deep);oval(c,5,-2,3,2,deep)
    oval(c,4,-17,5.2,5,'#be4a46',INK)
    snout(c,h?cream:'#bf5142')
    oval(c,-6,-16,6,6,'#e76750',INK)
    oval(c,-6,-16,3.4,3.45,'#ffb067')
    angry(c,4,-11,4.5,GOLD);oval(c,12,-7,2,1.7,INK)
    line(c,8,-5,9,-3,LIGHT,1.65)
  }
  function cracker(c,b,h,w,e){
    c.translate(0,-abs(b)*1.8);c.rotate(b*.14)
    line(c,0,-18,4+b*1.4,-25,INK,3);line(c,0,-18,4+b*1.4,-25,LIGHT,1)
    shape(c,h?LIGHT:'#e4383d',[-8,-20],[8,-20],[8,-3],[0,0,-8,-3])
    oval(c,0,-20,8,2.7,GOLD,INK)
    line(c,-7,-5,7,-5,GOLD,2.5)
    oval(c,0,-12,7.8,4.6,'#661e2c');angry(c,0,-12,6)
    line(c,-4,-3,-6,-1,INK,2.6);line(c,4,-3,6,-1,INK,2.6)
    if(e.fuse)blaze(c,4,-22,.7,b)
    else starAt(c,4+b*1.4,-25,4+b,GOLD)
  }
  const claw=trace([0,-6],[5,-14,12,-11],[8,-8],[14,-7],[9,0,0,-2])
  const sting=trace([-10,-20],[-5,-32,6,-24],[4,-19],[0,-22,-5,-19])
  function scorpion(c,b,h){
    c.translate(0,-abs(b)*1.1)
    c.save();c.rotate(.17*b)
    for(let j=0;j<5;j++)oval(c,-7-5*sin(j*.81),-8-j*3.6,3.7,3.9,'#ae5cad',INK)
    sting(c,'#f5713f');flash(c,3,-23,2.65);c.restore()
    for(let i=-1;i<=1;i++)line(c,i*3,-5,i*8+b,-1,INK,2.5)
    oval(c,1,-9,8.8,7,h?cream:'#894da3',INK)
    angry(c,3,-11,6,GOLD)
    both(c,i=>{
      c.translate(5,-1);c.rotate(b*i*.18);c.scale(.82,.72)
      claw(c,'#ec6b88')
    })
  }
  const darkWing=trace([1,-2],[-9,-4,-18,-18],[-7,-16],[-9,-19],[4,-16,5,-6])
  function crow(c,b,h){
    c.translate(0,-8+1.9*b)
    shape(c,RED,[-2,-7],[-13,-1],[-10,-7],[-16,-5],[-12,-13])
    oval(c,0,-8,9.6,6.8,h?cream:'#6a446c',INK)
    c.save();c.translate(-2,-7);c.rotate(b*.48)
    darkWing(c,'#663858');line(c,-9,-13,-2,-8,fire,2.4);line(c,-7,-9,-2,-6,GOLD,1.2);c.restore()
    shape(c,GOLD,[5,-13],[16,-9],[8,-7])
    oval(c,5,-12,6.4,6.4,h?cream:deep,INK)
    line(c,4,-13,9,-11,GOLD,2.6);line(c,2,-17,-1,-21,RED,2.8)
    line(c,5,-18,4,-22,fire,2.2)
  }
  const stone=trace([-11,-17],[-7,-25],[4,-27],[13,-22],[12,-7],[4,-3],[-7,-4],[-12,-10])
  function golem(c,b,h){
    both(c,i=>oval(c,6+i*b*2.4,-2,5.3,3.1,deep,INK))
    c.translate(0,-abs(b)*1.8)
    stone(c,h?'#be8170':'#63526b',INK,1.9)
    trace([-9,-17],[-6,-23],[4,-25],[8,-23],[-2,-22])(c,'#a88580',null)
    trace([-4,-26],[1,-19],[-2,-15],[4,-13],[1,-6])(c,null,fire,2.1)
    angry(c,1,-15,9,GOLD)
    both(c,i=>{
      c.translate(12,-10+b*i*2.1);c.rotate(.15)
      shape(c,'#483443',[-4,-5],[3,-5],[6,1],[5,7],[-2,6])
      line(c,-1,-3,3,-2,fire,1.5)
    })
  }

  function wheel(c,b,h,w,e,t){
    c.translate(0,-19+b)
    c.save();c.rotate(t*(w?10:3))
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4)
      shape(c,'#e75026',[-7,-14],[4,-24],[2,-16],[5,-16],[2,-11])
      line(c,0,-14,0,-19,GOLD,2.5)
    }
    oval(c,0,0,17,17,h?LIGHT:'#632938',INK,2)
    oval(c,0,0,15,15,null,fire,2.6)
    for(let i=0;i<6;i++){c.rotate(Math.PI/3);bead(c,0,-13,2,GOLD)}
    c.restore()
    oval(c,0,0,10.4,10.4,RED,INK,1.8)
    angry(c,0,-1,7,LIGHT)
    line(c,-3,4,3,4,INK,2)
    starAt(c,0,-7,3,GOLD)
  }
  const pot=trace([-15,-28],[-21,-14,-12,-8],[-6,-3,9,-6],[22,-12,15,-28])
  function kiln(c,b,h){
    both(c,i=>{
      oval(c,10+b*i*2,-5,5,5,'#9d522d',INK)
      oval(c,17,-21,5.8,7.5,null,INK,5.5)
      oval(c,17,-21,5.8,7.5,null,GOLD,2.5)
    })
    c.translate(0,b-1)
    pot(c,h?cream:'#a26842',INK,2)
    oval(c,0,-28,18,5,'#652e36',INK,1.8)
    blaze(c,-7,-26,.65,-b);blaze(c,7,-26,.72,b);blaze(c,0,-25,1.1,b)
    line(c,-16,-25,16,-25,GOLD,3.4)
    angry(c,0,-19,11,'#431e30')
    line(c,-8,-19,-5,-18,RED,1.6);line(c,5,-18,8,-19,RED,1.6)
    oval(c,0,-11,8.3,3.8,'#4d242f',INK)
    line(c,-5,-11,5,-11,fire,2.4)
    for(let j=-1;j<=1;j++)line(c,j*4,-14,j*4,-8,'#844334',1.2)
    seal(c,0,-17,0,.93)
  }

  const fireWing=trace([0,0],[14,-12,21,-13,39,-40],[39,-23,30,-17],
    [40,-20],[36,-7,26,-6],[34,-5],[24,5,16,4],[20,7],[9,12,0,6])
  const plumeEdge=trace([7,0],[13,-9,26,-13,36,-31],[32,-13,22,-9],[31,-11],[25,-4,16,-4],[22,-2],[9,4,7,0])
  const ribbon=trace([3,-31],[8,-8,31,-22,35,-5],[22,-10,17,-1,28,1],[4,4,8,-13,0,-17])
  const fireChest=trace([-11,-39],[-12,-20,-7,-17],[0,-8],[9,-18,12,-31,10,-39])
  const crest=trace([-9,-42],[-17,-54,-12,-61],[-7,-55,-6,-52],[-7,-63,1,-71],[0,-60,6,-56],[7,-63,14,-64],[11,-52,9,-47])
  const egg=trace([0,-51],[11,-50,22,-28,20,-17],[17,2,-18,2,-20,-17],[-22,-28,-10,-51,0,-51])
  function phoenix(c,b,h,w,e){
    if(e.egg){
      c.translate(0,-abs(b)*2)
      both(c,()=>blaze(c,14,-6,1.35,b))
      egg(c,h?LIGHT:'#f56d32',INK,2)
      c.save();c.scale(.84,.92);egg(c,'#b82e36',GOLD,2);c.restore()
      blaze(c,0,-13,1.42,b)
      if(e.egg.hits)trace([-16,-34],[-5,-26],[-9,-20],[5,-22],[4,-14],[15,-11])(c,null,LIGHT,3.2)
      return
    }
    c.translate(0,-4-b*2)
    both(c,i=>{
      c.save();c.rotate(.07*b*i)
      ribbon(c,'#ed3d37',INK,1.7)
      line(c,11,-12,22,-8,GOLD,2.1);c.restore()
      c.translate(6,-31);c.rotate(-b*.22)
      fireWing(c,h?'#ffb08e':'#cf2f3b',INK,2)
      plumeEdge(c,e.enraged?'#fff1a9':'#ffa33e',null)
      line(c,7,2,23,-13,GOLD,2.6)
      oval(c,14,-4,4,3,'#624378',GOLD,1.4);flash(c,14,-4,2.6)
    })
    fireChest(c,'#ec4631',INK,1.8)
    trace([-8,-34],[0,-9],[8,-34])(c,GOLD,null)
    starAt(c,0,-25,5.3,cream)
    crest(c,fire,INK,1.7)
    line(c,0,-57,0,-63,GOLD,2.3)
    oval(c,0,-41,13.4,12.4,h?cream:'#ff6440',INK,1.8)
    both(c,()=>{
      shape(c,cream,[2,-40],[15,-45],[10,-35],[2,-37])
      line(c,4,-40,11,-43,INK,3)
      line(c,6,-41,9,-42,RED,1.6)
    })
    shape(c,GOLD,[-5,-36],[0,-39],[6,-36],[1,-30])
    bead(c,0,-47,3.6,'#62f4ed');flash(c,0,-47,3)
  }
  return {
    fox:[fox,10,13],drummer:[drummer,10,10],
    fish:[fish,10,7],crab:[crab,11,13],clam:[clam,11,4],jelly:[jelly,9,4],shrimp:[shrimp,10,6],
    turtle:[turtle,18,5],crane:[crane,13,5],dragon:[dragon,24,4],
    rat:[rat,9,16],cracker:[cracker,8,11],scorpion:[scorpion,10,9],crow:[crow,9,8],golem:[golem,14,7],
    wheel:[wheel,14,10],kiln:[kiln,16,6],phoenix:[phoenix,21,5]
  }
}
if(typeof module!=='undefined')module.exports=ThunderCreatures

;
// All actors face right in local coordinates. (0, 0) is the contact point
// on the ground. Decorations and animation never change collision geometry.
const ThunderSprites = (() => {
  'use strict';
  const INK = '#191932', HAIR = '#252443', GOLD = '#ffcf54';
  const LIGHT = '#fff5bc', SKIN = '#ffdab3', RED = '#ff5141';
  const TAU = Math.PI * 2;
  const { sin, cos, abs } = Math;

  // Small reusable paths, including on canvases without Path2D. A pair is
  // a line endpoint, four numbers a quadratic, six numbers a cubic.
  function trace(start, ...parts) {
    return (c, fill, edge = INK, weight = 1.5) => {
      c.beginPath();
      c.moveTo(start[0], start[1]);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (p.length === 2) c.lineTo(p[0], p[1]);
        else if (p.length === 4) c.quadraticCurveTo(p[0], p[1], p[2], p[3]);
        else c.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]);
      }
      if (fill) {
        c.closePath();
        c.fillStyle = fill;
        c.fill();
      }
      if (edge) {
        c.lineWidth = weight;
        c.strokeStyle = edge;
        c.stroke();
      }
    };
  }
  function oval(c, x, y, rx, ry, fill, edge, w = 1.4) {
    c.beginPath();
    if (c.ellipse) c.ellipse(x, y, rx, ry, 0, 0, TAU);
    else {
      c.save(); c.translate(x, y); c.scale(rx, ry);
      c.arc(0, 0, 1, 0, TAU); c.restore();
    }
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(); }
  }
  function line(c, x, y, a, b, color, w = 1.4) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(a, b);
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  }
  function anchor(c, x, y, face, size) {
    c.save();
    c.translate(x, y);
    c.scale(face < 0 ? -1 : 1, 1);
    c.lineJoin = 'round'; c.lineCap = 'round';
    oval(c, 0, -.2, size, size * .28, 'rgba(7,12,27,.37)');
  }
  function flash(c, x, y, radius) {
    c.save(); c.translate(x, y); c.scale(radius, radius);
    star(c, LIGHT, null); c.restore();
  }
  const star = trace([0,-1], [.19,-.21], [.85,0], [.2,.21], [0,1], [-.2,.21], [-.85,0], [-.19,-.21]);
  const talisman = trace([-3,-10], [3,-10], [3,1], [-3,1]);
  const rune = trace([-1.6,-7], [1.5,-7], [-.9,-4], [1,-4.5], [-1,-1.5]);
  function seal(c, x, y, angle, size) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(size, size);
    talisman(c, GOLD, '#653644', 1.1);
    rune(c, null, '#bc3332', 1);
    c.restore();
  }

  const tunic = trace([-6,-17], [-12,-6], [-6,-1,9,-4], [5,-17]);
  const fold = trace([-3,-15], [-2,-6,5,-4], [9,-5], [5,-16]);
  const lapel = trace([-4,-16], [0,-11], [5,-16]);
  const sleeve = trace([0,0], [-5,-3,-9,1], [-9,7], [-1,6,1,2]);
  const locks = trace([-10,-20], [-16,-31,-7,-37,0,-36],
    [9,-37,14,-31,11,-24], [6,-25,4,-29], [1,-25,-4,-24],
    [-2,-26,-2,-28], [-7,-27,-8,-22], [-7,-19,-10,-18]);
  const hairShine = trace([-10,-29], [-7,-36,2,-34], [-5,-33,-7,-29]);
  const smile = trace([1,-19.4], [2,-18.3,3.3,-19.7]);
  const knot = trace([-9,-16], [1,-12,8,-16], [7,-13], [-1,-10,-9,-13]);
  function scarf(c, t, speed, angle) {
    const wave = sin(8*t) * 2.6 + angle * 3;
    const end = -22 - 7 * speed;
    c.beginPath(); c.moveTo(-4, -17);
    c.bezierCurveTo(-13,-10,end+6,-25+wave,end,-18+wave);
    c.lineTo(end+4,-17+wave); c.lineTo(end+1,-13+wave);
    c.bezierCurveTo(end+9,-20+wave,-14,-7,-4,-13);
    c.closePath(); c.fillStyle = RED; c.fill();
    c.strokeStyle = '#68233a'; c.lineWidth = 1.25; c.stroke();
    line(c,-10,-14,-17,-16+wave*.65,'#ffab64',1);
  }
  function robe(c, t, run, vy, hurt) {
    const swing = sin(t*16)*run;
    // Feet lift alternately while the hem and hair follow the torso.
    oval(c, -3+swing*4, -2-Math.max(0,-swing)*2, 3, 2, INK);
    oval(c, 4-swing*4, -2-Math.max(0,swing)*2, 3, 2, INK);
    c.translate(0, -abs(swing)*2 + sin(3*t)*.48);
    c.rotate(.11*run + (hurt ? -.13 : 0));
    scarf(c, t, run, vy);
    c.save(); c.translate(5, -15); c.scale(-1,1); c.rotate(swing*.5);
    sleeve(c, '#11828c'); oval(c,-9,1.4,2,2,SKIN,INK,1);
    seal(c,-9,1,-.3,.95); c.restore();
    tunic(c,hurt ? '#ff977d' : '#21c6c2');
    fold(c,'#168497',null); lapel(c,null,'#fff1cc',2);
    line(c,-7,-9,6,-10,HAIR,2.8);
    oval(c,1,-9.5,1.6,1.6,GOLD);
    c.save(); c.translate(-4,-15); c.rotate(.2+swing*.64);
    sleeve(c,hurt ? '#ffd3ab' : '#4fe7da'); line(c,-7,1,-7,5,LIGHT,1.35);
    c.restore();
    knot(c,'#f23839','#712539',1);
    c.save(); c.translate(0, .5*vy);
    oval(c,-2,-37.6,5.7,5.2,HAIR,INK,1.6);
    oval(c,-3.5,-39.8,2.3,1.3,'#5f6389');
    line(c,-9,-35,4,-37,GOLD,2);
    oval(c,5,-37,1.65,1.65,LIGHT,'#9c593b',.8);
    oval(c,.7,-24,10.8,8.9,hurt ? '#ffa487' : SKIN,INK,1.6);
    oval(c,-8.4,-21.6,2.4,2.5,SKIN,INK,1);
    locks(c,HAIR); hairShine(c,'#566182',null);
    oval(c,-4.9,-20.5,1.8,1.1,'#f8a085');
    oval(c,8.6,-20.6,1.5,1.1,'#f8a085');
    if (hurt || sin(t*2.24)>.994) {
      line(c,-4,-22,-1,-21,INK); line(c,5,-21,8,-22,INK);
    } else {
      oval(c,-2.1,-22.4,1.32,1.9,INK);
      oval(c,6.6,-22.4,1.32,1.9,INK);
      oval(c,-1.8,-23,.46,.5,LIGHT); oval(c,6.9,-23,.46,.5,LIGHT);
    }
    smile(c,null,'#7d3b31',1.05); c.restore();
  }
  const mane = trace([8,-26], [-11,-37,-31,-27], [-20,-24],
    [-29,-24,-35,-16], [-21,-17], [-30,-10], [-8,-9], [8,-11]);
  const beastHead = trace([-6,-22],[-7,-34], [2,-30], [6,-34,14,-31],
    [25,-35],[22,-23],[24,-16,16,-10],[11,-7,5,-9],[-4,-12],[-9,-16]);
  const beastBolt = trace([6,-40], [14,-47], [11,-39], [18,-40],[7,-29],[9,-37]);
  function beast(c,t) {
    const step = sin(t*23);
    c.translate(0,-abs(step)*2);
    oval(c,-9-step*6,-3,5,3,GOLD,INK);
    oval(c,9+step*6,-3,5,3,LIGHT,INK);
    mane(c,'#32e7eb','#1f6392',1.8);
    oval(c,-3,-15,16,10,'#ef9434',INK);
    scarf(c,t,1,0);
    beastBolt(c,LIGHT,'#eb8f24',1.8);
    beastHead(c,'#fff3b0',INK,1.8);
    line(c,-1,-23,6,-20,'#81301c',3.7);
    line(c,16,-20,20,-23,'#81301c',3.7);
    oval(c,11,-16,3.4,2.25,INK);
    flash(c,1,-27,2.3); flash(c,-20,-22,3+step);
  }
  function hero(c, x, y, t, vx, vy, state = {}) {
    anchor(c,x,y,state.face || vx,12);
    const speed = Math.min(1, Math.sqrt(vx*vx+vy*vy));
    if (state.shield) {
      const r = 22+sin(t*5)*.7;
      oval(c,0,-18,r,r,'rgba(255,220,81,.16)',GOLD,1.65);
      oval(c,0,-18,r-2,r-2,null,'rgba(255,252,202,.55)',.7);
      flash(c,r*cos(t*3), r*sin(t*3)-18,4);
    }
    if (state.beast) beast(c,t);
    else robe(c,t,speed,vy,state.hurt);
    c.restore();
  }

  // Small enemies use only a handful of flat, strongly outlined shapes.
  const impBody = trace([-11,-5], [-9,-6],[-13,-12,-6,-18],
    [-3,-19,0,-23],[1,-19],[12,-18,10,-9],[12,-4],[8,-5],
    [6,0,0,-3],[-7,0,-8,-5]);
  const horns = trace([-9,-14], [-11,-17,-10,-23], [-4,-18],
    [5,-18],[10,-23],[11,-17,9,-14],[1,-16]);
  const mask = trace([-7,-10],[-6,-16,3,-14],[11,-15,9,-9],[7,-4,1,-6],[-5,-4,-7,-10]);
  function imp(c, beat, hit, charge) {
    c.translate(0,-abs(beat)*1.6);
    horns(c, GOLD, INK,1.3);
    impBody(c,hit ? '#ffd1f1' : '#b58cf9');
    line(c,-7,-14,-4,-16,'#f0c8ff',1.6);
    mask(c,'#422548',null);
    const eye = charge ? '#ff714c' : LIGHT;
    line(c,-3.7,-11,-1.3,-9.5,eye,2.1); line(c,5,-9.5,7,-11,eye,2.1);
    line(c,1,-5.5,1.8,-4.4,'#fff4fb',1.5);
  }
  const lanternRib = trace([-3,-21],[-9,-13,-3,-7],[4,-7],[10,-13,4,-21]);
  const bow = trace([-7,-22],[0,-28,7,-22],[8,-20],[-8,-20]);
  function lantern(c, beat, hit, charge) {
    c.translate(0,-1.8*beat-2); c.rotate(.09*beat);
    line(c,0,-6,beat*2,-1,GOLD,3.6);
    line(c,beat*2,-2,beat*3,1,RED,2);
    oval(c,0,-14,10.6,9,hit ? '#ffe9c4' : '#ed513f',INK,1.6);
    lanternRib(c,charge ? '#ffd045' : '#ff8547','#b9363e',1.25);
    bow(c,'#43314d'); line(c,-5,-20,5,-20,GOLD);
    line(c,-5,-6,5,-6,INK,3); line(c,-4,-6,4,-6,GOLD,1);
    oval(c,1,-13,6.5,5,INK);
    oval(c,1,-13,charge ? 5.6 : 4,3.8,LIGHT);
    oval(c,2,-13,1.4,3,charge ? RED : '#842641');
  }
  const tail = trace([-6,-6],[-18,-6,-22,-13,-17,-21],
    [-15,-14,-8,-19,-5,-11]);
  const badgerHead = trace([-7,-14],[-7,-23],[0,-20],[6,-20],[12,-23],
    [12,-16],[17,-11,11,-6],[6,-1,0,-5],[-8,-6,-7,-14]);
  const stripes = trace([-5,-16],[2,-15,4,-8],[6,-15,12,-16],[12,-11],
    [7,-6,3,-7],[-4,-9,-5,-16]);
  function badger(c,beat,hit,charge) {
    c.save(); c.rotate(.15*beat);
    tail(c,'#86adb9'); line(c,-15,-14,-17,-11,HAIR,3);
    c.restore();
    oval(c,-4+4*beat,-2.4,5,2.5,HAIR); oval(c,6-4*beat,-2.4,4,2.5,HAIR);
    c.translate(0, charge ? 2 : -abs(beat)*1.6);
    oval(c,-3,-11,10,8,'#537c90',INK);
    badgerHead(c,hit ? '#ffebcc' : '#a8cfce');
    stripes(c,'#20324a',null);
    line(c,-2,-13,1,-11,charge ? RED : LIGHT,1.8);
    line(c,8,-11,10,-13,charge ? RED : LIGHT,1.8);
    oval(c,4.5,-7.4,4,2.6,'#f6ebd5'); oval(c,4.8,-8.7,2.5,1.5,INK);
  }

  const helmet = trace([-18,-23],[-19,-38,0,-39],[17,-38,19,-24],
    [10,-27,2,-23],[-10,-27,-18,-23]);
  const crest = trace([-5,-37],[0,-45],[5,-37],[1,-27]);
  const tusk = trace([0,0],[6,-1,8,-10],[11,1,2,5]);
  function boar(c,beat,hit,charge) {
    oval(c,-9+beat*5,-3,5,3,INK); oval(c,10-beat*5,-3,5,3,INK);
    c.translate(0,charge ? 2.2 : -abs(beat)*2.1);
    oval(c,0,-20,19,16,hit ? '#ffca95' : '#ab4441',INK,2);
    oval(c,2,-16,15,12,'#76333a',INK);
    helmet(c,hit ? LIGHT : '#df4a39',INK,2.1);
    line(c,-14,-26,1,-24,GOLD,2); line(c,1,-24,16,-26,GOLD,2);
    crest(c,GOLD,'#7b372f'); flash(c,0,-36,3);
    line(c,-10,-22,-4,-19,charge ? RED : LIGHT,3);
    line(c,8,-19,14,-22,charge ? RED : LIGHT,3);
    for (let i=-1;i<=1;i+=2) {
      c.save(); c.translate(2+10*i,-11); c.scale(i,1);
      tusk(c,'#ffeec8'); c.restore();
    }
    oval(c,2,-13,10,6.6,'#ff9f83',INK,1.5);
    oval(c,-1.8,-13,1.75,2.85,'#713042'); oval(c,6,-13,1.75,2.85,'#713042');
  }
  const parasol = trace([-25,-21],[-18,-36,-2,-39],[0,-44],[3,-39],
    [17,-35,25,-21],[20,-19,15,-21],[7,-18,1,-20],[-9,-18,-14,-21],[-20,-19,-25,-21]);
  const parasolPanel = trace([-14,-21],[-10,-35,0,-39],[10,-36,15,-21],
    [7,-18,1,-20],[-9,-18,-14,-21]);
  const dress = trace([-10,-20],[-8,-11,-17,-5],[-10,-2,-4,-7],[6,2,17,-6],[10,-10,9,-22]);
  function umbrella(c,beat,hit,charge) {
    c.translate(0, -2.2-2*beat);
    dress(c,hit ? '#ffeee7' : '#8a6fc6');
    oval(c,0,-19,11,10,'#38233e',INK,2);
    line(c,-5,-12,0,-9,GOLD,2); line(c,0,-9,7,-12,GOLD,2);
    oval(c,1,-17,5.6,4.4,charge ? GOLD : '#ffedcb');
    oval(c,1.6,-17,2.3,3.6,'#d23b4a');
    c.save(); c.translate(0,-20); c.rotate(.08*beat); c.translate(0,20);
    for (let i=-1;i<=1;i+=2) {
      line(c,20*i,-22,20*i,-13,GOLD,1.1);
      oval(c,20*i,-13,2,2,GOLD);
      line(c,20*i,-11,20*i-beat*2,-7,RED,2.4);
    }
    parasol(c,hit ? '#ffdfbc' : '#ea4942',INK,1.8);
    parasolPanel(c,'#fff0be','#9d383b',1);
    line(c,0,-38,1,-21,'#ba3432',1);
    flash(c,7,-26,3);
    c.restore();
  }

  const horn = trace([13,-45],[25,-42,33,-50,36,-62],
    [44,-46,33,-31,19,-30]);
  const shoulder = trace([11,-34],[33,-39,35,-17],[27,-17],[31,-11],
    [11,-6],[5,-26]);
  const crown = trace([-6,-49],[-18,-55],[-10,-55],[-9,-63],
    [-3,-57],[1,-67],[6,-56],[13,-62],[12,-51],[22,-52],[9,-44]);
  const mark = trace([-1,-51],[6,-51],[2,-45],[7,-45],[-4,-35],[-1,-42],[-6,-42]);
  function bull(c,beat,hit,charge) {
    oval(c,-13+beat*5,-5,7,5,INK); oval(c,12-beat*5,-5,7,5,INK);
    c.translate(0, charge ? 3 : -abs(beat)*2);
    oval(c,0,-25,25,20,'#453461',INK,2.5);
    const metal = hit ? '#ffcccc' : '#7250b0';
    const spark = charge ? '#ff9830' : '#5bf5ff';
    for (let i=-1;i<=1;i+=2) {
      c.save(); c.scale(i,1);
      shoulder(c,metal,INK,2);
      line(c,23,-30,32,-20,GOLD,3); line(c,24,-18,29,-14,GOLD,2);
      horn(c,charge ? GOLD : '#ffefbe',INK,2.4);
      line(c,25,-41,30,-34,'#d5984c',3.4);
      c.restore();
    }
    crown(c, spark,INK,2);
    oval(c,1,-33,20.5,21,hit ? '#ed9588' : '#353355',INK,2.25);
    mark(c,GOLD,null);
    line(c,-14,-36,-5,-32,spark,4);
    line(c,9,-32,17,-36,spark,4);
    line(c,-16,-41,-4,-37,INK,3.3); line(c,9,-37,18,-41,INK,3.3);
    oval(c,3,-22,14,8.6,'#a187bd',INK,1.8);
    oval(c,-3,-23,2.8,2.6,INK); oval(c,9,-23,2.8,2.6,INK);
    oval(c,3,-16,6,6,null,INK,4); oval(c,3,-16,6,6,null,GOLD,2.45);
    flash(c,7,-11,2.7);
    if (charge) { flash(c,-11,-35,6); flash(c,14,-35,6); }
  }
  const creatures=typeof module!=='undefined'?require('./creatures.js'):ThunderCreatures
  const types = {
    ...creatures({trace,oval,line,flash,seal,starAt,INK,LIGHT,GOLD,RED}),
    imp: [imp,9,8], lantern: [lantern,8,4], badger: [badger,11,14],
    boar: [boar,17,8], umbrella: [umbrella,14,3.2], bull: [bull,25,6]
  };
  function foe(c,x,y,t,kind,face,hurt,windup,state={}) {
    const [paint,size,rate] = types[kind] || types.imp;
    anchor(c,x,y,face,size);
    const step = sin(t*rate + x*.03 + y*.017);
    if (windup) {
      // A short, visible crouch: the feet stay planted as the silhouette widens.
      c.translate(sin(56*t)*.85,0);
      c.scale(1.1,.88);
    }
    if (hurt) c.rotate(-.09);
    paint(c,step,hurt,windup,state,t);
    c.restore();
  }

  // Spell emblems share a 52-unit design grid. Keep broad shapes legible
  // at HUD size and reserve the small motions for accents inside each mark.
  const rainCloud = trace([-14,3],[-26,2,-26,-13,-13,-13],
    [-11,-25,6,-26,10,-15],[24,-18,27,1,15,3]);
  const cloudShade = trace([-21,-8],[-20,-1,-10,-2],[7,-2],
    [17,-2,20,-5,21,-10],[23,-4,20,1,15,1.6],[-14,1.6],[-21,1,-21,-8]);
  const cloudCurl = trace([-17,-8],[-15,-12,-10,-10,-8,-11],
    [-7,-19,5,-19,5,-12],[5,-8,-1,-8,-1,-11]);
  const drop = trace([0,-6],[3.5,-1,5,1,4,3.5],[2.4,8,-4.5,7,-4.2,2],[-4.2,0,0,-6]);
  function rainEmblem(c,t) {
    rainCloud(c,'#65dafa',INK,2.4);
    cloudShade(c,'#3289db',null);
    cloudCurl(c,null,'#dfffff',2.6);
    for (let i=-1; i<=1; i++) {
      const s = i ? .84 : 1.16;
      c.save();
      c.translate(i*12,(i ? 11.5 : 15) + sin(t*4+i*2)*.85);
      c.scale(s,s);
      drop(c, i ? '#54c9ff' : '#36adff', INK,2/s);
      line(c,-1.6,1,-1.9,2.5,'#d8ffff',1.8);
      c.restore();
    }
    oval(c,12,-10,4,4,'#4278c5');
    starAt(c,12,-10,6+sin(t*3)*.6,GOLD);
  }
  function starAt(c,x,y,r,fill) {
    c.save(); c.translate(x,y); c.scale(r,r); star(c,fill,null); c.restore();
  }
  const gust = trace([6,-5],[-6,-13,-20,-6,-22,8],
    [-26,-10,-11,-25,5,-21],[-4,-20,-9,-16,-11,-12],
    [-2,-17,5,-13,6,-5]);
  const gustRim = trace([-19,-5],[-17,-12,-12,-16,-7,-17]);
  function windEmblem(c,t) {
    c.save(); c.rotate(t*.65);
    for (let i=0; i<3; i++) {
      gust(c,'#34d6a5',INK,2.2);
      gustRim(c,null,'#ceffe3',2.8);
      c.rotate(TAU/3);
    }
    c.restore();
    oval(c,0,0,7.7,7.7,'#097c78',INK,1.8);
    starAt(c,0,0,7.6,GOLD);
    flash(c,0,0,3.6);
  }
  const bell = trace([-19,11],[-13,5,-16,-9,-10,-13],
    [-4,-19,5,-19,11,-13],[16,-9,13,5,19,11],[0,17]);
  const bellSide = trace([5,-14],[14,-10,11,1,17,10],[6,11],[11,-8,5,-14]);
  const bellGleam = trace([-10,3],[-10,-5,-10,-10,-5,-12]);
  const bellLip = trace([-19,15],[-21,11,-18,9],[0,5,18,9],[21,11,19,15],[0,19,-19,15]);
  const bellKnot = trace([0,-9],[6,-2],[0,7],[-6,-2]);
  function goldEmblem(c,t) {
    oval(c,0,16,5,6,'#e87e25',INK,2.3);
    oval(c,0,-17,5.3,6,null,INK,5.8);
    oval(c,0,-17,5.3,6,null,GOLD,2.6);
    bell(c,GOLD,INK,2.3);
    bellSide(c,'#ea8123',null);
    bellGleam(c,null,'#fffac1',2.8);
    bellLip(c,'#ffac31',INK,2.2);
    line(c,-14,12,9,11,LIGHT,1.8);
    bellKnot(c,'#d7511f','#92351a',1.4);
    flash(c,0,-1.3,5);
    starAt(c,18,-10,5+.55*sin(t*4),LIGHT);
    starAt(c,-20,-5,3.7-.5*sin(t*4),GOLD);
  }
  const paperBody=trace([-6,-5],[-19,-10],[-22,-1],[-10,4],[-14,18],[-5,22],[0,12],[6,22],[15,18],[10,3],[21,-2],[18,-10],[7,-5]);
  const paperHead=trace([-11,-18],[0,-23],[11,-18],[10,-6],[0,0],[-10,-6]);
  const paperHem=trace([-10,4],[0,7],[10,3],[13,13],[3,16],[0,12],[-3,16],[-13,13]);
  const ribbon=trace([-5,-5],[7,-2],[17,-5],[24,-2],[19,1],[22,6],[9,1],[-5,0]);
  const eyeSeal=trace([0,-23],[5,-18],[0,-12],[-5,-18]);
  function paperEmblem(c,t){
    c.save(); c.rotate(sin(t*5)*.13);
    paperBody(c,'#ffeac9',INK,2.2);
    paperHem(c,'#ffad82',null);
    line(c,-12,13,-4,16,'#ebe7c2',1.7);line(c,12,13,4,16,'#ebe7c2',1.7);
    ribbon(c,RED,INK,1.5);
    paperHead(c,'#fff8dd',INK,2.4);
    eyeSeal(c,'#ef4c41','#8d2820',1);
    for(const d of [-1,1])line(c,4*d,-11,4.7*d,-8,INK,2.5);
    line(c,-7,0,7,0,RED,3);
    starAt(c,0,1,4,GOLD);
    c.restore();
  }
  const starFrame=trace([0,-20],[18,12],[-18,12],[0,-20]);
  const starFacet=trace([0,-20],[-9,-4],[9,-4]);
  function starsEmblem(c,t){
    oval(c,0,0,20,20,null,'#8068dc',1.9);
    c.save();c.rotate(.18*sin(t*2));
    starFrame(c,'#7043bd',INK,4);
    starFrame(c,null,'#f4d6ff',2.5);
    for(let i=0;i<3;i++){
      starFacet(c,'#b698ff',null);
      oval(c,0,-20,6,6,GOLD,INK,1.6);
      oval(c,-1,-21,3,3,'#fffccc');
      c.rotate(TAU/3);
    }
    c.restore();
    starAt(c,0,1,9,'#fffbc0');
  }
  const whipCurve=trace([-17,11],[-29,-1,-13,-23,9,-19],[24,-17,29,-4,16,5]);
  const blade=trace([23,-19],[11,-2],[18,0],[-15,21],[-5,4],[-13,3]);
  const bladeFace=trace([23,-19],[4,0],[12,1],[-15,21],[-5,4],[-13,3]);
  function cordEmblem(c,t){
    whipCurve(c,null,INK,6.5);
    whipCurve(c,null,'#f961ae',4.3);
    whipCurve(c,null,'#fff6ed',1.3);
    blade(c,'#ff659c',INK,3.4);
    bladeFace(c,'#fff2d2',null);
    starAt(c,-16,-10,6+sin(t*3),GOLD);
    starAt(c,16,8,5-sin(t*4),'#ffa9ec');
    oval(c,-17,11,3.5,3.5,GOLD,INK,1.6);
  }
  const emblems = {rain:rainEmblem,wind:windEmblem,gold:goldEmblem,paper:paperEmblem,stars:starsEmblem,cord:cordEmblem};
  function emblem(c,x,y,key,size,t=0) {
    const paint = emblems[key];
    if (!paint || !(size>0)) return;
    c.save(); c.translate(x,y); c.scale(size/52,size/52);
    c.lineJoin='round'; c.lineCap='round';
    paint(c,t);
    c.restore();
  }
  return {hero,foe,emblem,kinds:Object.keys(types)};
})();
if (typeof module !== 'undefined') module.exports = ThunderSprites;

;
// Render mono samples once. Only buffer sources are needed at playback time.
const ThunderSound = (() => {
  const rate = 22050;
  const tau = Math.PI * 2;
  const samples = Object.create(null);
  const recent = Object.create(null);
  const voices = new Set();
  let ctx, music, musicStart = 0, position = 0;
  let muted = false, hidden = false, wantsMusic = false;
  let seed = 418;

  // Keep the audio generator independent of the game's random draws.
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }

  function tone(out, at, hz, gain, seconds, end = hz, attack = 0.003) {
    const start = Math.round(at * rate);
    const count = Math.min(out.length - start, Math.ceil(seconds * rate));
    const rise = Math.max(1, rate * attack);
    const decay = Math.exp(-6 / (seconds * rate));
    const glide = Math.exp(-1 / (0.032 * rate));
    const base = end * tau / rate;
    let bend = (hz - end) * tau / rate;
    let phase = 0;
    for (let i = 0; i < count; i++) {
      phase += base + bend;
      bend *= glide;
      out[start + i] += Math.sin(phase) * gain * Math.min(1, i / rise, (count - i) / 90);
      if (i >= rise) gain *= decay;
    }
  }

  // Two low passes with different cutoffs produce a band of noise.
  function air(out, at, gain, seconds, low, high, attack = 0.002) {
    const start = Math.round(at * rate);
    const count = Math.min(out.length - start, Math.ceil(rate * seconds));
    const rise = rate * attack;
    const a = 1 - Math.exp(-tau * high / rate);
    const b = 1 - Math.exp(-tau * low / rate);
    const decay = Math.exp(-5 / Math.max(1, count - rise));
    let fast = 0, slow = 0;
    for (let i = 0; i < count; i++) {
      const n = noise();
      fast += (n - fast) * a;
      slow += (n - slow) * b;
      out[start + i] += (fast - slow) * gain * Math.min(1, i / rise, (count - i) / 120);
      if (i >= rise) gain *= decay;
    }
  }

  // String harmonics, with a small downward pitch bend on the pick.
  function pluck(out, at, step, gain, length = 1) {
    const f = 146.832 * Math.pow(2, step / 12);
    tone(out, at, f * 1.021, gain, length, f);
    tone(out, at, f * 2.005, gain * 0.34, length * 0.52);
    tone(out, at, f * 3.012, gain * 0.13, length * 0.26);
    air(out, at, gain * 0.36, 0.048, 900, 3700);
  }

  function drum(out, at, gain) {
    tone(out, at, 179, gain, 0.53, 73);
    tone(out, at, 270, gain * 0.45, 0.36, 121);
    air(out, at, gain * 1.5, 0.18, 90, 720);
  }

  // A 100 bpm bar is one complete 2.4 s lightning cycle. Each line holds
  // the bass, two supporting notes and a short pentatonic answer.
  const bars = [
    [0, 7, 12, 19, 17, 15], [5, 12, 17, 12, 15],
    [10, 17, 22, 24, 22, 19], [0, 7, 12, 17, 12],
    [0, 7, 15, 17, 19], [3, 10, 15, 22, 19, 15],
    [5, 12, 17, 12, 15, 17], [7, 12, 19, 19],
    [0, 7, 12, 24, 22, 19], [10, 17, 22, 27, 24],
    [5, 12, 17, 19, 17, 15], [0, 7, 15, 12],
    [3, 10, 15, 17, 15, 12], [5, 12, 17, 22, 19],
    [7, 12, 19, 17, 15, 10], [0, 7, 12, 12]
  ];
  const loopLength = 2.4 * bars.length;
  function score(out) {
    bars.forEach(([root, fifth, upper, a, b, c], i) => {
      const t = i * 2.4;
      drum(out, t, 0.065);
      drum(out, t + 1.8, 0.036);
      if (i % 4 === 2) drum(out, t + 2.1, 0.028);
      pluck(out, t, root, 0.052, 1.62);
      pluck(out, t + 0.31, fifth, 0.03);
      pluck(out, t + 0.6, upper, 0.036);
      if (i % 2 === 0) pluck(out, t + 0.91, fifth, 0.019, 0.6);
      pluck(out, t + 1.5, a, 0.042, 1.2);
      if (b !== undefined) pluck(out, t + 1.8, b, 0.035, 0.85);
      if (c !== undefined) pluck(out, t + 2.1, c, 0.03, 0.78);
    });
    const echo = Math.round(rate * 0.225);
    for (let i = echo; i < out.length; i++) out[i] += out[i - echo] * 0.18;
    const fade = Math.round(rate * 0.1);
    for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade;
  }

  function flourish(notes, step, gain) {
    return [notes.length * step + 1.3, out => {
      notes.forEach((pitch, i) => pluck(out, i * step, pitch, gain, 1.26));
      pluck(out, (notes.length - 1) * step, notes[notes.length - 1] - 12, gain * 0.64, 1.45);
    }];
  }

  const sounds = {
    music: [loopLength, score],
    click: [0.15, out => tone(out, 0, 690, 0.135, 0.15, 490)],
    lock: [0.35, out => {
      tone(out, 0, 865, 0.22, 0.28, 783, 0.001);
      tone(out, 0, 1320, 0.071, 0.2, 1210);
      air(out, 0, 0.24, 0.063, 650, 2900);
      tone(out, 0.068, 780, 0.043, 0.28);
    }],
    wind: [0.54, out => {
      air(out, 0, 0.4, 0.52, 180, 1850, 0.084);
      air(out, 0.051, 0.25, 0.41, 450, 2700, 0.036);
      tone(out, 0, 860, 0.039, 0.36, 430, 0.06);
    }],
    thunder: [1.3, out => {
      air(out, 0, 0.43, 0.14, 450, 3200);
      air(out, 0.039, 0.42, 0.3, 150, 1500);
      air(out, 0, 0.95, 1, 45, 360, 0.026);
      air(out, 0.19, 0.56, 1.07, 35, 225, 0.052);
      tone(out, 0, 211, 0.27, 0.62, 66, 0.007);
      tone(out, 0.085, 120, 0.12, 0.9, 45, 0.015);
    }],
    borrow: flourish([19, 24, 31], 0.073, 0.115),
    surge: [0.94, out => {
      // Leave the initial crack to thunder. Answer with drum, swept strings and a gong.
      drum(out, 0.065, 0.154);
      air(out, 0.07, 0.25, 0.48, 140, 1320, 0.2);
      [7, 12, 15, 19, 22, 24].forEach((note, i) =>
        pluck(out, 0.074 + 0.058 * i, note, 0.114, 0.42));
      tone(out, 0.37, 608, 0.077, 0.52, 880, 0.048);
      drum(out, 0.438, 0.122);
      [293.66, 440, 589.2, 875].forEach((f, i) =>
        tone(out, 0.44, f * 1.035, 0.155 / (1 + i), 0.49, f, 0.01));
    }],
    spark: [0.21, out => {
      tone(out, 0, 1245, 0.082, 0.18, 587);
      air(out, 0, 0.095, 0.11, 1200, 4800);
    }],
    chain: [0.14, out => {
      tone(out, 0, 586, 0.048, 0.092, 881);
      pluck(out, 0.028, 31, 0.031, 0.109);
      air(out, 0, 0.052, 0.055, 950, 3900);
    }],
    hurt: [0.33, out => {
      tone(out, 0, 279, 0.18, 0.3, 84);
      tone(out, 0.023, 225, 0.104, 0.26, 67);
      air(out, 0, 0.24, 0.13, 380, 2500);
    }],
    kill: [0.17, out => {
      tone(out, 0, 354, 0.066, 0.15, 170);
      air(out, 0, 0.07, 0.1, 600, 3300);
    }],
    shield: [1.16, out => {
      drum(out, 0.032, 0.14);
      [293, 442, 584, 899, 1480].forEach((f, i) =>
        tone(out, 0.05, f, 0.16 / (1 + i * 0.65), 1.1 - i * 0.14, f * 1.01));
    }],
    choice: flourish([12, 19, 24, 27], 0.083, 0.117),
    paper: [0.38, out => {
      air(out, 0, .14, .29, 1200, 3900);
      air(out, .11, .12, .22, 900, 4800);
      pluck(out, .08, 31, .084, .28);
    }],
    stars: flourish([12,19,26], .082, .074),
    cord: [.5, out => {
      air(out, 0, .115, .32, 730, 4100);
      tone(out, 0, 1270, .052, .27, 330, .01);
      pluck(out, .042, 26, .085, .32);
    }],
    fusion: flourish([24,31,36,38], .065, .047),
    bamboo: flourish([24,31,36], .065, .054),
    ice: [0.56, out => {
      air(out, 0, .17, .33, 950, 4200, .006);
      [1248, 1476, 1904].forEach((f,i)=>tone(out, .042*i, f, .04, .45, f*.96));
    }],
    embers: [0.73, out => {
      air(out, 0, .33, .6, 50, 980, .14);
      tone(out, .09, 244, .08, .55, 89, .11);
    }],
    tide: [1.6, out => {
      drum(out, 0, .18);
      air(out, 0, .44, 1.52, 170, 1270, .38);
      [294,392,584,885].forEach((f,i)=>tone(out, .12*i, f*.63, .12/(i+1), 1.1, f, .12));
    }],
    wings: [1.43, out => {
      for(let i=0;i<3;i++){
        drum(out, .21*i, .18-i*.04);
        air(out, .21*i, .35, .39, 70, 1950, .08);
      }
      tone(out,.34,316,.075,1,910,.03);
      tone(out,.49,981,.04,.82,590,.05);
    }],
    boss: [1.67, out => {
      drum(out, 0, 0.23);
      drum(out, 0.265, 0.26);
      [110, 166, 222, 338, 563].forEach((f, i) =>
        tone(out, 0.26, f * 0.87, 0.135 / (i + 1), 1.37, f, 0.13));
    }],
    win: flourish([12, 17, 19, 24, 27, 31, 36], 0.115, 0.16),
    lose: flourish([17, 15, 12, 7, 0], 0.18, 0.125)
  };

  function stop(voice) {
    if (!voice) return;
    voices.delete(voice);
    try { voice.stop(0); } catch (_) {}
    try { voice.disconnect(); } catch (_) {}
  }

  function start(name, loop = false) {
    const [seconds, render] = sounds[name];
    let buffer = samples[name];
    if (!buffer) {
      buffer = ctx.createBuffer(1, Math.round(rate * seconds), rate);
      render(buffer.getChannelData(0));
      samples[name] = buffer;
    }
    const voice = ctx.createBufferSource();
    voice.buffer = buffer;
    voice.loop = loop;
    voice.connect(ctx.destination);
    if (!loop) {
      voice.onended = () => {
        voices.delete(voice);
        try { voice.disconnect(); } catch (_) {}
      };
      voices.add(voice);
    }
    voice.start(0, loop ? position : 0);
    return voice;
  }

  function refresh() {
    if (!ctx) return;
    const silent = muted || hidden;
    if (silent) voices.forEach(stop);
    if (music && (silent || !wantsMusic)) {
      position = (position + Math.max(0, ctx.currentTime - musicStart)) % loopLength || 0;
      stop(music);
      music = null;
    } else if (!music && !silent && wantsMusic) {
      try {
        music = start('music', true);
        musicStart = ctx.currentTime;
      } catch (_) { /* Some runtimes don't support buffer playback. */ }
    }
  }

  function unlock() {
    try {
      if (!ctx) {
        if (typeof wx !== 'undefined' && wx.createWebAudioContext) {
          ctx = wx.createWebAudioContext();
        } else if (typeof window !== 'undefined') {
          const Audio = window.AudioContext || window.webkitAudioContext;
          if (Audio) ctx = new Audio();
        }
      }
      if (ctx && !hidden && ctx.resume && ctx.state !== 'running') {
        const pending = ctx.resume();
        if (pending && pending.catch) pending.catch(() => {});
      }
      refresh();
    } catch (_) { /* Audio is optional. */ }
  }

  function play(name) {
    if (name === 'win' || name === 'lose') {
      setMusic(false);
      position = 0;
    }
    if (!ctx || hidden || muted || name === 'music' || !Array.isArray(sounds[name])) return;
    const now = Date.now();
    const cooldown = name === 'kill' ? 90 : name === 'chain' ? 54 : 32;
    if (now - recent[name] < cooldown) return;
    recent[name] = now;
    try {
      if (voices.size >= 16) stop(voices.values().next().value);
      start(name);
    } catch (_) {}
  }

  function setMuted(value) { muted = !!value; refresh(); }
  function setMusic(value) { wantsMusic = !!value; refresh(); }
  function visibility(value) { hidden = value; refresh(); }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', () => visibility(document.hidden));
  }
  if (typeof wx !== 'undefined') {
    if (wx.onHide) wx.onHide(() => visibility(true));
    if (wx.onShow) wx.onShow(() => visibility(false));
  }

  return { unlock, play, setMuted, setMusic };
})();
if (typeof module !== 'undefined') module.exports = ThunderSound;

;
// All visual effects use simulation time, so a pause also freezes the lightning.
function ThunderWorld(ctx, B, terrain, sprites, makeCanvas, art) {
  const c=ctx, TAU=2*Math.PI
  const {line,circle,txt,arc,box}=art
  const gold='#ffda79', cyan='#85eaff',snow='#fffeeb'
  function bolt(x,y,u,v,seed,size,color){
    const dx=u-x,dy=v-y, d=Math.hypot(dx,dy)||1
    const path=[[x,y]],steps=Math.min(26,Math.ceil(d/13)+2)
    for(let i=1;i<steps;i++){
      const f=i/steps, wobble=Math.sin(i*7.37+seed*1.3)*Math.cos(i*1.7+seed)*Math.min(d*.11,22)
      path.push([x+dx*f+dy/d*wobble,y+dy*f-dx/d*wobble])
    }
    path.push([u,v])
    c.save()
    c.globalAlpha*=.26;line(path,color,size*5)
    c.globalAlpha*=2.6;line(path,color,size*2)
    line(path,snow,size)
    c.restore()
  }
  function trail(points,col,width){
    if(points.length<2)return
    c.beginPath();c.moveTo(points[0].x,points[0].y)
    for(let i=1;i<points.length;i++)c.lineTo(points[i].x,points[i].y)
    c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function strip(z,f,impact=false){
    c.save();c.translate(z.x,z.y);c.rotate(z.angle)
    const r=z.r||z.radius,w=z.strip
    box(-w,-r,w*2,r*2,1,impact?'rgba(137,224,255,.75)':'rgba(188,28,38,.36)',impact?cyan:'#ff8d76',1.6)
    if(!impact)box(-w,-r*f,w*2,2*r*f,0,'rgba(255,93,52,.32)')
    for(let i=-1;i<=1;i+=2){
      for(let x=-w+14;x<w-9;x+=34){
        if(impact){
          line([[x-7,0],[x,r*i*1.3],[x+4*i,0]],'#ddfaff',1.7)
        }else{
          line([[x-4,i*(r+3)],[x,i*(r-2)],[x+4,i*(r+3)]],'#ffc6a1',1.4)
        }
      }
    }
    if(!impact)line([[-w,0],[w,0]],f>.73?'#ffdec2':'#fa9874',f>.73?2.6:1)
    c.restore()
  }
  function zone(z,g){
    if(z.owner&&(z.owner.gone||z.owner.hp<=0))return
    const start=z.start||0,delay=z.delay-start
    if(z.remain>delay)return
    const f=1-z.remain/delay
    if(z.strip)return strip(z,f)
    const x=z.x,y=z.y,r=z.r
    if(z.inner){
      const ir=z.inner
      c.save();c.lineCap='butt'
      arc(x,y,(r+ir)/2,0,TAU,'rgba(161,18,37,.34)',r-ir)
      arc(x,y,ir+(r-ir)*f/2,0,TAU,'rgba(255,87,45,.28)',(r-ir)*f)
      circle(x,y,r,null,'#ff8664',2)
      circle(x,y,ir,'rgba(22,248,186,.21)','#6bffcf',3)
      arc(x,y,ir+5,-TAU/4,TAU*f-TAU/4,snow,2)
      for(let i=0;i<12;i++){
        const a=i*TAU/12,dx=Math.cos(a),dy=Math.sin(a)
        const s=ir+13+6*Math.sin(f*9)
        line([[x+dx*(s+5)+dy*5,y+dy*(s+5)-dx*5],[x+dx*s,y+dy*s],[x+dx*(s+5)-dy*5,y+dy*(s+5)+dx*5]],'#ffbe96',2.4)
      }
      c.restore()
    }else{
      circle(x,y,r,'rgba(169,35,18,.21)','#ff7d65',2)
      circle(x,y,r*f,'rgba(251,66,27,.21)','#ffb280',1.8)
      if(z.remain<.4)arc(x,y,r+3,0,TAU,'#ffb191',1.6)
      for(let i=0;i<8;i++){
        const a=TAU*i/8
        line([[x+Math.cos(a)*(r-4),y+Math.sin(a)*(r-4)],[x+Math.cos(a)*(r-11),y+Math.sin(a)*(r-11)]],z.ice?'#c8ecff':'#ff9b78',2)
      }
      if(z.meteor){
        const dy=(1-f)*68
        line([[x+dy*.54,y-dy],[x+dy*.54+10,y-dy-23]],'#fa7c40',5)
        circle(x+dy*.54,y-dy,6.7,'#df592c','#ffb657',2)
        circle(x+dy*.54,y-dy,3.3,snow)
      }
    }
  }
  function scenery(g){
    const b=g.bamboo
    if(b){
      c.save();c.translate(b.x,b.y)
      const col='#97ffb5'
      circle(0,0,20,'rgba(30,80,49,.48)',col,1.4)
      arc(0,0,24,-TAU/4,TAU*(b.until-g.t)/7-TAU/4,gold,2.4)
      for(let j=-1;j<=1;j++){
        c.save();c.rotate(j*.27)
        const h=j?24:36
        box(-4,-h,8,h,3,'#229b67','#0d2d32',1.4)
        for(let i=5;i<h;i+=11)line([[-4,-i],[4,-i]],col,2)
        if(j)line([[0,-15],[j*8,-22],[j*15,-23],[0,-15]],col,1,col)
        c.restore()
      }
      line([[3,-45],[-5,-32],[3,-32],[-3,-22]],gold,3.5)
      txt('引雷竹',0,32,12,col,'center',true,3)
      c.restore()
    }
    for(const q of g.embers){
      const {x,y,r,life}=q
      c.save();c.globalAlpha=Math.min(1,life*3)
      circle(x,y,r,'rgba(194,47,18,.5)',life<1.85?'#ff8a54':'#f3bd6a',1.8)
      for(const i of [-1,0,1]){
        const dx=i*7+x
        line([[dx-4,y+4],[dx+2*Math.sin(life*16+i),y-8-5*Math.cos(life*13+i)],[dx+4,y+4]],'#ff974d',1,'#ff622e')
        circle(dx,y+2,2.5,gold)
      }
      c.restore()
    }
  }
  const paper=B.tint.paper,violet=B.tint.stars,silk=B.tint.cord
  function beam(a,b,color,width){
    line([[a.x,a.y],[b.x,b.y]],color,width)
  }
  function glint(x,y,r,col){
    line([[x,y-r],[x+r*.26,y-r*.26],[x+r,y],[x+r*.26,y+r*.26],
      [x,y+r],[x-r*.26,y+r*.26],[x-r,y],[x-r*.26,y-r*.26],[x,y-r]],col,.8,col)
  }
  function face(s,fill){
    if(s.valid)line([...s.points,s.points[0]].map(q=>[q.x,q.y]),null,1,fill)
  }
  function starLines(s,t,color,bright=false){
    for(const [a,b] of s.edges){
      beam(a,b,bright?'rgba(255,240,255,.49)':'rgba(27,13,65,.55)',bright?6:3.7)
      beam(a,b,color,bright?2.2:1.4)
      const u=(t*.66)%1
      glint(a.x+u*(b.x-a.x),a.y+u*(b.y-a.y),bright?5:3,snow)
    }
  }
  function forecast(s,t){
    c.save()
    face(s,'rgba(210,173,255,.09)')
    if(c.setLineDash)c.setLineDash([5,6])
    c.lineDashOffset=-t*16
    for(const [a,b] of s.edges)beam(a,b,s.valid?'#ead8ff':'#b7a6e4',1.4)
    c.restore()
  }
  function starField(g){
    const a=g.arts,s=a.sigil,t=g.t
    if(!s)return
    const preview=a.preview(g),old=s.eyes
    const drawPreview=g.lock||g.next-t<1.6
    if(s.edges.length){
      c.save()
      if(drawPreview)c.globalAlpha=.56
      const charged=g.mod.gold&&g.mod.paired&&B.inside(s,g.p)
      face(s,charged?'rgba(255,199,77,.18)':s.water?'rgba(60,211,255,.23)':'rgba(114,70,207,.19)')
      starLines(s,t,charged?gold:s.water?cyan:violet)
      c.restore()
    }
    if(a.shadow){
      c.save();c.translate(g.p.x-a.shadow.origin.x,g.p.y-a.shadow.origin.y)
      const life=(g.frame-a.shadow.start)/120
      c.globalAlpha=.72*(1-life*.45)
      face(s,'rgba(197,153,255,.23)')
      if(c.setLineDash)c.setLineDash([10,4])
      for(const [u,v] of s.edges)beam(u,v,'#f4dcff',2)
      c.restore()
    }
    if(drawPreview)forecast(preview,t)
    for(let i=0;i<s.points.length;i++){
      const q=s.points[i],shade=s.temporary&&i===2?paper:violet
      circle(q.x,q.y,9,'rgba(25,13,64,.84)',shade,1.6)
      glint(q.x,q.y,6+Math.sin(i+t*4),snow)
      arc(q.x,q.y,12,t+i,t+i+2.5,shade,1.6)
      arc(q.x,q.y,12,t+i+Math.PI,t+i+5.64,shade,1.6)
    }
    if(g.lesson&&g.fusions)return
    if(g.mod.paired&&g.mod.rain&&old.length>=2){
      const goal=old[old.length-2]
      const ready=g.trail.some(q=>q.t>=g.next-4&&B.dist(q,goal)<=g.water)
      circle(goal.x,goal.y,15+Math.sin(t*6)*2,null,cyan,2)
      txt(ready?'已连水':'回踩',goal.x,goal.y-27,12,cyan,'center',true,3)
    }
    if(g.mod.paired&&g.mod.cord){
      const target=a.cord&&a.cord.pluck?s:drawPreview&&preview.valid?preview:null
      if(target){
        const [u,v]=target.points
        const mid={x:(u.x+v.x)/2,y:(u.y+v.y)/2}
        beam(u,v,'rgba(255,122,207,.53)',6)
        beam(u,v,silk,2)
        glint(mid.x,mid.y,7+Math.sin(t*12),snow)
        if(a.cord||g.lock)txt('穿线',mid.x,mid.y-14,12,silk,'center',true,3)
      }
    }
  }
  function windSpiral(q,r,t,color,width){
    c.save();c.translate(q.x,q.y)
    for(let i=0;i<5;i++){
      c.save();c.rotate(i*TAU/5+t*4)
      c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(r*.9,-r*.58,r*.35,-r*.43)
      c.strokeStyle=color;c.lineWidth=width;c.stroke();c.restore()
    }
    c.restore()
  }
  function paperSeals(g){
    const a=g.arts,t=g.t,L=g.lock
    const marks=L?L.dolls:[a.footprint(g)]
    if(!L&&g.master==='paper')marks.push(a.footprint(g,true))
    for(const [i,q] of marks.entries()){
      if(!q)continue
      const col=i?'#ffe7ac':paper
      if(!L){
        c.save();c.translate(q.x,q.y)
        c.globalAlpha=.77
        circle(0,0,12,'rgba(62,16,25,.65)',col,1.25)
        for(const k of [-1,1]){
          const x=k*3.8,y=k*2
          line([[x+k,y-6],[x,y-2]],col,4.4)
          circle(x,y+3,1.9,col)
        }
        arc(0,0,15,t*3,t*3+2.3,snow,1.5)
        c.restore()
        continue
      }
      const r=a.dollRange
      circle(q.x,q.y,r,'rgba(255,138,100,.13)',col,1.4)
      arc(q.x,q.y,r-3,-TAU/4,(1-(g.next-t)/.75)*TAU-TAU/4,col,2)
      if(g.mod.lure)for(let j=0;j<8;j++){
        const f=j*TAU/8-t*2
        arc(q.x,q.y,a.lureRange,f,f+.34,col,1.3)
      }
      if(i===0&&g.mod.paired&&g.mod.wind)windSpiral(q,a.vortexRange,t,B.tint.wind,2)
      for(let j=0;j<3;j++){
        const f=t*4+j*TAU/3
        glint(q.x+Math.cos(f)*r,q.y+Math.sin(f)*r,3.5,col)
      }
      circle(q.x,q.y,7,'rgba(56,23,27,.5)',col,1.4)
      sprites.emblem(c,q.x,q.y-16+Math.sin(t*7)*3,'paper',34,t+i)
    }
  }
  function thread(a,b,width,second){
    const col=second?paper:silk
    beam(a,b,second?'rgba(255,143,111,.32)':'rgba(255,103,188,.32)',width)
    beam(a,b,col,4.8);beam(a,b,snow,1.8)
  }
  function cords(g){
    const q=g.arts.cord,p=g.p
    if(!q)return
    const wait=(q.start-g.frame)/q.delay
    if(q.wide&&g.frame<q.start+6)windSpiral(q.arms[0].start,g.wind,g.t,B.tint.wind,1.7)
    for(const {start:a,second} of q.arms){
      const col=second?paper:q.charged?gold:silk
      if(wait>0){
        c.save()
        if(c.setLineDash)c.setLineDash([6,5])
        c.lineDashOffset=-g.t*44
        beam(a,p,col,2.2)
        c.restore()
        arc(a.x,a.y,16,-TAU/4,TAU*(1-wait)-TAU/4,col,3)
        glint(a.x,a.y,7,col)
        glint(a.x+(p.x-a.x)*(1-wait),a.y+(p.y-a.y)*(1-wait),5,snow)
      }else{
        if(q.wide)beam(a,{x:(a.x+p.x)/2,y:(a.y+p.y)/2},'rgba(151,242,208,.28)',.12*B.W)
        thread(a,p,.05*B.W,second)
        glint(a.x,a.y,10,col)
        const f=(g.t*4)%1
        glint(a.x+(p.x-a.x)*f,a.y+(p.y-a.y)*f,7,snow)
      }
    }
  }
  function guide(g){
    // Short arrows under the hero point to the next stopping point in a lesson.
    const p=g.p,q=g.waypoint,d=B.dist(p,q)
    if(d<8)return
    const dx=(q.x-p.x)/d,dy=(q.y-p.y)/d,col='#fff0a0'
    beam(p,q,'rgba(12,24,38,.66)',5)
    c.save()
    if(c.setLineDash)c.setLineDash([4,5])
    c.lineDashOffset=-g.t*20
    beam(p,q,col,1.7)
    c.restore()
    for(let i=13;i<d-7;i+=27){
      const x=p.x+dx*i,y=p.y+dy*i
      line([[x-5*dx+4*dy,y-5*dy-4*dx],[x,y],[x-5*dx-4*dy,y-5*dy+4*dx]],col,2)
    }
    circle(q.x,q.y,6,'#23303c',col,1.7)
    circle(q.x,q.y,2.2,col)
  }
  function ground(g){
    scenery(g)
    for(const q of g.pools){
      circle(q.x,q.y,39,'rgba(19,155,207,.5)',cyan,2)
      arc(q.x,q.y,36*(g.t%.6/.6),0,TAU,cyan,1)
    }
    if(g.mod.rain){
      trail(g.trail,'rgba(46,210,244,.46)',g.water*2)
      trail(g.trail,'rgba(9,92,165,.6)',g.water*1.65)
      for(let i=0;i<g.trail.length;i+=4){
        const pt=g.trail[i];arc(pt.x,pt.y,g.water*.62,i+g.t,i+g.t+1.7,'#9bffff',1)
      }
    }
    if(g.mod.stars)starField(g)
    if(g.mod.paper&&!(g.lesson&&g.fusions))paperSeals(g)
    if(g.arts.cord)cords(g)
    for(const f of g.fx){
      c.save()
      const t=f.age/f.life; c.globalAlpha=1-t
      if(f.type==='drum'||f.type==='grove'){
        const col=f.type==='drum'?gold:'#90ffc1'
        circle(f.x,f.y,f.radius*Math.sqrt(t),'rgba(140,235,163,.14)',col,3)
        circle(f.x,f.y,f.radius*t*.84,null,col,1.5)
      }else if(f.type==='wave'){
        circle(f.x,f.y,f.radius*(1-(1-t)**3),'rgba(255,196,59,.16)',gold,4)
      }else if(f.type==='exit'){
        c.translate(f.x,f.y)
        c.rotate(f.angle)
        arc(0,0,148,-.29,.29,'#8effca',4)
        for(let i=0;i<3;i++){
          const r=93+i*15+(t*40)%15
          line([[r,-9],[r+10,0],[r,9]],'#a3ffdd',3.2)
        }
      }else if(f.type==='water'){
        if(f.reverse){
          trail(f.trail,paper,5.5)
          for(let j=0;j<4;j++){
            const q=f.trail[Math.floor(((t+j*.25)%1)*f.trail.length)]
            if(q)glint(q.x,q.y,8,snow)
          }
        }else{
          trail(f.trail,'#acf6ff',g.water*1.75);trail(f.trail,'#fff',2)
          if(f.pond)circle(f.pond.x,f.pond.y,62,'rgba(101,215,255,.6)',cyan,2)
        }
      }else if(f.type==='triangle'){
        const s=f.sigil,col=f.plucked?silk:s.water?cyan:violet
        c.translate(f.dx||0,f.dy||0)
        face(s,f.plucked?'rgba(255,148,218,.47)':s.water?'rgba(55,224,255,.51)':'rgba(191,148,255,.43)')
        starLines(s,g.t,col,!f.shadow)
        if(!f.shadow)for(const q of s.points)glint(q.x,q.y,13+11*t,snow)
      }else if(f.type==='drawIn'){
        beam(f,f.end,'#99ffe1',3)
      }
      c.restore()
    }
    for(const z of g.zones)zone(z,g)
    for(const e of g.enemies){
      if(e.dash&&!e.dash.leap&&e.dash.wait>0){
        const x=e.dash.x,y=e.dash.y
        line([[e.x,e.y],[x,y]],'rgba(255,72,48,.35)',e.r*1.85)
        line([[e.x,e.y],[x,y]],'#ff9773',1.5)
        c.save();c.translate(x,y);c.rotate(Math.atan2(y-e.y,x-e.x))
        for(let r=24;r<Math.hypot(e.x-x,e.y-y);r+=56)
          line([[-r-8,-5],[-r,0],[-r-8,5]],'#ffd09b',2)
        c.restore()
        circle(x,y,e.r*.82,'rgba(205,41,23,.4)','#ffa578',1)
      }
    }
  }
  function seal(g){
    const L=g.lock,p=g.p
    if(!L)return
    const d=B.dist(p,L),s=1-(g.next-g.t)/.75,good=d>=g.core&&d<=g.edge
    c.save();c.translate(L.x,L.y)
    if(g.mod.wind){
      const col=L.strong?'#d5ffe0':'#8effd6'
      for(let i=0;i<6;i++){
        c.save();c.rotate(i*TAU/6+s*3.6)
        c.beginPath();c.moveTo(g.wind,0);c.quadraticCurveTo(g.wind*.94,-g.wind*.67,g.wind*.37,-g.wind*.48)
        c.strokeStyle=col;c.lineWidth=L.strong?2.8:1.4;c.stroke();c.restore()
      }
    }
    circle(0,0,g.radius,'rgba(30,21,45,.22)','rgba(185,232,255,.82)',1)
    const r=g.edge
    arc(0,0,(r+g.core)/2,0,TAU,good?'rgba(255,209,60,.69)':'rgba(255,181,30,.33)',r-g.core)
    circle(0,0,r,null,good?snow:gold,good?2.5:1.5)
    const shield=p.shield>=1,col=shield?gold:'#ff7265'
    circle(0,0,g.core,shield?'rgba(251,194,54,.67)':'rgba(214,51,43,.72)',col,1.6)
    for(let i=0;i<12;i++){
      c.rotate(TAU/12)
      line([[0,r-2],[0,r-6]],'#ffecad',1.7)
      if(i%3===0)line([[-3,g.radius+2],[0,g.radius+6],[3,g.radius+2]],'#ffedbe',1.4)
    }
    if(shield){
      const path=[]
      for(let i=0;i<=6;i++)path.push([Math.sin(i*TAU/6)*21,Math.cos(i*TAU/6)*21])
      line(path,'#fff9a1',2)
    }else{
      line([[5,-17],[-7,1],[5,1],[-4,16]],'#ffddc4',3.4)
    }
    arc(0,0,g.radius+2,-Math.PI/2,TAU*s-Math.PI/2,snow,3)
    c.restore()
  }
  function effects(g,top){
    for(const f of g.fx){
      c.save()
      const t=f.age/f.life,x=f.x,y=f.y
      c.globalAlpha=Math.min(1,(1-t)*1.8)
      switch(f.type){
        case 'lightning':{
          const col=f.surge?'#d6aaff':f.catching?gold:'#91eaff'
          circle(x,y,f.radius*(.4+.7*Math.sqrt(t)),'rgba(207,248,255,.26)',col,2)
          c.globalAlpha*=1-t
          bolt(x+29,top-20,x,y,f.seed+Math.floor(t*5),f.surge?8:5.6,col)
          bolt(x-51,top-20,x+10,y-60,5+f.seed,1.6,col)
          for(let i=0;i<8;i++){
            const a=i*TAU/8+.6*f.seed
            bolt(x,y,x+Math.cos(a)*f.radius,y+Math.sin(a)*f.radius,i+f.seed,1.4,col)
          }
          break
        }
        case 'echoBolt':
          circle(x,y,f.radius*(.5+.55*Math.sqrt(t)),'rgba(255,159,117,.22)',paper,2)
          c.globalAlpha*=1-t
          bolt(x-22,top-20,x,y,f.seed+Math.floor(t*6),2.8,paper)
          for(let j=0;j<7;j++){
            const a=j*2.4+f.seed,r=Math.sqrt(t)*f.radius
            const u=x+Math.cos(a)*r,v=y+Math.sin(a)*r-8
            line([[u,v],[u+Math.sin(a+t*3)*5,v+Math.cos(a+t*3)*8]],j%2?paper:snow,3.5)
          }
          break
        case 'slash':{
          const b=f.end,col=f.second?paper:f.charged?gold:silk
          const dx=b.x-x,dy=b.y-y,ratio=Math.sin(t*3)*.04,u=x+dx*.5,v=y+dy*.5
          if(f.wide)beam(f,{x:u,y:v},'rgba(120,243,205,.36)',.12*B.W)
          thread(f,b,.05*B.W*(1-t),f.second)
          line([[x,y],[u+dy*ratio,v-dx*ratio],[b.x,b.y],[u-dy*ratio,v+dx*ratio],[x,y]],col,1,snow)
          glint(x,y,8*(1-t),col);glint(b.x,b.y,10*(1-t),col)
          if(f.side)glint(u,v,15*(1-t),snow)
          break
        }
        case 'cut':
          line([[x-10,y+5],[x+10,y-12]],f.combo?cyan:silk,2.4)
          glint(x,y-4,9*(1-t),snow)
          break
        case 'strip':strip(f,1,true);break
        case 'shock':
          if(f.inner){
            arc(x,y,f.inner+(f.radius-f.inner)*t,0,TAU,f.ice?'rgba(163,231,255,.78)':'#ffb765',10)
            break
          }
          circle(x,y,f.radius*(.7+.3*t),f.ice?'rgba(113,207,255,.4)':'rgba(248,82,24,.36)',f.ice?cyan:'#ffbc75',4)
          for(let i=0;i<10;i++){
            const a=i*TAU/10, dx=Math.cos(a)*f.radius,dy=Math.sin(a)*f.radius
            line([[x+dx*.28,y+dy*.28],[x+dx*.6+4,y+dy*.6-3],[x+dx,y+dy]],'#ffd9a2',1.8)
          }
          break
        case 'chain':
          if(f.sky)bolt(f.tx-26,top-9,f.tx,f.ty,f.seed,3.6,'#ceb6ff')
          bolt(x,y-12,f.tx,f.ty,f.seed,2.3,'#bfa1ff')
          circle(f.tx,f.ty,7+t*20,null,'#eccbff',2)
          break
        case 'break':
          txt(f.text||'反击',x,y+43+12*t,17,gold,'center',true,3)
          break
        case 'spark':
          bolt(x,y-22,f.tx,f.ty,7,2,f.fan?'#89ffd4':'#ffe181')
          break
        case 'burst':
          for(let j=0;j<8;j++){
            const a=j*2.4+f.seed,dx=Math.cos(a),dy=Math.sin(a),r=(13+j*2)*Math.sqrt(t)
            line([[x+dx*r,y-9+dy*r],[x+dx*(r+4),y-9+dy*(r+4)]],j%2?f.col:gold,2)
          }
          break
        case 'number':
          txt(f.text,x,y-45-t*18,f.size,f.col,'center',true,3)
      }
      c.restore()
    }
    for(const b of g.shots){
      const col=b.ice?'#a6f7ff':'#ffb875'
      line([[b.x-b.vx*.13,b.y-b.vy*.13],[b.x,b.y]],b.ice?'#6598eb':'#f97655',3)
      if(b.feather){
        c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy,b.vx))
        line([[-13,0],[-1,-5],[7,0],[-1,5],[-13,0]],gold,1.6,'#eb3226');c.restore()
      }else{
        circle(b.x,b.y,b.split?8.5:6,b.ice?'#835bde':'#f83544',col,1.7)
        if(b.split)circle(b.x,b.y,11,null,snow,1)
      }
      circle(b.x,b.y,2.7,snow)
    }
  }
  function draw(g,h){
    const p=g.p,t=g.t,L=g.lock
    const left=p.x-195+Math.sin(t*146)*g.shake,top=p.y-h*.549+Math.cos(t*185)*g.shake
    terrain.draw(c,left,top,390,h,t,makeCanvas,g.realm.id)
    c.lineCap='round';c.lineJoin='round';c.save();c.translate(-left,-top)
    ground(g);seal(g)
    if(g.lesson&&g.auto&&!g.fusions)guide(g)
    for(const e of g.enemies){
      if(e.x<left-40||e.x>left+430||e.y<top-20||e.y>top+h+70)continue
      c.save()
      c.globalAlpha=Math.min(1,e.age*4)
      if(e.slowUntil>t)arc(e.x,e.y,e.r+3,t*3,t*3+4.7,violet,2.2)
      if(e.boost>t){
        for(const k of [-1,1]){
          const x=e.x+k*8,y=e.y+5-((t*28)%5)
          line([[x-3,y+3],[x,y],[x+3,y+3]],gold,1.5)
        }
      }
      if(e.armored&&!e.egg){
        circle(e.x,e.y-29,42,'rgba(71,146,220,.35)','#8ed4ff',2.4)
        for(let j=0;j<5;j++)arc(e.x,e.y-29,46,t*1.8+j*TAU/5,t*1.8+j*TAU/5+.7,'#bdf5ff',2.2)
      }
      if(e.shell||e.guarding)arc(e.x,e.y-11,e.shell?23:17,-TAU*.5,0,'#99fcff',1.4)
      const leaping=e.dash&&e.dash.leap&&e.dash.wait<=0
      const lift=leaping?Math.max(0,Math.sin(Math.PI*e.dash.dur/.55))*41:0
      if(lift>0)circle(e.x,e.y,8,'rgba(16,25,48,.42)')
      sprites.foe(c,e.x,e.y-lift,t+e.max*.003,e.kind,e.face,e.hit>0,!!e.dash&&!leaping,e)
      if(e.big){
        const y=e.y-lift-(e.egg?59:e.boss?80:56)
        box(e.x-24,y,48,4,2,'#161c2a')
        box(e.x-24,y,48*e.hp/e.max,4,2,'#f28068')
      }
      c.restore()
    }
    const can=L&&B.dist(p,L)>=g.core&&B.dist(p,L)<=g.edge
    const catchable=L&&p.shield>=1&&B.dist(p,L)<g.core
    if(L){
      // Keep the safe band readable above the horde, below the hero.
      circle(L.x,L.y,g.edge,null,can?'#fff8b1':'rgba(255,220,123,.81)',can?2:1.1)
      circle(L.x,L.y,g.core,null,p.shield>=1?gold:'#ff837d',1.7)
    }
    circle(p.x,p.y,9,can?'#ffffa7':'rgba(0,0,0,.25)',can?gold:'#b3fff4',can?2:1)
    if(p.beast>0){
      for(let i=1;i<5;i++)circle(p.x-p.vx*i*6,p.y-14-p.vy*i*6,16-i*2,'rgba(255,198,69,.41)')
    }
    c.save()
    if(p.ifr>.2&&Math.sin(g.t*30)<-.3)c.globalAlpha=.73
    sprites.hero(c,p.x,p.y,t,p.vx,p.vy,{hurt:p.hit>0,shield:p.shield>=1,beast:p.beast>0,face:p.face})
    c.restore()
    if(can){
      for(let i=-1;i<2;i++)circle(p.x+i*10,p.y+12-Math.abs(i)*2,3,gold,'#733e14',1)
    }else if(!L&&g.next-t<1.18){
      arc(p.x,p.y-61,8,0,TAU,'#28303f',3)
      arc(p.x,p.y-61,8,-TAU/4,TAU*(1.18-g.next+t)/.43-TAU/4,cyan,2.7)
    }
    effects(g,top)
    if(L){
      const text=catchable?'接雷':can?'借雷':B.dist(p,L)<g.core?'快撤':'已避开'
      const col=can||catchable?gold:text==='快撤'?'#ffad91':'#b7ffe3'
      circle(p.x,p.y,4.2,col,'#0a2037',1.9)
      txt(text,p.x,p.y-59,14,col,'center',true,3)
    }else if(g.result&&g.result.until>t&&!(g.lesson&&g.fusions)){
      const {text,good,bad}=g.result
      const n=g.combo>=3?'  ·  斩 '+g.combo:''
      c.save();c.globalAlpha=Math.min(1,(g.result.until-t)*4)
      txt(text+n,p.x,p.y-66-14*(1.18-g.result.until+t),good?19:15,bad?'#ff927a':good?gold:snow,'center',true,4)
      c.restore()
    }
    const eye=g.zones.find(z=>z.eye),elite=g.big
    if(eye){
      const safe=B.dist(g.p,eye)<eye.inner
      circle(eye.x,eye.y,eye.inner,null,safe?'#a9ffde':'#4affa7',1.9)
      const call=eye.scales&&elite&&elite.armored?(safe?'借雷破鳞':'向蛟身靠近'):(safe?'潮眼内借雷':'进青圈避浪')
      txt(call,eye.x,eye.y+eye.inner+16,15,'#a2ffda','center',true,3.5)
    }
    if(elite&&elite.egg){
      const b=elite
      circle(b.x,b.y,g.radius+b.r*.32,null,'rgba(255,207,118,.73)',1.5)
      const dx=b.x-p.x,dy=b.y-p.y
      const tx=p.x+Math.max(-122,Math.min(122,dx)),ty=p.y+Math.max(156-h*.549,Math.min(h*.451-112,dy+38))
      box(tx-67,ty-12,134,24,10,'rgba(33,16,27,.78)','#c08351')
      txt((2-b.egg.hits)+' 雷破卵  ·  '+(b.egg.until-t).toFixed(1)+' 秒',tx,ty,14,gold,'center',true,2)
    }
    const danger=g.zones.find(z=>z.reason==='雷牛震地'&&z.remain<.91)
    if(danger)txt(g.big&&g.big.armored?'冲出红圈破甲！':'震地 · 撤离红圈',danger.x,danger.y+danger.r+13,15,'#ffcc91','center',true,3)
    c.restore()
    // The immobile egg can leave the screen. Point to any distant elite or boss.
    if(elite){
      const dx=elite.x-left-195,dy=elite.y-26-top-h*.549
      const scale=Math.max(Math.abs(dx)/168,dy>0?dy/(h*.451-102):-dy/(h*.549-149))
      if(scale>1.07){
        const x=195+dx/scale,y=h*.549+dy/scale
        c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx))
        circle(0,0,12,'#152539',gold,1.4)
        line([[-4,-6],[8,0],[-4,6],[-1,0],[-4,-6]],gold,1,gold)
        c.restore()
      }
    }
    if(p.hit>0){
      const grd=c.createRadialGradient(195,h/2,115,195,h/2,h*.55)
      grd.addColorStop(0,'rgba(255,65,52,0)');grd.addColorStop(1,'rgba(255,65,52,'+p.hit+')')
      c.fillStyle=grd;c.fillRect(0,0,390,h)
    }
  }
  return draw
}
if(typeof module!=='undefined')module.exports=ThunderWorld

;
function ThunderUI(c,B,sprites) {
  const tau=Math.PI*2, milk='#fff7dd', gold='#ffda8b', pale='#bfdcd9', ink='#0c2131', vermilion='#ef6552'
  const body='"PingFang SC","Microsoft YaHei",sans-serif', serif='"STKaiti","Kaiti SC","Songti SC","SimSun",serif'
  function txt(str,x,y,size,col=milk,align='center',bold=false,outline=0,face=body){
    c.fillStyle=col;c.font=(bold?'bold ':'')+size+'px '+face;c.textAlign=align;c.textBaseline='middle'
    if(outline){c.strokeStyle='rgba(10,20,35,.8)';c.lineJoin='round';c.lineWidth=outline;c.strokeText(str,x,y)}
    c.fillText(str,x,y)
  }
  function fit(str,x,y,size,width,col,align='center',bold=false,outline=0){
    c.font=(bold?'bold ':'')+size+'px '+body
    const w=c.measureText(str).width
    txt(str,x,y,w>width?size*width/w:size,col,align,bold,outline)
  }
  function wrap(str,x,y,size,max,col,align='left'){
    let row='',lines=[]
    c.font=size+'px '+body
    // Keep a value, its unit and its punctuation on one line (e.g. "180 点。").
    const words=str.match(/(?:\d+(?:\.\d+)?(?:\s*[点秒次%只枚层道帧血])?|[A-Za-z]+|.)[，。、！？；：）」]*/g)||[]
    for(const word of words){
      if(row&&c.measureText(row+word).width>max){lines.push(row.trim());row=''}
      if(row||word.trim())row+=word
    }
    if(row)lines.push(row.trim())
    lines.forEach((r,i)=>txt(r,x,y+i*size*1.5,size,col,align))
  }
  function finish(fill,edge,width){
    if(fill){c.fillStyle=fill;c.fill()}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
  }
  function box(x,y,w,h,r,fill,edge,width=1){
    if(w<=0||h<=0)return
    r=Math.min(r,h*.5,w*.5)
    c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
    c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)
    c.closePath();finish(fill,edge,width)
  }
  function circle(x,y,r,fill,edge,width=1){
    c.beginPath();c.arc(x,y,r,0,tau);finish(fill,edge,width)
  }
  function arc(x,y,r,a,b,col,w){
    c.beginPath();c.arc(x,y,r,a,b);finish(null,col,w)
  }
  function line(points,col,width=1,fill){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
    finish(fill,col,width)
  }
  function grad(y,h,...cols){
    const g=c.createLinearGradient(0,y,0,y+h)
    cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col))
    return g
  }
  function plate(x,y,w,h,b,fill,edge,width=1){
    line([[x+b,y],[x+w-b,y],[x+w,y+b],[x+w,y+h-b],[x+w-b,y+h],[x+b,y+h],[x,y+h-b],[x,y+b],[x+b,y]],edge,width,fill)
  }
  function gem(x,y,r,col){
    line([[x-r,y],[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col,1,col)
  }
  function heading(str,x,y,n=24){
    txt(str,x,y,n,gold,'center',true,2,serif)
    const off=Math.min(124,str.length*n*.5+16)
    for(const k of [-1,1]){
      gem(x+k*off,y,2.7,gold)
      line([[x+k*(off+6),y],[x+k*(off+32),y]],'#ba9458')
    }
  }
  function button(a,id,str,x,y,w,h,primary=true){
    const hot=a.hover===id,held=a.held===id
    a.add(id,x-w/2,y-h/2,w,h)
    c.save();c.translate(x,y+(held?2:0))
    const X=-w/2,Y=-h/2
    if(primary){
      plate(X,Y+3,w,h,15,'#713322','#381c1f',1)
      plate(X,Y,w,h,15,grad(Y,h,hot?'#fffbe4':'#fff1bd','#ffda7d','#eda04a'),'#fff2bc',1.6)
      plate(X+4,Y+4,w-8,h-8,12,null,'#9c5c31',1.1)
      for(const s of [-1,1]){
        const u=s*(w/2-24)
        gem(u,0,4,'#9c552b')
        line([[u-s*6,-7],[u-s*13,0],[u-s*6,7]],'#a6632c',1.2)
      }
    }else{
      plate(X,Y,w,h,10,hot?'#204656':'rgba(9,29,43,.93)','#bb965f',1.2)
    }
    txt(str,0,0,primary?Math.min(24,h*.45):17,primary?'#472716':milk,'center',true,0,serif)
    c.restore()
  }
  function roundButton(a,id,x,y){
    if(id==='mute'&&a.silent)return
    a.add(id,x-22,y-22,44,44)
    c.save();c.translate(x,y)
    circle(0,0,17,a.hover===id?'#366170':'rgba(7,24,38,.81)','#eed296',1.15)
    if(id==='mute'){
      line([[-9,-3],[-5,-3],[0,-7],[0,7],[-5,3],[-9,3],[-9,-3]],milk,1.4,milk)
      if(a.muted){
        line([[4,-3],[10,3]],milk,1.8);line([[4,3],[10,-3]],milk,1.8)
      }else{
        arc(1,0,5,-.82,.82,milk,1.6);arc(1,0,9,-.79,.79,milk,1.5)
      }
    }else if(id==='pause'){
      box(-5,-6,3.5,12,1,milk);box(1.5,-6,3.5,12,1,milk)
    }else{
      line([[-5,-5],[5,5]],milk,2);line([[-5,5],[5,-5]],milk,2)
    }
    c.restore()
  }
  function mark(x,y,key,size=22){
    const col=B.tint[key]
    if(sprites&&sprites.emblem&&B.skills[key]){
      circle(x,y,size*1.16,'#0a202b',col,1.1)
      circle(x,y,size*1.03,null,'#9b845c',.7)
      sprites.emblem(c,x,y,key,size*2,0)
      return
    }
    c.save();c.translate(x,y);c.scale(size/22,size/22)
    c.rotate(Math.PI/4);box(-17,-17,34,34,6,ink,col,1.3);box(-14,-14,28,28,5,null,col,.65);c.rotate(-Math.PI/4)
    txt(B.glyph[key],0,0,21,col,'center',true,0,serif);c.restore()
  }
  function img(o){return o && o.width>0 && o.height>0 && o.complete!==false}
  function backdrop(a,dim=false){
    const w=a.w,h=a.h,im=a.bg,wide=w/h>1.09
    box(0,0,w,h,0,'#061c2a')
    if(img(im)){
      const fh=wide?h:h*.696
      const scale=Math.max(w/im.width,fh/im.height)
      const iw=im.width*scale,ih=im.height*scale
      const left=wide?(w-iw)*.55:Math.min(0,Math.max(w-iw,w*.54-iw*.765))
      const top=wide?(h-ih)*.32:(fh-ih)*.22
      c.drawImage(im,left,top,iw,ih)
      if(!wide) box(0,h*.4,w,h*.6,0,grad(h*.4,h*.29,'rgba(6,28,42,0)','rgba(6,28,42,.56)','#061c2a'))
    }
    if(dim){
      box(0,0,w,h,0,dim==='menu'?'rgba(4,15,26,.63)':'rgba(4,15,26,.83)')
      return
    }
    for(let i=0;i<36;i++){
      const q=(i*137.723+a.clock*(4+i%7))%(h+45),u=((i*227.829)%w)+12*Math.sin(i+a.clock*.5)
      c.globalAlpha=.48+.39*Math.sin(i+a.clock*.8)
      circle(u,h-q,1+i%3*.25,'#ffd979')
      line([[u-2,h-q+4],[u,h-q]],'#eea843',.6)
    }
    c.globalAlpha=1
  }
  // Small landscape paintings double as the scene selectors and the atlas backdrop.
  function landscape(m,x,y,w,h){
    const i=m.id
    const colors=[
      ['#346969','#b7c280','#367665','#174643','#0b2d33'],
      ['#425485','#a7def2','#658cb8','#304d78','#152849'],
      ['#8b3948','#f69655','#ad5051','#632d42','#301d34']
    ][i]
    c.save();c.translate(x,y);c.scale(w/100,h/72)
    c.beginPath();c.rect(0,0,100,72);c.clip()
    box(0,0,100,72,0,grad(0,54,colors[0],colors[1]))
    c.save();c.translate(71,19);c.scale(h/72*100/w,1)
    circle(0,0,12,i===1?'#daf5ff':'#ffdb8e');c.restore()
    const ridge=(points,color)=>line([...points,[106,74],[-6,74],points[0]],color,1,color)
    ridge([[-5,35],[13,19],[20,23],[29,14],[45,30],[65,21],[81,31],[104,18]],colors[2])
    if(!i){
      for(const [u,v,r] of [[2,25,9],[9,19,4],[18,29,7],[87,26,6],[96,20,9]]){
        line([[u-r+1,65],[u-r+2,v],[u,v-3],[u+r-2,v],[u+r,64]],colors[3],1,colors[3])
        circle(u,v-4,r*.7,colors[3])
      }
      for(let j=0;j<3;j++){
        const u=7+j*3
        line([[u,53],[u+5*j,12]],colors[4],1.5)
        line([[u+3,34],[u+13,22],[u+4,26],[u+3,34]],colors[4],.6,colors[4])
      }
    }else if(i===1){
      ridge([[-4,37],[18,11],[42,37],[65,40],[91,14],[105,32]],colors[3])
      line([[9,22],[18,11],[30,24],[19,19],[17,23],[15,18],[9,22]],'#b1e1ff',.8,'#b1e1ff')
      line([[79,26],[91,14],[97,21],[90,19],[86,26],[85,23]],'#c7e7ff',.8,'#c7e7ff')
      box(0,41,100,16,0,'#4c81ae')
      for(let j=0;j<4;j++)line([[4+j*3,44+j],[25+j*5,44+j]],'#98c7dc',.7)
    }else{
      ridge([[-4,40],[8,31],[21,15],[28,15],[41,30],[67,34],[88,23],[105,33]],colors[3])
      line([[0,42],[16,30],[18,25],[25,16],[28,23],[38,30]],'#ff8f4a',2)
      line([[20,15],[29,15]],'#ffde70',2)
      for(let j=0;j<8;j++)circle(18+(j*7)%13,4+j,.8,'#ffcf78')
    }
    ridge([[-5,40],[12,43],[23,50],[69,49],[93,36],[110,38]],colors[4])
    box(0,38,100,35,0,grad(38,32,'rgba(6,16,34,0)','rgba(7,19,31,.8)'))
    c.restore()
  }
  function portrait(kind,x,y,scale,t){
    c.save();c.translate(x,y);c.scale(scale,scale)
    sprites.foe(c,0,0,t,kind,1,false,false)
    c.restore()
  }
  function mapCard(a,m,x,y){
    const id='map'+m.id,on=a.realm===m,hot=a.hover===id||a.held===id
    const edge=on?gold:hot?milk:'#76918b'
    a.add(id,x-50,y-42,100,84)
    c.save();c.translate(x,y+(a.held===id?2:0))
    plate(-49,-39,98,79,9,'#071624',edge,on?2:1)
    c.save()
    plate(-46,-36,92,72,7,'#071624',null);c.clip()
    landscape(m,-46,-36,92,72)
    portrait(m.boss,0,13,.64,a.clock+m.id)
    if(!on&&!hot)box(-47,-37,94,74,0,'rgba(4,10,25,.28)')
    box(-48,11,96,28,0,grad(11,14,'rgba(0,18,22,0)','rgba(3,19,30,.95)'))
    c.restore()
    txt(m.name,0,25,16,on?gold:milk,'center',true,2,serif)
    if(!a.touch)txt(String(m.id+1),-36,-26,11,milk,'center',true,2)
    if(a.known.has(m.boss)){
      circle(33,-25,8,'#a43328','#ffbe84')
      txt('斩',33,-25,10,milk,'center',true,0,serif)
    }
    if(on){
      line([[-6,-45],[0,-38],[6,-45],[-6,-45]],gold,1,gold)
      line([[-19,39],[19,39]],milk,2)
    }
    c.restore()
  }
  function home(a){
    const w=a.w,h=a.h,wide=w/h>1.09
    backdrop(a)
    const x=wide?w*.252:w*.5
    const by=wide?h*.8:Math.min(h*.815,h-96-a.bottom)
    const tw=wide?Math.min(w*.404,h*.67):Math.min(w*.855,h*.423)
    const y=Math.min(h*(wide?.293:.555),by-(wide?165:175)-tw/3)
    if(img(a.logo))c.drawImage(a.logo,x-tw*.5,y-tw/3,tw,tw*2/3)
    else txt('道友，借个雷',x,y,tw/7,gold,'center',true,5,serif)
    if(a.screen==='home'){
      B.realms.forEach((m,i)=>mapCard(a,m,x+(i-1)*108,by-137))
      const my=by-63
      for(const hard of [false,true]){
        const cx=x+(hard?72:-72),id=hard?'hard':'normal',on=a.hard===hard
        const color=on?gold:'#c5d4d1'
        const fill=on?(hard?'#8b3527':'#1a6359'):a.hover===id?'#143f4e':'rgba(6,24,37,.9)'
        plate(cx-69,my-18,138,36,9,fill,on?'#ffe1a3':'#8b8e79',on?1.5:1)
        if(on)gem(cx-53,my,3,gold)
        txt(hard?'天劫 · '+a.realm.command:'初试 · 生存',cx+(on?3:0),my,16,color,'center',true,0,serif)
        a.add(id,cx-70,my-22,140,44)
      }
      button(a,'start','开 始 渡 劫',x,by,254,55)
      const hy=by+61
      for(const s of [-1,1])gem(x+s*48,hy,2.8,gold)
      for(const [i,id,name] of [[-1,'help','玩法说明'],[0,'training','合招谱'],[1,'book','三境妖谱']]){
        const u=x+i*100,hot=a.hover===id||a.held===id
        a.add(id,u-47,hy-21,94,44)
        txt(name,u,hy,i?17:18,hot||!i?gold:milk,'center',true,3,serif)
        line([[u-34,hy+13],[u+34,hy+13]],hot||!i?gold:'#927d5c',.85)
      }
      if(h-hy-a.bottom>=54&&a.best)txt(a.realm.name+'   ·   最高斩妖 '+a.best,x,hy+36,12,pale)
      roundButton(a,'mute',a.wx?30:w-35,Math.max(35,a.safe+19))
    }
  }
  function book(a){
    const h=580,y=(a.h-h)*.5,m=B.realms[a.page],kind=m.roster[a.entry]
    const [name,hp,,,skill,description,tip]=B.stats[kind],rank=B.ranks[kind]
    modal(a,y,h)
    heading('三境妖谱',195,y+33,24)
    roundButton(a,'back',a.wx&&y<a.safe+14?55:335,y+34)
    txt('已斩 '+a.known.size+' / '+Object.keys(B.stats).length+'   ·   '+m.terrain,195,y+62,13,pale)
    B.realms.forEach((r,i)=>{
      const x=88+i*107,id='page'+i,on=m===r
      a.add(id,x-51,y+76,102,40)
      plate(x-50,y+79,100,34,7,on?'#27515b':a.hover===id?'#224052':ink,on?r.color:'#4e6970',on?1.5:1)
      txt(r.name,x,y+96,16,on?r.color:pale,'center',true,0,serif)
    })
    m.roster.forEach((key,i)=>{
      const x=75+i%4*80,by=y+124+Math.floor(i/4)*82,id='entry'+i
      const sel=i===a.entry,hot=a.hover===id||a.held===id,rank=B.ranks[key]
      a.add(id,x-38,by,76,78)
      const color=rank===2?'#ff9a7b':rank===1?gold:pale
      plate(x-37,by,74,76,7,sel?'#375564':hot?'#294457':'#0a2334',sel?gold:rank?color:'#3b5866',sel?2:1)
      portrait(key,x,by+49,rank===2?.58:rank===1?.87:1.38,a.clock+i*.57)
      txt(B.stats[key][0],x,by+63,13.5,sel?gold:color,'center',true,0,serif)
      if(a.known.has(key)){
        circle(x+26,by+10,6.5,'#aa3d2f','#f8b66a')
        line([[x+23,by+10],[x+25,by+12],[x+29,by+8]],milk,1.4)
      }
      if(!a.touch)txt(String(i+1),x-27,by+11,10,pale)
    })
    const by=y+297
    plate(36,by,318,100,9,ink,'#9f835c',1)
    c.save();plate(37,by+1,316,98,8,ink,null);c.clip()
    landscape(m,36,by,210,106)
    const fade=c.createLinearGradient(97,0,235,0)
    fade.addColorStop(0,'rgba(9,29,43,0)');fade.addColorStop(.4,'rgba(9,29,43,.93)');fade.addColorStop(1,'#091d2b')
    box(37,by,318,101,0,fade)
    portrait(kind,90,by+86,[2.65,1.62,1][rank],a.clock)
    c.restore()
    txt(name,155,by+24,21,m.color,'left',true,1,serif)
    txt(['小妖','精英','妖王'][rank],336,by+24,13,gold,'right',true)
    txt(skill,155,by+52,16,milk,'left',true,0,serif)
    txt('气血 '+(rank===2&&a.hard?m.hardHP:hp)+'    ·    '+(a.known.has(kind)?'已斩获':'未斩获'),155,by+79,12,pale,'left')
    for(const [i,key,info] of [[0,'招式',description],[1,'应对',tip]]){
      const top=by+122+i*48
      txt(key,39,top,14,i?gold:m.color,'left',true,0,serif)
      wrap(info,82,top,13.5,264,milk)
    }
    if(a.g){
      button(a,'back','返回暂停',195,y+538,188,43)
    }else{
      button(a,'accept','选此境',104,y+537,124,43,false)
      button(a,'training','试战妖王',259,y+537,170,45)
    }
  }
  function training(a){
    const y=(a.h-580)/2,m=a.realm,n=a.preset
    const [one,two,s1,s2,master]=a.builds[n]
    const key=B.pairKey(one,two),[name,desc,tip]=B.pairs[key]
    modal(a,y,580)
    heading('合招谱',195,y+33,26)
    roundButton(a,'back',a.wx&&y<a.safe+14?55:335,y+34)
    txt('渡劫点亮  '+a.lit.size+' / '+B.presets.length+'     ·     试战可任选一招',195,y+61,13,pale)
    B.presets.forEach(([l,r],i)=>{
      const x=88+i%3*107,top=y+80+Math.floor(i/3)*47
      const id='recipe'+i,hot=a.hover===id||a.held===id,on=n===i
      const k=B.pairKey(l,r),found=a.lit.has(k)
      a.add(id,x-51,top-1,102,45)
      plate(x-50,top,100,41,7,on?'#674427':hot?'#255062':'#092434',on?gold:hot?milk:'#496d78',on?1.8:1)
      mark(x-37,top+15,l,8.4);mark(x-28,top+27,r,8.4)
      txt(B.pairs[k][0],x+15,top+21,14.5,on?gold:milk,'center',true,1,serif)
      if(found){
        circle(x+43,top+5,5.5,'#b33727','#ffa67c',.8)
        line([[x+40.5,top+5],[x+42,top+7],[x+45,top+3]],milk,1.3)
      }
    })
    const t=y+320
    plate(36,t,318,146,9,grad(t,146,'#183b4c','#0a1e30'),'#b8975f',1.2)
    for(const side of [-1,1]){
      const k=side<0?one:two,x=195+side*104
      const branch=B.branches[k].find(b=>b[0]===(side<0?s1:s2))[1]
      const col=B.tint[k]
      for(let i=0;i<3;i++){
        const f=(a.clock*.7+i/3)%1
        circle(x-side*(27+33*f),t+34+Math.sin(f*5)*4,1.7-f,col)
      }
      circle(x,t+34,26,'#0a202b',col,1.4)
      sprites.emblem(c,x,t+34,k,44,a.clock)
      txt(B.skills[k][0]+' · '+branch,x,t+74,12,col,'center',true)
    }
    txt(name,195,t+32,23,gold,'center',true,2,serif)
    txt('大成 · '+B.skills[master][2],195,t+59,12,B.tint[master],'center',true)
    line([[51,t+91],[339,t+91]],'#46606a')
    fit(desc,195,t+108,13,294,milk)
    txt(tip,195,t+130,13,gold,'center',true)
    txt(m.bossName+'   ·   '+(a.hard?'天劫':'初试')+' 30 秒   ·   不计入纪录',195,y+488,13,pale)
    button(a,'tune','调配功法',80,y+532,89,44,false)
    button(a,'watch','看演示',168,y+532,74,44,false)
    button(a,'duo'+n,'试战妖王',282,y+532,142,43)
  }
  function tune(a){
    const y=(a.h-580)/2,build=a.builds[a.preset]
    modal(a,y,580)
    heading('调配功法',195,y+33,24)
    roundButton(a,'back',a.wx&&y<a.safe+14?55:335,y+34)
    txt(B.pairs[B.pairKey(...build)][0]+'   ·   两门各择一个分支，再选大成',195,y+63,13,pale)
    for(let row=0;row<3;row++){
      const top=y+86+row*136,k=build[row],master=row===2
      const name=master?'功法大成':B.skills[k][0]
      if(!master)mark(57,top+10,k,12)
      txt(name,master?43:81,top+11,18,master?gold:B.tint[k],'left',true,0,serif)
      const options=master?build.slice(0,2).map(key=>[key,B.skills[key][2],B.skills[key][3]]):B.branches[k]
      options.forEach(([value,title,desc],i)=>{
        const id='option'+(2*row+i),on=build[row+2]===value
        const x=115+i*160,hot=a.hover===id||a.held===id,col=master?B.tint[value]:B.tint[k]
        a.add(id,x-77,top+30,154,44)
        plate(x-75,top+32,150,40,8,on?'#295165':hot?'#223d50':ink,on?col:'#48626e',on?1.6:1)
        txt(title,x,top+52,17,on?col:milk,'center',true,1,serif)
        if(!a.touch)txt(String(2*row+i+1),x-61,top+52,11,pale)
        if(on)line([[x+51,top+52],[x+55,top+56],[x+63,top+47]],col,2.2)
        if(on)wrap(desc,44,top+94,13.5,302,milk)
      })
    }
    button(a,'defaults','恢复推荐',104,y+532,124,45,false)
    button(a,'duo'+a.preset,'试战妖王',259,y+532,170,47)
  }
  function motionTip(g){
    const m=g.mod,a=g.arts,c=a.cord
    if(c){
      const n=(c.start-g.frame)/60
      if(c.pluck)return '越过粉色阵边，拨响三弦'
      if(n>0)return (c.charged?'拔刀':'拉索')+' '+n.toFixed(1)+' 秒  ·  立即横切'
      return c.arms.length===2?'两索合剪，转身横扫':'转身扫过身侧妖怪'
    }
    if(m.stars&&g.next-g.t<1.65){
      const s=a.preview(g)
      if(s.temporary)return '纸人补位  ·  预备成阵'
      if(s.valid&&m.cord&&m.paired)return '落雷后穿过粉色对边'
      if(s.valid)return '三角成形  ·  将妖引入阵内'
      if(s.eyes.length===3)return g.lock?'三点太直，下次横移':'横移拉开三角'
      if(s.eyes.length<=a.eyes.length)return '远离旧阵眼，另选落点'
      return '阵眼 '+a.eyes.length+' / 3  ·  分三处定雷'
    }
    if(m.gold&&g.p.shield<1&&(!g.pair||g.lock))return '护体未满，跑动蓄盾或踩金环'
    if(m.paired)return g.pair[2]
    if(g.pair)return g.stage===3?'再进阶一门，领悟合招':'两门各选一个分支后领悟'
    return B.skills[g.skills[0]][4]
  }
  function guideEdge(g,h,top,bottom){
    // Mark only the point that can trigger a pair. Keep the outermost arrow
    // lane free for the boss indicator, even when both targets are off screen.
    let q,key
    const eyes=g.arts.eyes
    if(g.mod.paper&&!g.arts.cord){
      key='paper'
      q=g.lock?g.lock.dolls[0]:g.arts.footprint(g)
    }else if(g.mod.rain&&g.mod.paired&&eyes.length>=2){
      key='rain';q=eyes[eyes.length-2]
      if(g.trail.some(pt=>pt.t>=g.next-4&&B.dist(pt,q)<=g.water))return
    }
    if(!q)return
    const cy=h*.549,dx=q.x-g.p.x,dy=q.y-g.p.y
    if(Math.abs(dx)<179&&cy+dy>top&&cy+dy<bottom)return
    const scale=Math.max(Math.abs(dx)/142,dy<0?-dy/(cy-top-15):dy/(bottom-cy-15))
    const x=195+dx/scale,y=cy+dy/scale,col=B.tint[key]
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx))
    line([[16,-4],[22,0],[16,4]],col,2.2)
    c.restore()
    mark(x,y,key,10)
  }
  function hud(a){
    const g=a.g,p=g.p,h=a.h,top=a.safe+9
    const barTop=top+(a.wx?28:0)
    box(0,0,390,barTop+113,0,grad(0,barTop+113,'rgba(4,21,31,.97)','rgba(4,21,31,.62)','rgba(4,21,31,0)'))
    const y=barTop+17
    box(14,y-14,133,29,14,'#0a2130','#9d926a')
    box(19,y-9,123*p.hp/p.max,18,9,grad(y-9,18,'#ff9682','#e05249','#b63c36'))
    txt('气血  '+Math.ceil(p.hp)+' / '+p.max,80,y,13,milk,'center',true,2)
    txt(a.time(180-g.t,true),195,y,23,milk,'center',true,2,serif)
    txt('斩妖 '+g.kills,312,y,14,gold,'right',true,2)
    if(a.screen==='play')roundButton(a,'pause',358,y+1)
    const charge=g.borrows%3
    const active=g.result&&g.result.text==='九霄雷暴'&&g.result.until>g.t
    for(let i=0;i<3;i++){
      const xx=265+18*i
      gem(xx,y+25,5.3,'#092032')
      gem(xx,y+25,4.2,active||i<charge?'#ffda82':'#638085')
      if(active||i<charge)gem(xx,y+25,1.6,'#ffffe1')
    }
    txt(active?'雷暴发动':charge===2?'再借一次放雷暴':'借雷蓄力',283,y+43,11,charge===2||active?gold:pale,'center',true,2)
    if(g.mod.gold){
      const ready=p.shield>=1
      box(16,y+22,128,6,3,'#12222e')
      box(16,y+22,128*p.shield,6,3,gold)
      txt(ready?'护体已满 · 可接雷':'护体符 '+Math.floor(p.shield*100)+'%',18,y+39,11,gold,'left',true,2)
    }
    const boss=g.big
    if(boss){
      const by=y+72,width=boss.boss?242:170
      let label=B.stats[boss.kind][0]
      if(boss.egg)label='朱雀 · 主雷破卵 '+boss.egg.hits+'/2'
      else if(boss.armored)label=boss.kind==='bull'?'雷牛 · 躲震地破甲':'玄蛟 · 潮眼借雷破鳞'
      else if(boss.enraged)label+=' · 狂暴'
      else if(boss.shell)label+=' · 主雷破壳'
      txt(label+'   '+Math.ceil(boss.hp)+' / '+boss.max,195,by-10,13,boss.enraged?'#ffa27c':milk,'center',true,3,serif)
      box(195-width/2,by+3,width,7,3,ink)
      box(195-width/2,by+3,width*boss.hp/boss.max,7,3,boss.armored?'#78c4fa':boss.enraged?'#ff913e':vermilion)
      if(boss.boss&&g.hard)gem(195,by+6,4,gold)
    }
    const duel=(g.training||g.hard)&&g.t>=150&&!g.bossDead
    txt(g.training?'试战':duel?'限时'+g.realm.command:g.realm.name,195,y+27,12,duel?'#ffb693':g.realm.color,'center',true,3)
    box(0,h-115,390,115,0,grad(h-115,115,'rgba(7,20,34,0)','rgba(7,20,34,.58)','rgba(7,20,34,.91)'))
    const bottom=h-34-a.bottom, pre=Math.max(0,Math.min(2.4,g.next-g.t))
    if(a.screen==='play')guideEdge(g,h,y+(boss?112:75),bottom-67)
    if(g.skills.length){
      g.skills.forEach((key,i)=>{
        const x=i?351:39
        mark(x,bottom-12,key,19)
        txt(g.master===key?B.skills[key][2]:B.skills[key][0],x,bottom+18,11,B.tint[key],'center',true,2)
      })
    }
    if(g.t<12){
      const desc=g.t<4.8?(a.touch?'拖动引怪，雷圈定住后撤开':'拖动或用方向键移动，离开红心'): '停在金环内，借三道雷并回血'
      txt(desc,195,bottom-20,15,milk,'center',true,3)
    }else if(g.skills.length){
      const active=g.fusionUntil>g.t
      if(g.mod.paired){
        if(active)box(120,bottom-49,150,24,12,'rgba(132,71,28,.76)','#f4c572',1)
        const name=g.pair[0]+(g.fusions?' × '+g.fusions:'')
        heading(name,195,bottom-36,active?17:15)
      }else{
        const title=g.pair?'双修 · '+g.pair[0]:'再修一门功法，解锁合招'
        txt(title,195,bottom-36,13,gold,'center',true,2,serif)
      }
      fit(motionTip(g),195,bottom-14,12,222,active?gold:milk,'center',true,2)
    }
    const x=99,bw=192
    box(x,bottom+1,bw,6,3,'#0a1a26')
    box(x,bottom+1,bw*(1-pre/2.4),6,3,pre<.75?gold:'#83e6e1')
    txt((pre<.75?'落雷  ':'下道天雷  ')+pre.toFixed(1)+' 秒',195,bottom+20,12,milk,'center',true)
    if(a.grace>0){
      heading('准备走位',195,h*.32,19)
      box(135,h*.32+22,120*a.grace/.75,3,1,gold)
    }else if(g.notice&&g.notice.until>g.t){
      // Entering enemies move down from the top. Leave their silhouettes unobstructed.
      const arrival=boss&&g.notice.text.endsWith('现身')
      const yy=arrival?Math.min(h*.714,bottom-104):Math.max(h*.226,y+(boss?113:84))
      c.save();c.globalAlpha=Math.min(1,(g.notice.until-g.t)*3.5)
      heading(g.notice.text,195,yy,20)
      if(g.notice.sub)fit(g.notice.sub,195,yy+26,12,334,milk,'center',true,3)
      c.restore()
    }
    if(a.screen==='play')joystick(a)
  }
  function joystick(a){
    if(a.stick){
      const s=a.stick,h=a.h
      if(Math.hypot(s.x-195,s.y-h*.549)>100){
        circle(s.x,s.y,39,'rgba(11,34,44,.28)','rgba(244,251,231,.6)',1.3)
        circle(s.x+s.dx*34,s.y+s.dy*34,15,'rgba(226,244,229,.59)',milk,1)
      }
    }
  }
  function lesson(a){
    const g=a.g,y=a.safe+(a.wx?57:33),b=a.h-a.bottom
    box(0,0,390,y+161,0,grad(0,y+161,'#061c2c','rgba(6,26,41,.83)','rgba(6,26,41,0)'))
    roundButton(a,'training',352,y)
    heading(g.pair[0],195,y,24)
    for(let i=0;i<2;i++){
      const k=g.skills[i],x=i?289:101
      mark(x,y+41,k,15)
      txt(B.skills[k][0],195+(i?36:-36),y+42,15,B.tint[k],'center',true,2,serif)
    }
    txt('×',195,y+42,14,gold)
    const ok=g.fusions>0
    const title=ok?g.auto?'演示完成':'合招发动':g.done?'本次练习结束':g.auto?'走位演示':'自由练习'
    const instruction=ok?g.pair[1]:g.done?'点「重练」再来一次':g.auto?g.waypoint.text:g.pair[2]
    plate(37,y+74,316,58,9,'rgba(7,26,40,.9)',ok?gold:'#9f946b')
    txt(title,195,y+90,16,ok?gold:'#99ebce','center',true,1,serif)
    fit(instruction,195,y+114,14,298,milk,'center',true)
    box(0,b-175,390,a.h-b+175,0,grad(b-175,143,'rgba(7,20,34,0)','rgba(7,20,34,.8)','#0c1f2e'))
    const ready=g.p.shield>=1
    if(g.mod.gold){
      txt(ready?'护体已满 · 站在雷心':'护体符  '+Math.floor(g.p.shield*100)+'%',195,b-152,12,gold,'center',true,3)
      box(132,b-141,126,5,2,ink);box(132,b-141,126*g.p.shield,5,2,gold)
    }
    if(ok)heading('合招成功  ·  '+g.pair[0],195,b-114,18)
    else{
      const remaining=Math.max(0,g.next-g.t)
      txt((g.lock?'天雷落下  ':'下道天雷  ')+remaining.toFixed(1)+' 秒',195,b-117,15,g.lock?gold:milk,'center',true,3)
      box(99,b-102,192,5,2,ink);box(99,b-102,192*Math.max(0,1-remaining/2.4),5,2,g.lock?gold:'#83e6e1')
    }
    const tip=g.auto?'按示范路线走位，练习不会损失气血':a.touch?'拖动走位，木桩不会攻击':'方向键、WASD 或拖动走位，木桩不会攻击'
    txt(tip,195,b-81,12,pale,'center',false,2)
    button(a,'watch','重看',80,b-39,85,44,false)
    button(a,'learn',g.auto?'我来练':'重练',195,b-39,132,44)
    button(a,'duo'+a.preset,'试战',310,b-39,85,44,false)
    if(!g.auto&&!g.done)joystick(a)
  }
  function modal(a,y,h){
    const x=18,w=354
    box(0,0,390,a.h,0,'rgba(3,15,26,.69)')
    plate(x,y,w,h,16,grad(y,h,'#143647','#0e2535','#0b1e2e'),'#dcb273',1.4)
    plate(x+5,y+5,w-10,h-10,13,null,'#705e48',.85)
    for(const yp of [y,y+h]){
      gem(195,yp,5,gold)
      for(const s of [-1,1])gem(195+s*13,yp,2.3,gold)
    }
  }
  function choices(a){
    const g=a.g,rows=g.cards.length
    if(g.offer===0||g.offer===1){
      const y=(a.h-566)/2,gap=g.offer===0?76:92
      modal(a,y,566);heading(g.title,195,y+32)
      txt(g.subtitle,195,y+62,13.5,pale)
      g.cards.forEach((v,i)=>{
        const top=y+82+i*gap,id='card'+i,col=B.tint[v.key],hot=a.hover===id||a.held===id
        a.add(id,36,top-2,318,gap-4)
        plate(37,top,316,gap-8,9,hot?'#2b5260':'#102f40',hot?gold:col,hot?2:1)
        mark(73,top+(gap-8)/2,v.key,20)
        txt(v.name,107,top+21,19,col,'left',true,0,serif)
        fit(v.desc,107,top+(v.hint?43:47),13.5,235,milk,'left')
        if(v.hint){
          txt(v.hint,340,top+21,13,gold,'right',true,0,serif)
          fit(v.fusion,107,top+65,12.5,235,gold,'left')
        }else line([[330,top+15],[336,top+21],[330,top+27]],col,1.6)
        if(!a.touch)txt(String(i+1),48,top+12,11,pale)
      })
      txt(a.touch?'点选一本继续':'点击选择，或按数字键 1 – '+rows,195,y+545,12,pale)
      return
    }
    const gap=rows===3?110:122,h=132+rows*gap,y=(a.h-h)/2
    modal(a,y,h);heading(g.title,195,y+40)
    txt(g.subtitle,195,y+74,14,pale)
    g.cards.forEach((v,i)=>{
      const by=y+100+i*gap,k=v.key,col=B.tint[k],id='card'+i,hot=a.hover===id||a.held===id
      a.add(id,37,by,316,gap-10)
      plate(37,by,316,gap-10,9,hot?'#2b5260':'#153442',hot?gold:col,hot?2:1)
      mark(73,by+gap*.44,k,24)
      txt(v.name,111,by+24,20,col,'left',true,0,serif)
      if(v.hint)txt(v.hint,338,by+23,12,gold,'right',true)
      wrap(v.desc,111,by+51,14,222,milk)
      if(!a.touch)txt(String(i+1),48,by+14,10,pale)
    })
    txt(a.touch?'点选一项继续':'点击选择，或按数字键',195,y+h-20,11,pale)
  }
  function help(a){
    const y=(a.h-548)/2
    modal(a,y,548);heading('渡劫要诀',195,y+46)
    const rules=[
      ['拖动引怪',a.touch?'按住屏幕拖动，松开停步。把追兵引到自己脚下。':'拖动鼠标，或用方向键、WASD 移动。把追兵引到自己脚下。'],
      ['避开红心','雷印定住后，你有 0.75 秒撤离红心。前两雷有保护，之后被劈扣 12 血。'],
      ['踩环借雷','脚底停在金环，借三道雷、回 2 点血。每借三次雷，额外引发九霄雷暴。'],
      [a.realm.name+' · '+a.realm.terrain,a.realm.rule],
      [a.g&&a.g.training?'试战 · '+a.realm.bossName:a.hard?'天劫 · 限时'+a.realm.command:'初试 · 生存三分钟',
        a.hard?a.realm.intent:a.g&&a.g.training?a.realm.basic:'选两本功法，进阶后领悟合招。撑满 3 分钟即通关。']
    ]
    rules.forEach(([n,d],i)=>{
      const yy=y+94+i*77
      circle(59,yy+4,11,ink,[pale,'#ff897b',gold,'#88ead1','#ffb58c'][i],1.4)
      txt('一二三四五'[i],59,yy+4,12,milk)
      txt(n,84,yy+3,17,gold,'left',true,0,serif)
      wrap(d,84,yy+28,13,254,milk)
    })
    button(a,'back','知 道 了',195,y+499,192,46)
  }
  function paused(a){
    const y=a.h/2-212,g=a.g
    modal(a,y,424);heading('暂歇片刻',195,y+45)
    roundButton(a,'mute',332,y+39)
    txt((g.training?'试战':g.realm.name)+'   '+a.time(g.training?g.t-150:g.t)+'   ·   斩妖 '+g.kills+'   ·   借雷 '+g.borrows,195,y+89,14,pale)
    if(g.skills.length){
      g.skills.forEach((k,i)=>{
        const branch=B.branches[k].find(b=>g.mod[b[0]])
        mark(72,y+135+44*i,k,15)
        txt([B.skills[k][0],branch&&branch[1],g.master===k&&B.skills[k][2]].filter(Boolean).join('  ·  '),100,y+135+i*44,15,B.tint[k],'left',true,0,serif)
      })
      if(g.mod.paired){
        txt(g.pair[0]+'  ·  发动 '+g.fusions+' 次',195,y+213,15,gold,'center',true,1,serif)
        fit(g.pair[1],195,y+235,13,299,milk)
      }else if(g.pair)txt('两门进阶后领悟 · '+g.pair[0],195,y+222,14,gold)
    }else txt('第 12 秒选择第一本功法',195,y+153,15,gold)
    button(a,'resume','继 续 渡 劫',195,y+278,210,51)
    button(a,'help','玩法',86,y+351,91,43,false)
    button(a,g.training?'training':'book',g.training?'换合招':'看妖谱',191,y+351,99,43,false)
    button(a,'home','返回山门',301,y+351,103,43,false)
    txt('返回山门将结束本局',195,y+392,11,pale)
  }
  function results(a){
    const g=a.g,win=g.mode==='won',practice=g.training
    const again=!practice&&!win&&!g.revived&&g.t<180,m=g.realm
    const y=a.h/2-233
    const headingText=practice?win?'试战得胜':'试战惜败':win?'渡劫成功':'渡劫未成'
    modal(a,y,466);heading(headingText,195,y+55,32)
    const reason=g.timedOut?'时限已到，'+m.bossName+'还剩 '+(g.big?Math.ceil(g.big.hp):0)+' 血':g.lastHit==='天雷'?'没躲开自己的天雷':'败于'+g.lastHit
    txt(win?g.bossDead?m.name+' · '+m.bossName+'伏诛':m.name+' · 存活三分钟':reason,195,y+102,15,milk)
    heading(a.time(practice?g.t-150:g.t),195,y+148,24)
    for(const [i,[n,v]] of [['斩妖',g.kills],['借雷',g.borrows],['接雷',g.catches],['单雷最高',g.best]].entries()){
      const x=78+78*i
      txt(String(v),x,y+205,24,gold,'center',true,0,serif)
      txt(n,x,y+232,13,pale)
    }
    if(g.mod.paired){
      txt(g.pair[0]+'   ·   发动 '+g.fusions+' 次',195,y+265,17,gold,'center',true,1,serif)
      txt(g.skills.map(k=>B.skills[k][0]).join(' × ')+(g.master?'    ·    '+B.skills[g.master][2]:''),195,y+288,13,milk)
    }else txt(g.skills.map(k=>B.skills[k][0]).join(' × ')||'躲开红心，金环借雷',195,y+277,15,milk)
    button(a,practice?'duo'+g.preset:again?'revive':'start',practice?'再次试战':again?'替身符复活':'再渡一劫',195,y+337,220,52)
    if(again)txt(g.hard?'半血复活，本局仅此一次':'满血复活，本局仅此一次',195,y+382,12,pale)
    else if(g.timedOut||practice&&!win)txt(g.hard?m.intent:m.basic,195,y+382,12,pale)
    else if(win)txt(practice?'试战不计入妖谱与通关纪录':m.name+' · 最高斩妖 '+(a.best||g.kills)+' 只',195,y+382,12,pale)
    if(!again){
      const alternate=practice?'换个组合':'前往'+B.realms[(m.id+1)%B.realms.length].name
      a.add(practice?'training':'next',199,y+396,150,45)
      txt(alternate,267,y+419,16,gold,'center',true,0,serif)
    }
    const cx=again?195:118
    a.add('home',cx-66,y+396,132,45)
    txt('返回山门',cx,y+419,16,gold,'center',true,0,serif)
  }
  function shortcuts(a){
    const pages={
      training:['方向键选招   ·   回车试战','V 看演示   ·   T 调配功法','Esc 返回'],
      tune:['数字键 1 至 4 选分支','5 或 6 选大成   ·   R 恢复推荐','回车试战   ·   Esc 返回'],
      lesson:[a.g&&a.g.auto?'跟着箭头观察走位':'按住拖动，或用方向键移动','回车自己练   ·   R 重看','T 试战   ·   Esc 返回'],
      book:['左右键选境   ·   数字键查妖','Esc 返回'],
      help:['回车或 Esc 返回'],
      pause:['空格继续   ·   B 打开妖谱'],
      end:[a.g&&a.g.training?'回车再试一次':'回车继续']
    }
    const hints=pages[a.screen]||['按住拖动，或用方向键移动','数字键选牌   ·   空格暂停']
    const x=a.ox/2,w=Math.min(237,a.ox*.7),y=a.h*.46
    c.save();c.globalAlpha=.91
    c.drawImage(a.logo,x-w/2,y-w*.66,w,w*2/3)
    hints.forEach((s,i)=>txt(s,x,y+36+26*i,13,i?pale:milk,'center',false,2))
    c.restore()
  }
  function render(a,draw){
    const g=a.g,m=a.screen
    c.lineJoin='round';c.lineCap='round'
    if(m==='home'){home(a);return}
    if(!g||a.w>390){
      backdrop(a,g?true:'menu')
      if(a.ox>220&&!a.touch&&img(a.logo))shortcuts(a)
    }
    c.save();c.translate(a.ox,0)
    c.beginPath();c.rect(0,0,390,a.h);c.clip()
    if(g){
      draw(g,a.h)
      if(m==='lesson')lesson(a)
      else hud(a)
    }
    if(m==='book')book(a)
    if(m==='training')training(a)
    if(m==='tune')tune(a)
    if(m==='choice')choices(a)
    if(m==='pause')paused(a)
    if(m==='help')help(a)
    if(m==='end')results(a)
    c.restore()
    if(a.w>390){
      for(const x of [a.ox,a.ox+390])line([[x,0],[x,a.h]],'#a18d67',1.1)
    }
  }
  return {render,line,circle,arc,box,txt}
}
if(typeof module!=='undefined')module.exports=ThunderUI

;
// Host-independent input, timeline and menu controller.
function ThunderApp(host,B,UI,World,terrain,sprites,sound){
  const canvas=host.canvas,c=canvas.getContext('2d'), ui=UI(c,B,sprites)
  const draw=World(c,B,terrain,sprites,host.makeCanvas,ui)
  const Lesson=typeof module!=='undefined'?require('./lessons.js'):ThunderLesson
  const keys=new Set()
  let prev=0,carry=0,menuTime=0,screenTime=0,dirty=true,pausedAt=0
  const initial=B.realms[Number(host.get('thunder.realm'))]||B.realms[0]
  const known=new Set(String(host.get('thunder.defeated')||'').split(',').filter(k=>Object.prototype.hasOwnProperty.call(B.stats,k)))
  const lit=new Set(String(host.get('thunder.fusions')||'').split(',').filter(k=>Object.prototype.hasOwnProperty.call(B.pairs,k)))
  const a={
    screen:host.showManual?'training':'home',g:null,clock:0,muted:!!host.silent,silent:!!host.silent,touch:host.touch,wx:host.wx,buttons:[],hard:true,best:0,grace:0,
    realm:initial,page:initial.id,entry:7,known,lit,preset:13,builds:B.presets.map(row=>row.slice()),source:'home',
    hover:'',held:'',stick:null,bg:host.image('assets/valley.jpg'),logo:host.image('assets/title.webp'),
    time(t,ceil){const n=ceil?Math.ceil(t):Math.floor(t);return ('0'+Math.floor(n/60)).slice(-2)+':'+('0'+n%60).slice(-2)},
    add(id,x,y,w,h){a.buttons.push({id,x,y,w,h})}
  }
  function bestKey(){return (a.hard?'thunder.hardBest':'thunder.best')+(a.realm.id?'.'+a.realm.id:'')}
  function refresh(){dirty=true;if(host.state)host.state(a.screen,a.g,a)}
  function select(id){
    a.realm=B.realms[id]
    a.best=Number(host.get(bestKey()))||0
    host.set('thunder.realm',id)
    refresh()
  }
  function record(){
    const g=a.g
    if(!g||g.training)return
    if(g.fusions&&!lit.has(g.recipe)){
      lit.add(g.recipe)
      host.set('thunder.fusions',[...lit].join(','))
    }
    if(g.recorded===g.kills)return
    g.recorded=g.kills
    const size=known.size
    for(const k of Object.keys(g.defeated))known.add(k)
    if(known.size!==size)host.set('thunder.defeated',[...known].join(','))
  }
  a.best=Number(host.get(bestKey()))||0
  function clearInput(){a.stick=null;a.held='';keys.clear()}
  function resize(w,h,dpr,safe,bottom){
    dpr=Math.min(2.5,Math.max(1,dpr||1))
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    a.h=Math.max(640,390*h/w)
    a.unit=h/a.h;a.w=a.h===640?Math.max(390,w/a.unit):390;a.ox=(a.w-390)/2
    a.safe=Math.max(0,safe||0)/a.unit;a.bottom=Math.max(0,bottom||0)/a.unit
    if(c.setTransform)c.setTransform(dpr*a.unit,0,0,dpr*a.unit,0,0)
    else c.scale(dpr*a.unit,dpr*a.unit)
    clearInput();dirty=true
  }
  function screen(name){
    clearInput();a.screen=name;screenTime=a.clock;a.grace=0
    a.hover='';a.buttons=[];dirty=true;carry=0
    sound.setMusic(name==='play')
    record()
    if(name==='end'&&!a.g.training&&a.g.mode==='won'&&a.g.kills>a.best){
      a.best=a.g.kills;host.set(bestKey(),a.best)
    }
    refresh()
  }
  function action(id){
    sound.unlock()
    if(id==='mute'){if(a.silent)return;a.muted=!a.muted;sound.setMuted(a.muted);sound.play('click');dirty=true;return}
    sound.play('click')
    if(id==='hard'||id==='normal'){
      a.hard=id==='hard';select(a.realm.id)
    }
    else if(id.startsWith('map'))select(Number(id.slice(3)))
    else if(id==='book'){
      a.page=a.realm.id;a.entry=7
      screen('book')
    }
    else if(id.startsWith('page')){
      a.page=Number(id.slice(4));a.entry=7;refresh()
    }
    else if(id.startsWith('entry')){a.entry=Number(id.slice(5));refresh()}
    else if(id==='accept'){
      select(a.page);screen('home')
    }
    else if(id==='training'){
      if(a.screen==='home'||a.screen==='book')a.source=a.screen
      if(a.screen==='book')select(a.page)
      a.page=a.realm.id;a.g=null;screen('training')
    }
    else if(id.startsWith('recipe')){
      a.preset=Number(id.slice(6));refresh()
    }
    else if(id==='watch'||id==='learn'){
      a.g=new Lesson(sound.play,a.preset,a.builds[a.preset],a.realm.id,id==='watch')
      screen('lesson')
    }
    else if(id==='tune')screen('tune')
    else if(id.startsWith('option')){
      const build=a.builds[a.preset],n=Number(id.slice(6)),row=Math.floor(n/2)
      build[row+2]=row<2?B.branches[build[row]][n%2][0]:build[n%2]
      refresh()
    }
    else if(id==='defaults'){
      a.builds[a.preset]=B.presets[a.preset].slice();refresh()
    }
    else if(id==='start'||id==='next'||id.startsWith('duo')){
      if(id==='next')select((a.realm.id+1)%B.realms.length)
      const m=a.realm
      a.g=new B.Game(sound.play,undefined,a.hard,m.id)
      if(id.startsWith('duo')){
        a.preset=Number(id.slice(3));a.g.practice(a.preset,a.builds[a.preset])
      }
      else a.g.note(m.name+' · '+m.terrain,a.hard?'撑满三分钟，并击败'+m.bossName:'坚持三分钟，雷圈定住后再移动',2.65)
      screen('play')
    }
    else if(id==='pause')screen('pause')
    else if(id==='resume'){screen('play');a.grace=.75}
    else if(id==='home'){a.g=null;screen('home')}
    else if(id==='help')screen('help')
    else if(id==='back')screen(a.screen==='tune'?'training':a.screen==='training'?a.source:a.g?'pause':'home')
    else if(id==='revive'){a.g.revive();screen('play')}
    else if(id.startsWith('card')&&a.screen==='choice'){
      a.g.pick(Number(id.slice(4)))
      if(a.g.mode==='play')screen('play')
    }
  }
  function get(x,y){
    const u=x/a.unit-(a.screen==='home'?0:a.ox),v=y/a.unit
    const b=a.buttons.find(r=>u>=r.x&&u<=r.x+r.w&&v>=r.y&&v<=r.y+r.h)
    return b?b.id:''
  }
  function down(x,y){
    const hit=get(x,y)
    if(hit){
      if(a.screen==='choice'&&a.clock-screenTime<.15)return
      a.held=hit;dirty=true
    }else if(a.screen==='play'||a.screen==='lesson'&&!a.g.auto&&!a.g.done){
      a.stick={x:x/a.unit-a.ox,y:y/a.unit,dx:0,dy:0}
    }
  }
  function move(x,y){
    if(a.stick){
      const s=a.stick,dx=x/a.unit-a.ox-s.x,dy=y/a.unit-s.y,dist=Math.hypot(dx,dy)
      const factor=dist<3?0:1/Math.max(33,dist)
      s.dx=dx*factor;s.dy=dy*factor
      if(dist>50){s.x+=dx*(1-50/dist);s.y+=dy*(1-50/dist)}
      return false
    }
    const next=get(x,y)
    if(a.hover!==next){a.hover=next;dirty=true}
    return !!next
  }
  function up(x,y){
    const id=a.held; a.stick=null;a.held='';dirty=true
    if(id&&get(x,y)===id)action(id)
  }
  function key(k,on){
    if(!on){keys.delete(k);return}
    if(keys.has(k))return
    keys.add(k)
    if(k==='m')return action('mute')
    const m=a.screen
    if(k==='b'&&['home','pause','book'].includes(m))return action(m==='book'?'back':'book')
    if(k==='t'&&m==='home')return action('training')
    if(m==='lesson'){
      if(k==='escape')return action('training')
      if(k==='r'||k==='v')return action('watch')
      if(k==='enter'||k===' ')return action('learn')
      if(k==='t')return action('duo'+a.preset)
    }
    if(m==='training'){
      if(k==='v')return action('watch')
      const dir={arrowleft:-1,arrowright:1,arrowup:-3,arrowdown:3}[k]
      if(dir)return action('recipe'+(a.preset+dir+a.builds.length)%a.builds.length)
      if(k==='enter'||k===' ')return action('duo'+a.preset)
      if(k==='t')return action('tune')
    }
    if(m==='tune'){
      if(/^[1-6]$/.test(k))return action('option'+(Number(k)-1))
      if(k==='r')return action('defaults')
      if(k==='enter'||k===' ')return action('duo'+a.preset)
    }
    if(m==='book'){
      if(k==='arrowleft'||k==='arrowright')return action('page'+(a.page+(k==='arrowleft'?2:1))%3)
      if(/^[1-8]$/.test(k))return action('entry'+(Number(k)-1))
      if(k==='t'&&!a.g)return action('training')
      if(k==='enter'&&!a.g)return action('accept')
    }
    if((m==='home'||m==='training')&&/^[123]$/.test(k))return action((m==='home'?'map':'duo')+(Number(k)-1))
    if(m==='home'&&['arrowleft','arrowright'].includes(k))return action(k==='arrowleft'?'normal':'hard')
    if(m==='choice'&&/^[1-6]$/.test(k)&&a.clock-screenTime>.15)action('card'+(Number(k)-1))
    else if(k==='escape'||k===' '||k==='p'||k==='enter'){
      if(m==='play'&&k!=='enter')action('pause')
      else if(m==='pause')action('resume')
      else if(m==='help'||m==='book'||m==='training'||m==='tune')action('back')
      else if(m==='end'&&a.g.training&&(k===' '||k==='enter'))action('duo'+a.g.preset)
      else if((m==='home'||m==='end')&&(k===' '||k==='enter'))action(m==='end'&&a.g.mode==='lost'&&!a.g.revived&&a.g.t<180?'revive':'start')
    }
  }
  function hide(){
    if(a.screen==='play')screen('pause')
    clearInput();prev=0;pausedAt=Date.now()
  }
  function show(){if(pausedAt){prev=0;dirty=true;pausedAt=0}}
  function paint(){
    a.buttons=[];ui.render(a,draw);dirty=false;menuTime=a.clock
  }
  function loop(stamp){
    const ms=typeof stamp==='number'?stamp:Date.now()
    const delta=prev?Math.min(.125,Math.max(0,(ms-prev)/1000)):0
    prev=ms;a.clock+=delta
    const lesson=a.screen==='lesson'&&!a.g.done&&!pausedAt
    if(a.screen==='play'||lesson){
      const rest=Math.min(a.grace,delta)
      const speed=lesson&&a.g.auto?(a.g.fusions?.4:a.g.lock?.76:1):1
      a.grace-=rest;carry+=(delta-rest)*speed
      const x=a.stick?a.stick.dx:Number(keys.has('arrowright')||keys.has('d'))-Number(keys.has('arrowleft')||keys.has('a'))
      const y=a.stick?a.stick.dy:Number(keys.has('arrowdown')||keys.has('s'))-Number(keys.has('arrowup')||keys.has('w'))
      while(carry>=B.DT&&(a.screen==='play'||lesson&&!a.g.done)){
        carry-=B.DT
        a.g.step(x,y)
        if(lesson){
          if(a.g.done){clearInput();refresh()}
          continue
        }
        record()
        if(a.g.mode!=='play')screen(a.g.mode==='choice'?'choice':'end')
      }
      dirty=true
    }
    if(dirty||a.clock-menuTime>(a.screen==='home'||a.screen==='book'||a.screen==='training'?1/30:1))paint()
    host.raf(loop)
  }
  refresh()
  host.raf(loop)
  return {resize,down,up,move,key,clearInput,hide,show}
}
if(typeof module!=='undefined')module.exports=ThunderApp

;
(() => {
  const canvas=document.querySelector('canvas'),status=document.getElementById('state')
  const silent=typeof ThunderSound==='undefined'
  const audio=silent?{play(){},setMusic(){},setMuted(){},unlock(){}}:ThunderSound
  const host={
    canvas,silent,touch:matchMedia('(pointer:coarse)').matches,wx:false,
    showManual:!!window.location&&window.location.search==='?manual',
    raf:fn=>requestAnimationFrame(fn),
    image(src){const im=new Image();im.src=src;return im},
    makeCanvas(w,h){const cc=document.createElement('canvas');cc.width=w;cc.height=h;return cc},
    get(key){try{return localStorage.getItem(key)}catch(_){return null}},
    set(key,value){try{localStorage.setItem(key,String(value))}catch(_){}},
    state(mode,g,a){
      const bookEntry=ThunderBattle.stats[ThunderBattle.realms[a.page].roster[a.entry]]
      const build=a.builds[a.preset],recipe=ThunderBattle.pairs[ThunderBattle.pairKey(...build)]
      const detail=build.slice(0,2).map((k,i)=>ThunderBattle.skills[k][0]+'，'+ThunderBattle.branches[k].find(b=>b[0]===build[2+i])[1]).join('。')
      const labels={home:a.realm.name+'，'+(a.hard?'天劫':'初试')+'。数字一到三选境，B 打开妖谱，T 打开合招谱，回车开始渡劫',
        book:ThunderBattle.realms[a.page].name+'妖谱。'+bookEntry[0]+'，'+bookEntry[4]+'。'+bookEntry[5]+bookEntry[6],
        training:'合招谱，渡劫点亮 '+a.lit.size+' / 15。'+recipe[0]+'。'+recipe[1]+recipe[2]+'。'+detail+'。方向键选合招，V 看演示，T 调配，回车试战'+a.realm.bossName+'，Esc 返回',
        lesson:recipe[0]+'，'+(g&&g.auto?'走位演示':'自由练习')+'。'+recipe[2]+'。'+
          (g&&g.done&&g.fusions?'合招发动成功。':'')+'回车亲自练习，R 重看，T 试战妖王，Esc 返回合招谱',
        tune:detail+'。大成'+ThunderBattle.skills[build[4]][2]+'。数字键一到四选分支，五或六选大成，R 恢复推荐，回车试战',
        play:a.realm.name+'战斗中，'+(g&&g.mod.paired?g.pair[0]+'，'+g.pair[2]+'。':'')+'拖动或按方向键移动',
        pause:'暂停，'+(g&&g.mod.paired?g.pair[0]+'，已发动 '+g.fusions+' 次。'+g.pair[1]:'')+'空格继续',help:'渡劫要诀，回车返回'}
      if(mode==='choice')status.textContent=g.title+'。'+g.cards.map((card,i)=>(i+1)+'，'+card.name+'，'+card.desc+(card.fusion?card.hint+'，'+card.fusion:'')).join('')
      else if(mode==='end')status.textContent=(g.training?'试战':'渡劫')+(g.mode==='won'?'成功':'失败')+'，斩妖'+g.kills+'只。'+(g.mod.paired?g.pair[0]+'发动 '+g.fusions+' 次。':'')
      else status.textContent=labels[mode]
    }
  }
  const app=ThunderApp(host,ThunderBattle,ThunderUI,ThunderWorld,ThunderTerrain,ThunderSprites,audio)
  let pointer=null
  function resize(){
    const safe=getComputedStyle(document.getElementById('safe'))
    app.resize(canvas.clientWidth,canvas.clientHeight,devicePixelRatio,parseFloat(safe.paddingTop),parseFloat(safe.paddingBottom))
  }
  canvas.onpointerdown=e=>{
    if(pointer!==null||e.button!==0)return
    pointer=e.pointerId
    canvas.setPointerCapture(pointer);app.down(e.clientX,e.clientY)
  }
  canvas.onpointermove=e=>{
    if(pointer===null||e.pointerId===pointer)canvas.style.cursor=app.move(e.clientX,e.clientY)?'pointer':'default'
  }
  canvas.onpointerup=e=>{
    if(e.pointerId!==pointer)return
    pointer=null;app.up(e.clientX,e.clientY)
  }
  canvas.onpointercancel=e=>{if(e.pointerId===pointer){pointer=null;app.clearInput()}}
  canvas.oncontextmenu=e=>e.preventDefault()
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return
    const k=e.key.toLowerCase()
    if(['arrowup','arrowdown','arrowleft','arrowright',' ','enter'].includes(k))e.preventDefault()
    if(!e.repeat)app.key(k,true)
  })
  window.addEventListener('keyup',e=>app.key(e.key.toLowerCase(),false))
  const hide=()=>{pointer=null;app.hide()}
  window.addEventListener('blur',hide)
  window.addEventListener('focus',app.show)
  document.addEventListener('visibilitychange',()=>document.hidden?hide():app.show())
  window.addEventListener('resize',resize)
  resize()
  document.getElementById('loading').hidden=true
})()

})();
