$(document).ready(function () {
    // fade in effect
    $(".container").hide().fadeIn(600);

    // dark/light theme toggle
    $("#themeToggle").on("click", function () {
        $("body").toggleClass("dark");
    });
});
