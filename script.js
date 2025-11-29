$(function () {
  $("#scroll_top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
    return false;
  });

  $(window).scroll(function () {
    if ($(window).scrollTop() > 200) {
      $("#scroll_top").addClass("show");
    } else {
      $("#scroll_top").removeClass("show");
    }
  });
});

//burger

$(document).ready(function () {
  $("#menu").click(function () {
    $("header nav ul").toggleClass("open");
  });
});

//slider spider

$(document).ready(function () {
  let index = 0;
  const images = $(".slider-inner img").length;

  function updateSlider() {
    const sliderWidth = $(".slider").width();
    $(".slider-inner").css(
      "transform",
      `translateX(${-index * sliderWidth}px)`
    );
  }

  $("#arrow_2").click(function () {
    if (index < images - 1) {
      index++;
    } else {
      index = 0; // возвращаемся к первому слайду
    }
    updateSlider();
  });

  $("#arrow_1").click(function () {
    if (index > 0) {
      index--;
    } else {
      index = images - 1; // прыжок на последний слайд
    }
    updateSlider();
  });

  // пересчитать при изменении окна
  $(window).resize(updateSlider);
  updateSlider();

  // Автопрокрутка каждые 4 секунды
  setInterval(function () {
    $("#arrow_2").click();
  }, 4000);
});
