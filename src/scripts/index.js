$(document).ready(function () {
    // top nav
    $(".menu-btn").on("click", function () {
        $(".mobile-menu").addClass("slide-in");
    });
    $(".close-btn").on("click", function () {
        $(".mobile-menu").removeClass("slide-in");
    });
    $(".mobile-menu a").on("click", function () {
        $(".mobile-menu").removeClass("slide-in");
    });

    // draggable
    function scrollImg() {
        if ($(window).innerWidth() <= 768) {
            $('.draggable.first').scrollLeft($(window).innerWidth() * 0.7)
            $('.draggable.second').scrollLeft(570)
        }
    }
    $(window).on('load', function () {
        scrollImg()
    })
    scrollImg()

    // slide in animation
    let minHeight = window.innerHeight / 2 + 300

    function slideIn(ele) {
        if (!ele.hasClass("appear")) {

            let pos = ele.offset().top - minHeight

            if (window.scrollY >= pos) {
                ele.addClass("appear");
            }
        }
    }
    function animate() {
        $('.animate').each(function (i, ele) {
            slideIn($(ele))
        })
    }
    animate()
    $(window).on('scroll', function () {
        animate()
    })

    // form submission
    // urlParam = function (name) {
    //     var results = new RegExp("[?&]" + name + "=([^&#]*)").exec(
    //         window.location.href
    //     );
    //     if (results == null) {
    //         return "";
    //     }
    //     return results[1] || "";
    // };

    // let url = window.location.href.split("?")[0];
    // if (!url.endsWith("/")) {
    //     url += "/";
    // }

    // let utm_campaign = urlParam("utm_campaign");
    // let utm_content = urlParam("utm_content");
    // let utm_medium = urlParam("utm_medium");
    // let utm_source = urlParam("utm_source");
    // let utm_term = urlParam("utm_term");

    // $("#utm-campaign").val(utm_campaign);
    // $("#utm-content").val(utm_content);
    // $("#utm-medium").val(utm_medium);
    // $("#utm-source").val(utm_source);
    // $("#utm-term").val(utm_term);
    // $("#retUrl").val(url + "thankyou.html");
    // $("#url").val(url);

    // recaptcha
    // $(document).on("submit", "#frmLeadGen", function (event) {
    //     event.preventDefault();

    //     const recaptcha = grecaptcha.getResponse();

    //     let formValues = $(this).serialize();
    //     formValues + "&g-recaptcha-response=" + recaptcha;

    //     // let formData = new FormData(document.getElementById("frmLeadGen"));
    //     // for (var pair of formData.entries()) {
    //     //     console.log(pair[0] + ', ' + pair[1]);
    //     // }

    //     if (recaptcha.length == 0) {
    //         document.getElementById("rcaptcha-warning").innerHTML =
    //             "Please check the box";
    //         return false;
    //     } else {
    //         $('input.submit').val('Loading...')
    //         document.getElementById("rcaptcha-warning").innerHTML = "";

    //         $.post("/sflead/", formValues, function (data) {
    //             window.location = url.replace('/index.php', '') + "thankyou.html";
    //         });
    //     }
    //     return false;
    // });
});