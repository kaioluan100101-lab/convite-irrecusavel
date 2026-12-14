
(function(){
  "use strict";

  /* ---------- Ambient background hearts ---------- */
  var ambient = document.getElementById('ambient');
  var ambientHearts = ['❤','♡','❤','♡','❤'];

  for (var a = 0; a < 14; a++){
    var s = document.createElement('span');
    s.textContent = ambientHearts[a % ambientHearts.length];
    s.style.left = (Math.random() * 100) + '%';
    s.style.fontSize = (12 + Math.random() * 16) + 'px';
    s.style.animationDuration = (11 + Math.random() * 10) + 's';
    s.style.animationDelay = (-Math.random() * 18) + 's';
    s.style.color = Math.random() > .5 ? '#ef9db4' : '#f7c6d4';
    ambient.appendChild(s);
  }

  /* ---------- Hearts rising out of the letter ---------- */
  var heartsOut = document.getElementById('heartsOut');
  var outHearts = ['❤','♡','❤','💗','♡'];

  for (var h = 0; h < 9; h++){
    var i = document.createElement('i');
    i.textContent = outHearts[h % outHearts.length];
    i.style.setProperty('--dx', (Math.random() * 90 - 45).toFixed(0) + 'px');
    i.style.setProperty('--rot', (Math.random() * 40 - 20).toFixed(0) + 'deg');
    i.style.fontSize = (11 + Math.random() * 12) + 'px';
    i.style.animationDelay = (h * 0.45) + 's';
    i.style.animationDuration = (3.6 + Math.random() * 1.6) + 's';
    heartsOut.appendChild(i);
  }

  /* ---------- NÃO button: short and gentle movements ---------- */
  var btnNo = document.getElementById('btnNo');
  var noMoved = false;
  var moving = false;

  function moveNoButton(){
    if (moving) return;
    moving = true;

    var pad = 12;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var rect = btnNo.getBoundingClientRect();
    var w = rect.width;
    var h = rect.height;

    if (!noMoved){
      btnNo.style.position = 'fixed';
      btnNo.style.margin = '0';
      noMoved = true;
    }

    // Área pequena de movimento, próxima da posição atual
    var distanceX = 160;
    var distanceY = 110;

    var minX = Math.max(pad, rect.left - distanceX);
    var maxX = Math.min(vw - w - pad, rect.left + distanceX);
    var minY = Math.max(pad, rect.top - distanceY);
    var maxY = Math.min(vh - h - pad, rect.top + distanceY);

    var yesRect = document.getElementById('btnYes').getBoundingClientRect();

    var best = null;

    for (var t = 0; t < 20; t++){
      var x = minX + Math.random() * Math.max(0, maxX - minX);
      var y = minY + Math.random() * Math.max(0, maxY - minY);

      var overlapsYes = !(x + w < yesRect.left - 10 ||
                          x > yesRect.right + 10 ||
                          y + h < yesRect.top - 10 ||
                          y > yesRect.bottom + 10);

      if (!overlapsYes){
        best = {x:x, y:y};
        break;
      }
    }

    if (!best){
      moving = false;
      return;
    }

    btnNo.style.transition = 'left 0.45s ease, top 0.45s ease, transform 0.45s ease';
    btnNo.style.left = best.x + 'px';
    btnNo.style.top = best.y + 'px';
    btnNo.style.transform = 'rotate(' + (Math.random()*12 - 6).toFixed(1) + 'deg)';

    setTimeout(function(){
      moving = false;
    }, 500);
  }

  btnNo.addEventListener('mouseenter', moveNoButton);

  btnNo.addEventListener('touchstart', function(e){
    e.preventDefault();
    moveNoButton();
  }, {passive:false});

  btnNo.addEventListener('click', function(e){
    e.preventDefault();
    moveNoButton();
  });

  window.addEventListener('resize', function(){
    if (!noMoved) return;

    var r = btnNo.getBoundingClientRect();
    var maxX = window.innerWidth - r.width - 12;
    var maxY = window.innerHeight - r.height - 12;

    btnNo.style.left = Math.min(Math.max(12, r.left), Math.max(12, maxX)) + 'px';
    btnNo.style.top = Math.min(Math.max(12, r.top), Math.max(12, maxY)) + 'px';
  });

  /* ---------- SIM button: success + hearts ---------- */
  var btnYes = document.getElementById('btnYes');
  var success = document.getElementById('success');
  var confetti = document.getElementById('confetti');
  var celebrated = false;

  function burstHearts(){
    var glyphs = ['❤','💕','💗','💖','♡','❤'];
    var count = 46;

    for (var k = 0; k < count; k++){
      (function(k){
        var el = document.createElement('i');
        el.textContent = glyphs[Math.floor(Math.random()*glyphs.length)];
        el.style.left = (Math.random()*100) + '%';
        el.style.fontSize = (14 + Math.random()*26) + 'px';
        el.style.color = ['#e0455f','#d96a8a','#ef9db4','#c94f74'][Math.floor(Math.random()*4)];
        el.style.setProperty('--s', (0.7 + Math.random()*0.9).toFixed(2));
        el.style.setProperty('--r', (Math.random()*720 - 360).toFixed(0) + 'deg');
        el.style.animationDuration = (2.6 + Math.random()*2.4) + 's';
        el.style.animationDelay = (Math.random()*0.9) + 's';
        confetti.appendChild(el);
        setTimeout(function(){ el.remove(); }, 6000);
      })(k);
    }
  }

  btnYes.addEventListener('click', function(){
    if (celebrated) return;

    celebrated = true;
    success.classList.add('show');
    burstHearts();

    var whatsappNumber = '5531998826026';
    var heart = String.fromCodePoint(0x1F496);
    var whatsappMessage = 'Obvio que sim meu lindo!! ' + heart + ' ';

    var whatsappUrl = 'https://api.whatsapp.com/send?phone=' + whatsappNumber +
      '&text=' + encodeURIComponent(whatsappMessage);

    window.open(whatsappUrl, '_blank');

    var stream = setInterval(burstHearts, 2200);
    setTimeout(function(){
      clearInterval(stream);
    }, 12000);
  });

})();
