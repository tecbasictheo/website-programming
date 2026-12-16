const btn = document.querySelectorAll(".button");

        btn.forEach(function(button) {
        button.addEventListener('mouseover', function () {
        button.style.color = 'rgb(218, 184, 242)';
        button.style.backgroundColor = 'rgb(143, 86, 134)';
        });
        button.addEventListener('mouseout', function () {
        button.style.color = 'rgb(143, 86, 134)';
        button.style.backgroundColor = 'rgb(218, 184, 242)';
        });
    })

const bth = document.querySelector(".booth");
        bth.addEventListener('mouseover', function () {
        bth.style.cursor = 'url("31939.png"), crosshair';
        })

        bth.addEventListener('mouseout', function () {
            bth.style.cursor = 'default';
        });