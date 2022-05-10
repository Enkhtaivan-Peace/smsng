window.onload = function() {
  let topPaddingTarget = document.querySelector('.guide-content');
  topPadding();

  window.addEventListener('resize', function(){
    topPadding();
  });

  function topPadding() {
    let headerHeight = document.querySelector('.guide-header').clientHeight;
    topPaddingTarget.style.paddingTop = headerHeight + 'px';
  }
}