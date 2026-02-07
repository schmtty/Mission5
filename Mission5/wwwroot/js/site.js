// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$(document).ready(function () {

    $("#calculateBtn").click(function () {

        let hours = parseFloat($("#hoursInput").val());
        let rate = parseFloat($("#rateInput").val());
        let errorMessage = $("#errorMessage");

        errorMessage.text("");
        $("#totalOutput").val("");

        // Validation
        if (isNaN(hours) || hours <= 0) {
            errorMessage.text("Please enter a valid positive number of hours.");
            return;
        }

        let total = hours * rate;

        // Format as currency
        let formattedTotal = "$" + total.toFixed(2);

        $("#totalOutput").val(formattedTotal);
    });

});
