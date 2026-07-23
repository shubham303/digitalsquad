/* Lenis smooth scroll + image lazy-load from original Webflow site */
document.addEventListener('DOMContentLoaded', function(){
  var lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 0.7,
    gestureOrientation: "vertical",
    normalizeWheel: false,
    smoothTouch: false
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  var vh = window.innerHeight;

  document.querySelectorAll('img:not([loading])').forEach(function(img){
    var rect = img.getBoundingClientRect();

    if(rect.top > vh){
      img.setAttribute('loading','lazy');
      img.setAttribute('decoding','async');
    } else {
      img.setAttribute('decoding','async');
    }
  });

  var hero = document.querySelector('.section-hero img, .hero-section img, [class*="hero"] img, .section:first-of-type img');

  if(hero){
    hero.setAttribute('fetchpriority','high');
    hero.setAttribute('decoding','sync');
    hero.removeAttribute('loading');
  }

  document.querySelectorAll('video:not([autoplay]), iframe[src*="youtube"], iframe[src*="vimeo"]').forEach(function(el){
    var rect = el.getBoundingClientRect();

    if(rect.top > vh * 1.5){
      var src = el.getAttribute('src');

      if(src){
        el.setAttribute('data-src', src);
        el.removeAttribute('src');

        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting){
              entry.target.setAttribute('src', entry.target.getAttribute('data-src'));
              io.unobserve(entry.target);
            }
          });
        }, { rootMargin: '300px' });

        io.observe(el);
      }
    }
  });
});
