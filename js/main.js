document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       تشغيل WOW
    ===================================================== */

    new WOW({
        boxClass: "wow",
        animateClass: "animated",
        offset: 0,
        mobile: true,
        live: true
    }).init();


    /* =====================================================
       الصفحة الأولى
       الانتقال بعد 4 ثواني
    ===================================================== */

    if (document.body.classList.contains("page-one-body")) {

        setTimeout(function () {

            window.location.href = "page2.html";

        }, 4000);

    }


    /* =====================================================
       الصفحة الثانية
       Refresh → الصفحة الأولى
    ===================================================== */

    if (document.body.classList.contains("page-two-body")) {

        const navigation =
            performance.getEntriesByType("navigation")[0];

        if (navigation && navigation.type === "reload") {

            window.location.href = "index.html";

        }

    }

});