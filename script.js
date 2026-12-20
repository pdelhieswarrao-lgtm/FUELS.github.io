(function(){
  var gate=document.getElementById('age-gate');
  var ok=false;try{ok=sessionStorage.getItem('ageOk')==='1'}catch(e){}
  if(!ok&&gate)gate.classList.add('show');
  var yes=document.getElementById('age-yes');
  if(yes)yes.addEventListener('click',function(){try{sessionStorage.setItem('ageOk','1')}catch(e){}gate.classList.remove('show')});
  var s=document.getElementById('search'),e=document.getElementById('empty');
  if(s)s.addEventListener('input',function(){
    var q=s.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('.card[data-name]').forEach(function(c){
      var m=c.getAttribute('data-name').toLowerCase().indexOf(q)>-1;
      c.style.display=m?'':'none';if(m)n++;
    });
    if(e)e.style.display=n?'none':'block';
  });
})();