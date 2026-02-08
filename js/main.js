$(function () {

  $(".toggle-btn").on("click", function () {
    $("header").toggleClass("open");
  });


  $("#mask").on("click", function () {
    $("header").removeClass("open");
  });

  $(window).scroll(function () {
    $(".fadein").each(function () {
      let scroll = $(window).scrollTop();
      let target = $(this).offset().top;
      let windowHeight = $(window).height();
      if (scroll > target - windowHeight + 100) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(0)");
      }
    });
  });

  let pagetop = $(".to-top");
  pagetop.hide();

  $(window).scroll(function () {
    if ($(this).scrollTop() > 700) {
      pagetop.fadeIn();

    } else {
      pagetop.fadeOut();
    }
  });

  $('.to-top').on('click', function (e) {
    e.preventDefault();

    $('html, body').animate(
      { scrollTop: 0 },
      600
    );
  });

  $('a[href^="#"]:not([href="#"])').on('click', function (e) {
    e.preventDefault();

    const target = $(this).attr('href');
    const position = $(target).offset().top;

    $('html, body').animate(
      { scrollTop: position },
      600
    );
  });

});

// .accordion_one
$(function(){
  //.accordion_oneの中の.accordion_headerがクリックされたら
  $('.qa .accordion_one .accordion_header').click(function(){
    //クリックされた.accordion_oneの中の.accordion_headerに隣接する.accordion_innerが開いたり閉じたりする。
    $(this).next('.accordion_inner').slideToggle();
    $(this).toggleClass("open");
  });
});

// タブ
$('#smarttab').smartTab({
  scrollBehavior: false
  // タブidにもとづいたURLハッシュの付与を無効
});