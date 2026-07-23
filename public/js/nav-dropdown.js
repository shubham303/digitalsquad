/* Dropdown/mega-menu logic from original Webflow site (vanilla JS) */
(function(){
    var overlay = document.getElementById('dsDdOverlay');
  
    var menus = [
      { id: 'dsSvcPanel', label: 'Services' },
      { id: 'dsIndPanel', label: 'Industries' },
      { id: 'dsWorkPanel', label: ['Work','Case Studies'] },
      { id: 'dsResPanel', label: ['Resources','Insights'] }
    ];
  
    var activeMenu = null;
    var globalCloseT = null;
  
    function isMobileViewport() {
      return window.innerWidth <= 1024;
    }
  
    function findNavBottom(){
      var navbars = document.querySelectorAll('.navbar, .w-nav');
      var best = 0;
      for(var i=0;i<navbars.length;i++){
        var r = navbars[i].getBoundingClientRect();
        if(r.height > 0 && r.top >= -5 && r.top < 200 && r.bottom > best) best = r.bottom;
      }
      return best;
    }
  
    function findTriggers(labels){
      if(typeof labels === 'string') labels = [labels];
      var els = document.querySelectorAll('.wrap-nav-links > a, .wrap-nav-links > div > a, .wrap-nav-links .w-dropdown-toggle, .nav-menu a');
      var found = [];
      for(var i=0;i<els.length;i++){
        var txt = els[i].textContent.replace(/\s+/g,' ').trim();
        if(labels.indexOf(txt) !== -1) found.push(els[i]);
      }
      return found;
    }
  
    function cancelAllTimers(){
      clearTimeout(globalCloseT);
      globalCloseT = null;
      menus.forEach(function(m){
        clearTimeout(m._openT);
        m._openT = null;
        clearTimeout(m._closeT);
        m._closeT = null;
      });
    }
  
    function closeAll(){
      cancelAllTimers();
      menus.forEach(function(m){
        if(m._open){
          m._open = false;
          m._panel.classList.remove('open');
          findTriggers(m.label).forEach(function(t){
            t.setAttribute('aria-expanded','false');
          });
        }
      });
      if (overlay) overlay.classList.remove('active');
      activeMenu = null;
    }
  
    function globalCheckClose(){
      clearTimeout(globalCloseT);
      globalCloseT = setTimeout(function(){
        var anyHover = false;
        menus.forEach(function(m){
          if(m._onTrigger || m._onPanel) anyHover = true;
        });
        if(!anyHover) closeAll();
      }, 400);
    }
  
    menus.forEach(function(m){
      m._panel = document.getElementById(m.id);
      if(!m._panel) return;
  
      m._open = false;
      m._openT = null;
      m._closeT = null;
      m._onTrigger = false;
      m._onPanel = false;
      m._activeTrigger = null;
  
      function pos(){
        var b = findNavBottom();
        if(b > 0) m._panel.style.top = b + 'px';
      }
  
      function show(trigger){
        if(isMobileViewport()) return;
        if(m._open) return;
  
        cancelAllTimers();
  
        menus.forEach(function(other){
          if(other !== m && other._open){
            other._open = false;
            other._panel.classList.remove('open');
            findTriggers(other.label).forEach(function(t){
              t.setAttribute('aria-expanded','false');
            });
          }
        });
  
        m._open = true;
        activeMenu = m;
        m._activeTrigger = trigger || null;
        pos();
        m._panel.classList.add('open');
        if (overlay) overlay.classList.add('active');
  
        findTriggers(m.label).forEach(function(t){
          t.setAttribute('aria-expanded','true');
        });
      }
  
      function hide(){
        cancelAllTimers();
        m._open = false;
        m._panel.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
  
        findTriggers(m.label).forEach(function(t){
          t.setAttribute('aria-expanded','false');
        });
  
        if(m._activeTrigger){
          m._activeTrigger.focus();
          m._activeTrigger = null;
        }
  
        if(activeMenu === m) activeMenu = null;
      }
  
      m._panel.addEventListener('mouseenter', function(){
        m._onPanel = true;
        cancelAllTimers();
      });
  
      m._panel.addEventListener('mouseleave', function(){
        m._onPanel = false;
        globalCheckClose();
      });
  
      m._show = show;
      m._hide = hide;
    });
  
    function initAll(){
      menus.forEach(function(m){
        if(!m._panel) return;
        var triggers = findTriggers(m.label);
  
        triggers.forEach(function(t){
          t.setAttribute('aria-expanded','false');
          t.setAttribute('aria-haspopup','true');
  
          t.addEventListener('mouseenter', function(){
            if(isMobileViewport()) return;
            m._onTrigger = true;
            cancelAllTimers();
  
            if(activeMenu && activeMenu !== m){
              m._show(t);
            } else if(!m._open){
              m._openT = setTimeout(function(){
                m._show(t);
              }, 350);
            }
          });
  
          t.addEventListener('mouseleave', function(){
            if(isMobileViewport()) return;
            m._onTrigger = false;
            globalCheckClose();
          });
  
          t.addEventListener('click', function(e){
            if(isMobileViewport()) return;
            e.preventDefault();
            e.stopPropagation();
            cancelAllTimers();
            m._open ? m._hide() : m._show(t);
          });
  
          t.addEventListener('keydown', function(e){
            if(isMobileViewport()) return;
  
            if(e.key === 'Enter' || e.key === ' '){
              e.preventDefault();
              cancelAllTimers();
              m._open ? m._hide() : m._show(t);
            }
  
            if(e.key === 'ArrowDown'){
              e.preventDefault();
              if(!m._open) m._show(t);
              var fl = m._panel.querySelector('.ds-dd-link, .ds-work-card');
              if(fl) fl.focus();
            }
          });
        });
      });
    }
  
    function killWebflowDropdowns(){
      var dropdowns = document.querySelectorAll('.master-navigation .w-dropdown');
  
      dropdowns.forEach(function(dd){
        dd.classList.remove('w--open');
        var list = dd.querySelector('.w-dropdown-list');
        if(list) list.classList.remove('w--open');
      });
  
      document.querySelectorAll('.master-navigation .w-dropdown-toggle').forEach(function(t){
        var clone = t.cloneNode(true);
        t.parentNode.replaceChild(clone, t);
      });
  
      var mo = new MutationObserver(function(mutations){
        for(var i=0;i<mutations.length;i++){
          var el = mutations[i].target;
          if(el.classList && el.classList.contains('w--open')){
            el.classList.remove('w--open');
          }
        }
      });
  
      dropdowns.forEach(function(dd){
        mo.observe(dd, { attributes: true, attributeFilter: ['class'], subtree: true });
      });
    }
  
    function escapeStackingContext(){
      menus.forEach(function(m){
        if(m._panel) document.body.appendChild(m._panel);
      });
      if(overlay) document.body.appendChild(overlay);
    }
  
    function initMobileMenu(){
      var mobileMenu = document.getElementById('dsMobileMenu');
      var mobileOverlay = document.getElementById('dsMobileOverlay');
      var mobileClose = document.getElementById('dsMobileClose');
      if(!mobileMenu || !mobileOverlay) return;
  
      document.body.appendChild(mobileMenu);
      document.body.appendChild(mobileOverlay);
  
      function getVisibleNav(){
        var navs = document.querySelectorAll('.master-navigation');
        for (var i = 0; i < navs.length; i++) {
          var style = window.getComputedStyle(navs[i]);
          var rect = navs[i].getBoundingClientRect();
          if (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            rect.width > 0 &&
            rect.height > 0
          ) {
            return navs[i];
          }
        }
        return null;
      }
  
      function getNavBottom(){
        var nav = getVisibleNav();
        if(!nav) return 72;
        var rect = nav.getBoundingClientRect();
        return Math.max(60, rect.bottom + 8);
      }
  
      function positionMobileMenu(){
        mobileMenu.style.top = getNavBottom() + 'px';
      }
  
      function openMobileMenu(){
        closeAll();
        positionMobileMenu();
        mobileMenu.classList.add('open');
        mobileOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
  
      function closeMobileMenu(){
        mobileMenu.classList.remove('open');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
  
      if (mobileClose) {
        mobileClose.addEventListener('click', function(){
          closeMobileMenu();
        });
      }
  
      document.addEventListener('click', function(e){
        if(!isMobileViewport()) return;
  
        var btn = e.target.closest('.master-navigation .w-nav-button');
        if(btn){
          e.preventDefault();
          e.stopPropagation();
  
          if(mobileMenu.classList.contains('open')){
            closeMobileMenu();
          } else {
            openMobileMenu();
          }
          return;
        }
  
        if(
          mobileMenu.classList.contains('open') &&
          !e.target.closest('#dsMobileMenu')
        ){
          closeMobileMenu();
        }
      }, true);
  
      mobileOverlay.addEventListener('click', function(){
        closeMobileMenu();
      });
  
      document.addEventListener('keydown', function(e){
        if(e.key === 'Escape'){
          closeMobileMenu();
        }
      });
  
      mobileMenu.querySelectorAll('.ds-mobile-toggle').forEach(function(btn){
        btn.addEventListener('click', function(){
          var submenu = btn.nextElementSibling;
          var icon = btn.querySelector('span:last-child');
          var isOpen = submenu.classList.contains('open');
  
          mobileMenu.querySelectorAll('.ds-mobile-submenu').forEach(function(el){
            el.classList.remove('open');
          });
  
          mobileMenu.querySelectorAll('.ds-mobile-toggle span:last-child').forEach(function(el){
            el.textContent = '+';
          });
  
          if(!isOpen){
            submenu.classList.add('open');
            icon.textContent = '−';
          }
        });
      });
  
      window.addEventListener('resize', function(){
        if(!isMobileViewport()){
          closeMobileMenu();
        } else if(mobileMenu.classList.contains('open')){
          positionMobileMenu();
        }
      });
  
      window.addEventListener('scroll', function(){
        if(isMobileViewport() && mobileMenu.classList.contains('open')){
          positionMobileMenu();
        }
      }, { passive: true });
    }
  
    if (overlay) {
      overlay.addEventListener('click', closeAll);
    }
  
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && activeMenu){
        closeAll();
      }
    });
  
    window.addEventListener('scroll', function(){
      if(activeMenu && activeMenu._open){
        var b = findNavBottom();
        if(b > 0) activeMenu._panel.style.top = b + 'px';
      }
    }, { passive: true });
  
    function fixTriggerHrefs(){
      var slugMap = {
        'Services': '/services',
        'Industries': '/industries',
        'Resources': '/blogs',
        'Insights': '/blogs'
      };
      var els = document.querySelectorAll('.wrap-nav-links > a, .wrap-nav-links > div > a, .wrap-nav-links .w-dropdown-toggle, .nav-menu a');
      for(var i=0;i<els.length;i++){
        var txt = els[i].textContent.replace(/\s+/g,' ').trim();
        if(slugMap[txt]){
          els[i].setAttribute('href', slugMap[txt]);
        }
      }
    }

    function bootAll(){
      killWebflowDropdowns();
      escapeStackingContext();
      fixTriggerHrefs();
      initAll();
      initMobileMenu();
    }
  
    if(document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootAll);
    } else {
      bootAll();
    }
  })();

