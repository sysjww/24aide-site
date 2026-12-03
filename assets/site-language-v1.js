/* Public site is English only. Browser translation remains available. */
(()=>{'use strict';
 document.documentElement.lang='en';
 try{['24aide-language','24aide-industry-language','24aide-blog-lang'].forEach(key=>sessionStorage.removeItem(key));}catch{}
 const url=new URL(location.href);
 if(url.searchParams.has('lang')){url.searchParams.delete('lang');history.replaceState(history.state,'',url.pathname+url.search+url.hash);}
})();
