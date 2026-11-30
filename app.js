(() => {
const K='crecerSanoCursoV1',D={completed:[],forum1:'',forum2:'',snack:{},routine:{},plan:{},attempts:0,bestScore:null,examPassed:false,activity1:false,activity2:false};
let state={...D,...JSON.parse(localStorage.getItem(K)||'{}')};
const $=id=>document.getElementById(id),save=()=>{localStorage.setItem(K,JSON.stringify(state));render()};
const collect=ids=>Object.fromEntries(ids.map(i=>[i,$(i)?.value||'']));
const fill=(ids,obj)=>ids.forEach(i=>{if($(i)&&obj?.[i]!==undefined)$(i).value=obj[i]});
fill(['forum1','forum2'],state);fill(['snackFoods','snackWhy','snackRespect','snackBalance'],state.snack);
fill(['dayWake','dayMorning','dayAfternoon','dayNight','dayFeelings','dayPromise'],state.routine);
fill(['planRoutines','planStrengths','planFood','planHygiene','planMovement','planCommitments','planFollow'],state.plan);
$('menuToggle').onclick=()=>$('mainNav').classList.toggle('open');
document.querySelectorAll('#mainNav a').forEach(a=>a.onclick=()=>$('mainNav').classList.remove('open'));
function choice(boxId,feedbackId,key){let box=$(boxId);box.querySelectorAll('button').forEach(b=>b.onclick=()=>{box.querySelectorAll('button').forEach(x=>x.classList.remove('correct','incorrect'));b.classList.add(b.dataset.correct==='true'?'correct':'incorrect');box.dataset.ok=b.dataset.correct;$(feedbackId).textContent=b.dataset.correct==='true'?'¡Muy bien! Has elegido una alternativa adecuada.':'Vuelve a intentarlo. Busca una opción respetuosa y saludable.'});return()=>{if(box.dataset.ok==='true'){state[key]=true;save();return true}return false}}
const f=choice('foodChoices','foodFeedback','activity1'),r=choice('routineChoices','routineFeedback','activity2');
$('saveFood').onclick=()=>{$('foodFeedback').textContent=f()?'Actividad guardada.':'Selecciona primero la respuesta correcta.'};
$('saveRoutineQuiz').onclick=()=>{$('routineFeedback').textContent=r()?'Actividad guardada.':'Selecciona primero la respuesta correcta.'};
$('saveForum1').onclick=()=>{state.forum1=$('forum1').value;save();$('forum1Status').textContent='Reflexión guardada en este dispositivo.'};
$('saveForum2').onclick=()=>{state.forum2=$('forum2').value;save();$('forum2Status').textContent='Reflexión guardada en este dispositivo.'};
$('saveSnack').onclick=()=>{state.snack=collect(['snackFoods','snackWhy','snackRespect','snackBalance']);save();$('snackStatus').textContent='Propuesta guardada.'};
$('saveRoutine').onclick=()=>{state.routine=collect(['dayWake','dayMorning','dayAfternoon','dayNight','dayFeelings','dayPromise']);save();$('routineStatus').textContent='Rutina guardada.'};
$('savePlan').onclick=()=>{state.plan=collect(['planRoutines','planStrengths','planFood','planHygiene','planMovement','planCommitments','planFollow']);save();$('planStatus').textContent='Plan guardado.'};
$('printPlan').onclick=()=>window.print();
document.querySelectorAll('[data-complete]').forEach(b=>b.onclick=()=>{if(!state.completed.includes(b.dataset.complete))state.completed.push(b.dataset.complete);save();b.textContent='✓ Unidad marcada como completada'});
const items=[['u1','Unidad 1 completada'],['activity1','Actividad interactiva de la unidad 1'],['forum1','Foro de la unidad 1'],['snack','Diseña una merienda posible'],['u2','Unidad 2 completada'],['activity2','Actividad interactiva de la unidad 2'],['forum2','Foro de la unidad 2'],['routine','Mi rutina familiar'],['plan','Plan familiar de bienestar'],['examPassed','Evaluación final aprobada']];
function done(k){if(k==='u1'||k==='u2')return state.completed.includes(k);if(k==='forum1'||k==='forum2')return !!state[k]?.trim();if(k==='snack')return !!state.snack?.snackFoods?.trim();if(k==='routine')return !!state.routine?.dayWake?.trim();if(k==='plan')return !!state.plan?.planCommitments?.trim();return !!state[k]}
function render(){let n=items.filter(([k])=>done(k)).length,p=Math.round(n/items.length*100);$('progressPercent').textContent=p+'%';$('overallProgress').style.width=p+'%';$('progressItems').innerHTML=items.map(([k,t])=>`<li class="${done(k)?'done':''}">${t}: ${done(k)?'Completado':'Pendiente'}</li>`).join('');$('attemptInfo').textContent=`Intentos utilizados: ${state.attempts} de 2. ${state.bestScore===null?'Aún no has presentado la evaluación.':'Mejor resultado: '+state.bestScore+'/10.'}`;$('startExam').disabled=state.attempts>=2||state.examPassed;$('startExam').textContent=state.examPassed?'Evaluación aprobada':state.attempts>=2?'Intentos agotados':'Iniciar evaluación'}
$('resetProgress').onclick=()=>{if(confirm('¿Borrar el progreso y las respuestas guardadas en este navegador?')){localStorage.removeItem(K);location.reload()}};
window.courseState=state;window.saveCourseState=save;window.refreshCourseProgress=render;render();
})();