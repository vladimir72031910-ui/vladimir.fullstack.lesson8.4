const swiper = new Swiper('.brands', {
  direction: 'horizontal',
  sliderPerView: 'auto',
  loop: true,
  pagination: {
    el:'.swiper-pagination',
    clickable: true,
  },
   breakpoints: {
    755: {
        enabled: false,
    }
   }

});
