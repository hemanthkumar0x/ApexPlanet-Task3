let answers = [];

function choose(answer) {
    answers.push(answer);

    if (answers.length === 2) {
        let resultText = "";
        let imageUrl = "";

        if (answers.includes('beach') && answers.includes('city')) {
            resultText = "Miami, USA - A vibrant beach city!";
            imageUrl = "https://source.unsplash.com/600x400/?miami";
        } 
        else if (answers.includes('beach') && answers.includes('nature')) {
            resultText = "Bali, Indonesia - Relaxing beaches and nature!";
            imageUrl = "https://source.unsplash.com/600x400/?bali";
        } 
        else if (answers.includes('mountains') && answers.includes('nature')) {
            resultText = "Swiss Alps, Switzerland - Breathtaking mountain views!";
            imageUrl = "https://source.unsplash.com/600x400/?swiss,alps";
        } 
        else {
            resultText = "Tokyo, Japan - A perfect city escape!";
            imageUrl = "https://source.unsplash.com/600x400/?tokyo";
        }

        document.getElementById("result").innerText = resultText;
        let img = document.getElementById("resultImage");
        img.src = imageUrl;
        img.style.display = "block";
    }
}
