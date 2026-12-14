(()=>{
const $=s=>document.querySelector(s)
const nav=$('nav')
function menu(show){nav.classList.toggle('open',show);$('#burger').setAttribute('aria-expanded',String(show))}
$('#burger').onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.querySelectorAll('.ask').forEach(a=>{
 const text=a.dataset.plan?'Здравствуйте, Beine! Хочу уточнить условия лицензии bNest '+a.dataset.plan+' на один компьютер.':'Здравствуйте, Beine! У меня вопрос о плагине bNest для CorelDRAW.'
 a.href='https://wa.me/77072722071?text='+encodeURIComponent(text)
 a.target='_blank';a.rel='noopener'
})
const cases=[
 ['Г-образные','bracket240',240,500,360,3,[3,5,5,5],'Встречные пары Г-образных деталей занимают три листа вместо пяти.'],
 ['Треугольники','wedges300',300,480,350,3,[4,7,7,7],'Треугольники можно развернуть навстречу друг другу. Для этой партии понадобилось на три листа меньше.'],
 ['Трапеции','bevel400',400,510,400,2.5,[5,7,7,7],'Соседние трапеции прилегают наклонными сторонами. В этом тесте удалось сэкономить два листа.'],
 ['Прямоугольники','panels500',500,500,360,3,[9,10,9,10],'bNest и Skyline показали одинаковый результат. Обе раскладки сэкономили один лист относительно MaxRects.']
]
let current
function calc(){
 const n=$('#price').valueAsNumber
 $('#savings').textContent=Number.isFinite(n)&&n>=0&&n<=100000000?((current[6][1]-current[6][0])*n).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₸':'—'
}
$('#price').oninput=calc
function show(i){
 current=cases[i]
 const [name,file,n,w,h,g,values,note]=current
 document.querySelectorAll('.cases button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('#case-title').textContent=n+' деталей  ·  '+w+' × '+h+' мм  ·  зазор '+String(g).replace('.',',')+' мм'
 $('#bars').innerHTML=values.map((v,j)=>'<div><span>'+['bNest 1.2.9','MaxRects','Skyline','Guillotine'][j]+'</span><i style="width:'+v/Math.max(...values)*100+'%"></i><b>'+v+'</b></div>').join('')
 $('#drawing').innerHTML='<img width="'+w+'" height="'+h+'" src="./'+file+'.svg" alt="Первый лист bNest. '+name+'">'
 $('#sheetlabel').textContent='bNest 1.2.9  ·  лист 1 из '+values[0]
 $('#conclusion').textContent=note
 calc()
}
cases.forEach(([s],i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>show(i);$('.cases').append(b)})
show(0)
const steps=[
 ['Выделите детали','Выберите в CorelDRAW замкнутые контуры и нажмите «Компоновка» на панели bNest. Здесь для примера взяты шесть Г-образных деталей.'],
 ['Задайте размеры и зазор','Укажите формат листа и минимальное расстояние между контурами с учётом вашего инструмента. Разрешите поворот деталей, если материал это допускает.'],
 ['Проверьте раскладку','Нажмите «Компоновать». В предпросмотре можно передвинуть и закрепить детали. Примените результат, чтобы продолжить работу в CorelDRAW.']
]
const modal=$('#demo')
let step=0
function showStep(n){
 step=n
 $('#demotitle').textContent=steps[n][0]
 $('#steptext').textContent=steps[n][1]
 $('.stepbar span').textContent=(n+1)+' / 3'
 $('#prev').disabled=n===0
 $('#next').textContent=n===2?'Готово':'Далее'
 let svg='<svg viewBox="0 0 390 215" aria-hidden="true">'
 if(n===1)svg+='<rect x="30" y="25" width="330" height="170" fill="white" stroke="#2d56ed" stroke-dasharray="5 3"/><text x="195" y="17" text-anchor="middle" font-size="13">Ширина листа</text><text x="195" y="173" text-anchor="middle" font-size="13">Зазор между деталями</text><path d="M192 143v-38m-6 6 6-6 6 6" fill="none" stroke="#243f75"/>'
 if(n===2)svg+='<rect x="23" y="50" width="344" height="113" fill="white" stroke="#91a7d6"/>'
 for(let i=0;i<(n===1?2:6);i++){
   let x=35+(i%3)*113,y=15+Math.floor(i/3)*105
   if(n===1){x=93+105*i;y=56}
   if(n===2){x=32+Math.floor(i/2)*112;y=74}
   const t=n===2?' scale(.78)'+(i%2?' translate(32 0) rotate(180 50 41)':''):''
   svg+='<g transform="translate('+x+' '+y+')'+t+'"><path fill="'+(i%2?'#ff7429':'#2756fa')+'" d="M0 0h28v52h72v30H0Z" style="animation-delay:'+i*35+'ms"/></g>'
 }
 $('#example').innerHTML=svg+'</svg>'
}
$('#showdemo').onclick=()=>{showStep(0);modal.showModal()}
$('#prev').onclick=()=>showStep(step-1)
$('#next').onclick=()=>step===2?modal.close():showStep(step+1)
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
fetch('./download/version.json').then(r=>r.json()).then(d=>{
 if(!/^\d+\.\d+\.\d+$/.test(d.version)||!Number.isSafeInteger(d.bytes))return
 $('[data-version]').textContent='v'+d.version
 $('[data-size]').textContent=(d.bytes/1048576).toFixed(1).replace('.',',')+' МБ'
}).catch(()=>{})
})()
