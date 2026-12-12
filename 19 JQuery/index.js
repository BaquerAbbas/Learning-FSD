$("h1").addClass("big-heading");

$(document).keydown(function(event){
    $("h1").html(event.key);
})