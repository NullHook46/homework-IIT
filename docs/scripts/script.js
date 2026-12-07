var now = new Date();

var year = document.getElementById("year");
if (year) {
    year.textContent = now.getFullYear();
}

var today = document.getElementById("today");
if (today) {
    today.textContent = "Сегодня: " + now.toLocaleDateString("ru-RU");
}

const videoPair = document.querySelector(".video-pair");
if (videoPair) {
    const videos = Array.from(videoPair.querySelectorAll("video"));
    const retry = document.getElementById("start-videos");
    const status = document.getElementById("video-status");
    let launched = false;

    async function startTogether() {
        if (launched || videos.some(video => video.readyState < 3)) return;
        launched = true;
        retry.hidden = true;
        status.textContent = "";
        try {
            await Promise.all(videos.map(video => video.play()));
        } catch {
            for (const video of videos) {
                video.pause();
                video.currentTime = 0;
            }
            status.textContent = "Для совместного запуска нажмите кнопку.";
            retry.hidden = false;
        }
    }

    retry.addEventListener("click", () => {
        launched = false;
        startTogether();
    });
    for (const video of videos) video.addEventListener("canplay", startTogether);
    startTogether();
}
