/* Pengganti sederhana untuk main.js asli, yang tidak ada di folder proyek. */
(function ($) {
    'use strict';

    if ($.fn.nivoSlider) {
        $('#mainSlider').nivoSlider({
            effect: 'fade', animSpeed: 500, pauseTime: 5000, pauseOnHover: false,
            manualAdvance: $('#mainSlider > img').length < 2,
            prevText: '<i class="fa fa-angle-left nivo-prev-icon"></i>',
            nextText: '<i class="fa fa-angle-right nivo-next-icon"></i>'
        });
    }
    if ($.fn.mixItUp && $('.project_maxitup').length) { $('.project_maxitup').mixItUp(); }

    // Menu menempel di atas dan penanda bagian yang sedang dilihat.
    var $nav = $('#sticker');
    var $tautan = $('.navid a').filter(function () { return /^#.+/.test($(this).attr('href')); });

    function perbarui() {
        var atas = $(window).scrollTop(), aktif = null;
        $nav.toggleClass('stick', atas > 50);
        $tautan.each(function () {
            var bagian = document.getElementById($(this).attr('href').slice(1));
            if (bagian && $(bagian).offset().top <= atas + 120) { aktif = $(this).attr('href'); }
        });
        if (aktif) {
            $tautan.each(function () { $(this).parent().toggleClass('current', $(this).attr('href') === aktif); });
        }
    }
    $(window).on('scroll', perbarui);
    perbarui();

    $tautan.on('click', function (e) {
        var bagian = document.getElementById($(this).attr('href').slice(1));
        if (!bagian) { return; }
        e.preventDefault();
        $('html, body').animate({ scrollTop: $(bagian).offset().top - 80 }, 600);
    });
}(jQuery));
