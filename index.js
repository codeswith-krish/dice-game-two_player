        var title = document.querySelector(".container h1");

        var randomNumber1 = Math.floor(Math.random() * 6) + 1;

        var randomNumber2 = Math.floor(Math.random() * 6) + 1;

        var image1 = "./images/dice" + randomNumber1 + ".png";

        var image2 = "./images/dice" + randomNumber2 + ".png";

        if (randomNumber1 > randomNumber2) {
            title.innerHTML = "Player 1 is winner";
        }
        else if (randomNumber2 > randomNumber1) {
            title.innerHTML = "Player 2 is winner";
        }
        else {
            title.innerHTML = "Draw";
        }

        document.querySelector(".img1").setAttribute('src', image1);
        document.querySelector(".img2").setAttribute('src', image2);