document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(!b)return;var code=b.closest('.code').querySelector('code').textContent;
function done(){b.textContent='복사됨';setTimeout(function(){b.textContent='복사'},1200)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(done,function(){})}else{var t=document.createElement('textarea');t.value=code;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(x){}document.body.removeChild(t)}});
